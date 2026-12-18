/**
 * らいすぴあ LIFF アプリ
 * 
 * セットアップ手順:
 *   1. LINE Developersコンソールで作成した3つのLIFF IDを LIFF_IDS に設定
 *   2. Cloudflare Workersデプロイ後のAPI URLを API_BASE に設定
 *   3. ricepia.jp/points/ 配下にこの app.js とともに HTMLファイルをアップロード
 */

// ⚠️ Cloudflare Workersのカスタムドメイン (デプロイ後に確定)
const API_BASE = 'https://raispia-points.ricepia.workers.dev';

// ⚠️ LINE Developersコンソールで取得した3つのLIFF IDを設定
const LIFF_IDS = {
  home:    '2009895912-radRSLVI',     // /points/index.html 用
  apply:   '2009895912-XnSZyksO',    // /points/apply.html 用
  history: '2009895912-5p3ODLx4',  // /points/history.html 用
};

let lineUserId = null;

async function initLiff(page) {
  try {
    const liffId = LIFF_IDS[page];
    if (!liffId || liffId.startsWith('YOUR_')) {
      console.error(`LIFF ID for ${page} is not configured`);
      alert(`LIFF ID未設定 (${page}). app.jsを編集してください。`);
      return;
    }

    await liff.init({ liffId });

    if (!liff.isLoggedIn()) {
      liff.login();
      return;
    }

    const profile = await liff.getProfile();
    lineUserId = profile.userId;

    if (page === 'home') await initHomePage();
    else if (page === 'apply') initApplyPage();
    else if (page === 'history') await initHistoryPage();
  } catch (err) {
    console.error('LIFF init error:', err);
    alert('LIFFの初期化に失敗しました: ' + err.message);
  }
}

async function initHomePage() {
  await loadBalance();
  const btn = document.getElementById('apply-btn');
  if (btn) btn.addEventListener('click', () => { location.href = 'apply.html'; });
}

async function loadBalance() {
  try {
    const res = await fetch(`${API_BASE}/points?lineUserId=${encodeURIComponent(lineUserId)}`);
    const data = await res.json();
    const el = document.getElementById('balance');
    if (el) el.textContent = data.totalPoints.toLocaleString();
  } catch (err) {
    console.error('残高取得失敗:', err);
    const el = document.getElementById('balance');
    if (el) el.textContent = '---';
  }
}

function initApplyPage() {
  const input = document.getElementById('receipt-input');
  const selectBtn = document.getElementById('select-btn');
  const submitBtn = document.getElementById('submit-btn');
  const previewArea = document.getElementById('preview-area');
  let selectedFile = null;

  selectBtn.addEventListener('click', () => input.click());

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    selectedFile = file;
    const reader = new FileReader();
    reader.onload = (ev) => {
      previewArea.innerHTML = `<img src="${ev.target.result}" alt="プレビュー">`;
    };
    reader.readAsDataURL(file);
    submitBtn.disabled = false;
  });

  submitBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    showStatus('送信しています...');
    submitBtn.disabled = true;
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('lineUserId', lineUserId);
      const res = await fetch(`${API_BASE}/receipt`, { method: 'POST', body: formData });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      showStatus('✓ 受け付けました!\n結果はLINEに通知されます');
      setTimeout(() => { liff.closeWindow(); }, 2500);
    } catch (err) {
      console.error('申請エラー:', err);
      showStatus('❌ 申請に失敗しました');
      submitBtn.disabled = false;
      setTimeout(hideStatus, 3000);
    }
  });
}

function showStatus(msg) {
  const overlay = document.getElementById('status-overlay');
  document.getElementById('status-message').textContent = msg;
  overlay.classList.remove('hidden');
}

function hideStatus() {
  document.getElementById('status-overlay').classList.add('hidden');
}

async function initHistoryPage() {
  await loadBalance();
  await loadHistory();
}

async function loadHistory() {
  const listEl = document.getElementById('history-list');
  try {
    const res = await fetch(`${API_BASE}/history?lineUserId=${encodeURIComponent(lineUserId)}&limit=30`);
    const data = await res.json();
    if (!data.history || data.history.length === 0) {
      listEl.innerHTML = '<p class="placeholder">まだ履歴がありません</p>';
      return;
    }
    listEl.innerHTML = data.history.map((tx) => {
      const date = new Date(tx.created_at).toLocaleDateString('ja-JP', {
        month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
      });
      const sign = tx.amount > 0 ? '+' : '';
      const cls = tx.amount > 0 ? 'positive' : 'negative';
      return `
        <div class="history-item">
          <div class="history-date">${date}</div>
          <div class="history-desc">${escapeHtml(tx.description || '')}</div>
          <div class="history-amount ${cls}">${sign}${tx.amount} pt</div>
          <div class="history-balance">残高: ${tx.balance_after} pt</div>
        </div>
      `;
    }).join('');
  } catch (err) {
    console.error('履歴取得失敗:', err);
    listEl.innerHTML = '<p class="placeholder">読み込みに失敗しました</p>';
  }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
