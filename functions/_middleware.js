// /index.html だけをトップ / へ 301 する。
// Cloudflare Pages はもともと /index.html を / へ 308 するが、検索の正規化では 301 を返す。
// パスが /index.html のときだけ動くので、/ や他ページ、functions/ の既存転送は触らない。
// クエリ文字列は残す（計測用の ?utm_... を落とさない）。行き先は / なのでループしない。
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname === "/index.html") {
    const dest = new URL("/", url.origin);
    dest.search = url.search;
    return Response.redirect(dest.toString(), 301);
  }
  return context.next();
}
