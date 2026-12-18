// /line_friends.php の代わり（Cloudflare Pages Functions）
// トップページの「LINE友だち数」が 60 秒ごとに読みに来る。
// 鍵は Cloudflare の環境変数 LINE_CHANNEL_ACCESS_TOKEN（シークレット）に入れる。ここには書かない。
// LINE の数字は前日分までしか出ないので、前日→2日前の順に取る。10分キャッシュ。

function jstDate(daysAgo) {
  const d = new Date(Date.now() + 9 * 3600 * 1000 - daysAgo * 86400 * 1000);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

function json(body, status = 200, maxAge = 0) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": maxAge ? `public, max-age=${maxAge}` : "no-store",
    },
  });
}

export async function onRequestGet({ env, request, waitUntil }) {
  const token = env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) return json({ error: "not_configured" }, 503);

  const cache = caches.default;
  const cacheKey = new Request(new URL("/line_friends.php", request.url).toString());
  const hit = await cache.match(cacheKey);
  if (hit) {
    const body = await hit.text();
    return new Response(body, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
  }

  for (const daysAgo of [1, 2, 3]) {
    const r = await fetch(`https://api.line.me/v2/bot/insight/followers?date=${jstDate(daysAgo)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!r.ok) return json({ error: "line_api", status: r.status }, 502);
    const j = await r.json();
    if (j.status === "ready" && typeof j.followers === "number") {
      const body = { followers: j.followers, date: jstDate(daysAgo) };
      waitUntil(cache.put(cacheKey, json(body, 200, 600)));
      return json(body);
    }
  }
  return json({ error: "not_ready" }, 503);
}
