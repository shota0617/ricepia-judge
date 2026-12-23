// 1月号チラシのLINEのQR(https://ricepia.jp/l2701)。1人と数えてから、LINEの友だち追加へ送る。
// 計測が止まっていても、必ずLINEへ送る。行き先を変えるときは TO だけ直す。
const TO = 'https://lin.ee/p1yi63Y';
const SRC = 'chirashi_2701';
const COOKIE = 'rp_l2701';

export async function onRequest({ request, waitUntil }) {
  const headers = new Headers({ location: TO, 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' });
  try {
    const purpose = (request.headers.get('Sec-Purpose') || request.headers.get('Purpose') || '').toLowerCase();
    if (request.method === 'GET' && !purpose.includes('prefetch')) {
      // 同じ人が続けて読んでも1人(12時間)。乱数だけで、個人は分からない
      const m = /(?:^|;\s*)rp_l2701=([0-9a-f]{16})(?:;|$)/.exec(request.headers.get('Cookie') || '');
      const vid = m ? m[1] : [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, '0')).join('');
      if (!m) headers.append('set-cookie', `${COOKIE}=${vid}; Path=/l2701; Max-Age=43200; Secure; HttpOnly; SameSite=Lax`);
      const ua = request.headers.get('User-Agent') || '';
      waitUntil(fetch('https://ricepia-qr-live.ricepia.workers.dev/e', {
        method: 'POST',
        headers: { Origin: 'https://ricepia.jp', 'User-Agent': ua },
        body: JSON.stringify({ s: SRC, vid, ev: 'qrline', m: /Mobi|Android|iPhone/i.test(ua) ? 1 : 0 }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {}));
    }
  } catch {}
  return new Response(null, { status: 302, headers });
}
