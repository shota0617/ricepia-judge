#!/usr/bin/env python3
"""公開中トップ（またはその写し）に、SEO/AIO のトップ向け直しを入れる。

古い ricepia-jp/index.html では上書きしない。公開中の本文を残したまま、
粒写真の alt、FAQ、JSON-LD の店名と priceRange だけを足す・揃える。
何度実行しても同じ結果になる。
"""
import json
import re
import sys

MAIN_ID = "https://ricepia.jp/#business"
HIDE_ID = "https://ricepia.jp/drivethru/#business"
MAIN_NAME = "近藤米穀店 らいすぴあ（本店）"
HIDE_NAME = "らいすぴあ秀幸（永吉店）"
MAIN_VARIANTS = {"近藤米穀店 らいすぴあ", "近藤米穀店", "近藤米穀店らいすぴあ"}
HIDE_VARIANTS = {"らいすぴあ・秀幸", "らいすぴあ秀幸", "らいすぴあ 永吉店", "らいすぴあ秀幸（永吉）"}
STORE_TYPES = {"LocalBusiness", "Store", "Organization", "GroceryStore"}
LD_RE = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)

ALT_REPLACEMENTS = [
    (
        '<img src="images/hitotsubu-1.jpg" width="52" height="52" loading="lazy" alt="">',
        '<img src="images/hitotsubu-1.jpg" width="52" height="52" loading="lazy" alt="コシヒカリを含む3粒の白米">',
    ),
    (
        '<img src="images/hitotsubu-yumeshizuku-b60c89674e.jpg" alt="" width="52" height="52" loading="lazy">',
        '<img src="images/hitotsubu-yumeshizuku-b60c89674e.jpg" alt="夢しずくの一粒" width="52" height="52" loading="lazy">',
    ),
    (
        '<img src="images/hitotsubu-nikomaru-1.jpg" width="52" height="52" loading="lazy" alt="">',
        '<img src="images/hitotsubu-nikomaru-1.jpg" width="52" height="52" loading="lazy" alt="西尾にこまるの一粒">',
    ),
    (
        '<img src="images/hitotsubu-akitakomachi-2-adebad6dfb.jpg" width="52" height="52" loading="lazy" alt="">',
        '<img src="images/hitotsubu-akitakomachi-2-adebad6dfb.jpg" width="52" height="52" loading="lazy" alt="あきたこまちの一粒（精米2回目）">',
    ),
    (
        '<img src="images/hitotsubu-akitakomachi-3-4777e75849.jpg" width="52" height="52" loading="lazy" alt="">',
        '<img src="images/hitotsubu-akitakomachi-3-4777e75849.jpg" width="52" height="52" loading="lazy" alt="あきたこまちの一粒（精米3回目）">',
    ),
]

FAQ_PARK_Q = "無料駐車場はありますか？"
FAQ_PARK_A = "はい。本店（西尾市米津町蓮台3-1）と、らいすぴあ秀幸（永吉店・西尾市永吉4丁目62）のどちらにも無料駐車場があります。"
FAQ_KG_Q = "5kg〜30kgまで買えますか？"
FAQ_KG_A = "はい。5kg〜30kgまで対応しています。スタッフが車へ積み込みます。"
PAY_HTML = '<details class="faq-item"><summary class="faq-summary"><span>支払い方法は何が使えますか？</span>'
HOME_FAQ_HTML = (
    f'<details class="faq-item"><summary class="faq-summary"><span>{FAQ_PARK_Q}</span>'
    f'<span class="faq-chevron" aria-hidden="true">▾</span></summary>'
    f'<div class="faq-answer" role="region">{FAQ_PARK_A}</div></details>\n'
    f'<details class="faq-item"><summary class="faq-summary"><span>{FAQ_KG_Q}</span>'
    f'<span class="faq-chevron" aria-hidden="true">▾</span></summary>'
    f'<div class="faq-answer" role="region">{FAQ_KG_A}</div></details>\n'
)


def types_of(node):
    t = node.get("@type")
    if isinstance(t, list):
        return set(t)
    if t:
        return {t}
    return set()


def unify_jsonld(node):
    changed = False
    if isinstance(node, dict):
        ts = types_of(node)
        nid = node.get("@id")
        name = node.get("name")
        if "priceRange" in node and node["priceRange"] != "¥":
            node["priceRange"] = "¥"
            changed = True
        is_store = bool(ts & STORE_TYPES) or nid in (MAIN_ID, HIDE_ID)
        if is_store:
            if nid == HIDE_ID or (isinstance(name, str) and name in HIDE_VARIANTS and nid != MAIN_ID):
                if name != HIDE_NAME:
                    node["name"] = HIDE_NAME
                    changed = True
            elif nid == MAIN_ID or (isinstance(name, str) and name in MAIN_VARIANTS and nid != HIDE_ID):
                if ts & STORE_TYPES or nid == MAIN_ID:
                    if name != MAIN_NAME:
                        node["name"] = MAIN_NAME
                        changed = True
        if node.get("@type") == "FAQPage":
            names = [q.get("name") for q in node.get("mainEntity", [])]
            extra = []
            if FAQ_PARK_Q not in names:
                extra.append({"@type": "Question", "name": FAQ_PARK_Q, "acceptedAnswer": {"@type": "Answer", "text": FAQ_PARK_A}})
            if FAQ_KG_Q not in names:
                extra.append({"@type": "Question", "name": FAQ_KG_Q, "acceptedAnswer": {"@type": "Answer", "text": FAQ_KG_A}})
            if extra:
                ents = node["mainEntity"]
                insert_at = len(ents)
                for i, q in enumerate(ents):
                    if q.get("name") == "支払い方法は何が使えますか？":
                        insert_at = i + 1
                        break
                node["mainEntity"] = ents[:insert_at] + extra + ents[insert_at:]
                changed = True
        if node.get("@type") == "WebPage" and node.get("@id") == "https://ricepia.jp/#webpage":
            if node.get("dateModified") != "2026-12-24":
                node["dateModified"] = "2026-12-24"
                changed = True
        for value in node.values():
            if unify_jsonld(value):
                changed = True
    elif isinstance(node, list):
        for value in node:
            if unify_jsonld(value):
                changed = True
    return changed


def apply(html):
    for old, new in ALT_REPLACEMENTS:
        if old in html:
            html = html.replace(old, new, 1)
    if FAQ_PARK_Q not in html and PAY_HTML in html:
        html = html.replace(PAY_HTML, HOME_FAQ_HTML + PAY_HTML, 1)

    def repl(match):
        raw = match.group(2)
        try:
            data = json.loads(raw)
        except Exception:
            return match.group(0)
        if unify_jsonld(data):
            dumped = json.dumps(data, ensure_ascii=False, separators=(", ", ": "))
            return match.group(1) + dumped + match.group(3)
        return match.group(0)

    return LD_RE.sub(repl, html)


def main(argv):
    if len(argv) != 2:
        sys.exit("使い方: python3 tools/apply-ricepia-jp-home-seo.py <index.html>")
    path = argv[1]
    html = open(path, encoding="utf-8", newline="").read()
    new = apply(html)
    if new != html:
        with open(path, "w", encoding="utf-8", newline="") as f:
            f.write(new)
        print(f"updated: {path}")
    else:
        print(f"unchanged: {path}")


if __name__ == "__main__":
    main(sys.argv)
