// 写真一覧から開く配置図。歩くゲームのセーブや現在地は使わない。
(async () => {
  'use strict';
  const el = id => document.getElementById(id);
  // 2026-12-08 店主「カード配置マップを更新。西尾、岡崎、安城、碧南」：安城・碧南を 足し、まちの 版は ゲームの カードと 同じ 決め方（nishio-go/edition-photodots.js の matchPhotos）で 置く
  const CITIES = { nishio: ['nishio-city', '#345f46', ''], okazaki: ['okazaki', '#5a4083', '岡崎市'], anjo: ['anjo', '#a87a12', '安城市'], hekinan: ['hekinan', '#1d5f8f', '碧南市'] };
  const asked = new URLSearchParams(location.search).get('city');
  const city = Object.prototype.hasOwnProperty.call(CITIES, asked) ? asked : 'nishio';
  const directory = '../' + city + '-go/';
  document.body.classList.add(city);
  el(city).setAttribute('aria-current', 'page');
  el('gallery').href = directory + 'photodots.html';
  el('game').href = '../' + city + '-go.html';

  async function read(name) {
    const response = await fetch(directory + name + '.json');
    if (!response.ok) throw new Error(name);
    return response.json();
  }

  function insideRing(lat, lng, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [a,b] = ring[i], [c,d] = ring[j];
      if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) inside = !inside;
    }
    return inside;
  }

  // まちの 版（岡崎・安城・碧南）：ゲームと 同じ 2段（名前が 名所 1つに ぴったり → 座標の 表）。市の 中に ある もの だけ。部分一致は しない
  function editionPins(photos, spots, region, places, cityName) {
    const inCity = (lat, lng) => region.rings.some(r => insideRing(lat, lng, r));
    const citySuffix = new RegExp('(?:（' + cityName + '）|\\(' + cityName + '\\))$');
    return window.nsgEditionPhotoDots.matchPhotos(photos, spots, inCity, 0, { citySuffix, places, all: true });
  }

  try {
    const region = NISHIO_REGION.cities.find(r => r.id === CITIES[city][0]);
    const [photos, spots, atlas, extra] = await Promise.all([
      read('photodots'), read('spots'), read('photodots-map-thumbnails').catch(() => null),
      city === 'nishio' ? Promise.all([read('osm-spots'),read('landmarks'),read('photodot-places').catch(() => null)]) : read('photodot-places').catch(() => null)
    ]);
    const pins = city === 'nishio' ? nishioPhotoDotsMap.matchAll(photos,spots,...extra) : editionPins(photos,spots.spots,region,extra,CITIES[city][2]);
    const lookup = new Map(photos.map(p => [p.file,p]));
    // ご当地カードの 形で 見せる（店主 2026-12-08「リッチカードの形式にすべて修正」）：名前・区分・番号は ゲームの カード（gotouchi-cards.js の buildCards）と 同じ
    const G = window.nishioGotouchiCards;
    let cardOf = new Map();
    try { if (G) cardOf = new Map(G.buildCards(photos, pins, spots).map(c => [c.file, c])); } catch (error) { console.error(error); }
    const groups = new Map();
    for (const {lat,lng,name,file} of pins) {
      const key = lat + ',' + lng;
      if (!groups.has(key)) groups.set(key, {lat,lng,name,photos:[],index:0});
      groups.get(key).photos.push(lookup.get(file));
    }
    // プレミアム（実写を 整えた 大きな 絵。ゲームの カードと 同じ 決め方・同じ 置き場 nishio-go/premium/）。店主 2026-12-08「プレミアムの絵もマップに出して」
    const premium = p => !!(G && G.premiumOf && G.premiumOf(p));
    const premiumURL = p => directory + 'premium/' + p.file.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9]+/g, '_') + '.jpg';
    for (const g of groups.values()) g.index = Math.max(0, g.photos.findIndex(premium));   // プレミアムが ある 地点は それを 先に 見せる
    const sites = [...groups.values()].sort((a,b) => a.name.localeCompare(b.name,'ja'));
    if (!sites.length) { el('status').textContent = '地図に配置された写真はまだありません。'; return; }
    const map = L.map('map', {scrollWheelZoom:false, maxZoom:19});
    L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
      maxZoom:19, maxNativeZoom:18, attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html">地理院タイル</a>'
    }).addTo(map);
    L.polygon(region.rings.map(r => [r]), {
      color:CITIES[city][1], weight:1.5, fillOpacity:0.055, interactive:false,
      attribution:'市界：国土数値情報（行政区域）を加工'
    }).addTo(map);
    const bounds = L.latLngBounds(sites.map(s => [s.lat,s.lng]));
    const overview = () => map.fitBounds(bounds,{padding:[26,26],maxZoom:15});
    overview();
    const reset = L.control({position:'topleft'});
    reset.onAdd = () => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = '全域'; button.title = '全地点を表示';
      L.DomEvent.disableClickPropagation(button);
      button.addEventListener('click', overview);
      return button;
    };
    reset.addTo(map);

    const thumbIndex = new Map(atlas?.files.map((f,i) => [f,i]));
    const photoURL = p => directory + 'photodots/' + encodeURIComponent(p.file);
    let selected;
    function icon(site,active) {
      const photo = site.photos[site.index], index = thumbIndex.get(photo.file);
      const tile = document.createElement('div');   // カードの 形（たて長）の 中の 絵
      tile.style.cssText = 'position:absolute;left:2px;right:2px;top:2px;aspect-ratio:1;border:1px solid #f5c81e;box-sizing:border-box;background-position:center;background-size:cover';
      if (index !== undefined) {
        tile.style.backgroundImage = 'url("' + directory + 'photodots-map.webp?v=' + atlas.version + '")';
        tile.style.backgroundSize = (atlas.columns * 100) + '% ' + (atlas.rows * 100) + '%';
        tile.style.backgroundPosition = (index % atlas.columns / Math.max(1,atlas.columns-1) * 100) + '% ' + (Math.floor(index / atlas.columns) / Math.max(1,atlas.rows-1) * 100) + '%';
      } else {
        const img = document.createElement('img');
        img.src = photoURL(photo); img.alt = ''; img.style.cssText = 'width:100%;height:100%;object-fit:cover';
        tile.append(img);
      }
      if (site.photos.length > 1) {
        const count = document.createElement('span');
        count.textContent = site.photos.length;
        tile.append(count);
      }
      const size = active ? 54 : 30, tall = Math.round(size * 1.4);
      return L.divIcon({html:tile, className:'tile-photo' + (active ? ' chosen' : '') + (site.photos.some(premium) ? ' prem' : ''), iconSize:[size,tall], iconAnchor:[size/2,tall/2]});
    }
    function show(site,zoom) {
      if (selected && selected !== site) selected.marker.setIcon(icon(selected,false));
      selected = site;
      site.marker.setIcon(icon(site,true));
      if (zoom) map.setView([site.lat,site.lng], Math.max(map.getZoom(),15));
      el('sites').selectedIndex = sites.indexOf(site);
      const photo = site.photos[site.index];
      const card = cardOf.get(photo.file), theme = card && G.THEME_OF[card.theme];
      el('card').hidden = false;
      el('card').className = 'gc-card' + (card && G.kiraClass ? G.kiraClass(card) : '');
      el('cname').textContent = card ? card.disp : photo.name;
      el('furi').textContent = card ? G.furiganaOf(card.disp) : '';
      el('code').textContent = theme ? theme.code : '';
      el('mark').textContent = theme ? theme.label : ''; el('mark').hidden = !theme;
      el('num').textContent = card ? card.noLabel : '';
      const prem = premium(photo);
      el('photo').onerror = prem ? () => { el('photo').onerror = null; el('photo').src = photoURL(photo); } : null;   // 読めない ときは ドット絵に もどす
      el('photo').src = prem ? premiumURL(photo) : photoURL(photo); el('photo').alt = photo.subject || photo.name;
      el('photo').parentNode.className = 'gc-photo' + (prem ? ' gc-prem' : ''); el('premTag').hidden = !prem;
      el('title').textContent = photo.name; el('caption').textContent = photo.caption;
      el('credit').textContent = [photo.artist,photo.license].filter(Boolean).join(' · ') + ' ';
      if (/^https?:\/\//i.test(photo.source)) {
        const source = document.createElement('a');
        source.href = photo.source; source.textContent = '原写真'; el('credit').append(source);
      }
      el('position').textContent = (site.index + 1) + ' / ' + site.photos.length;
      el('prev').disabled = el('next').disabled = site.photos.length <= 1;
    }
    for (const site of sites) {
      const label = site.name + '（' + site.photos.length + '枚）';
      site.marker = L.marker([site.lat,site.lng],{icon:icon(site,false), title:label, alt:label}).addTo(map);
      site.marker.on('click', () => show(site,true));
      el('sites').add(new Option(label));
    }
    el('sites').disabled = false;
    el('sites').addEventListener('change', () => show(sites[el('sites').selectedIndex],true));
    function turn(step) {
      selected.index = (selected.index + selected.photos.length + step) % selected.photos.length;
      show(selected,false);
    }
    el('prev').addEventListener('click', () => turn(-1));
    el('next').addEventListener('click', () => turn(1));
    // ゲットした カードの アルバム（店主 2026-12-08「獲得したカードの一覧のアルバムも実装」）：この 端末の ゲームの 記録（localStorage）を 読む だけ。書きかえない。
    // 新しく 取った 順。押すと 地図の その 場所を 選ぶ。字は textContent で 入れる
    (() => {
      let got = [];
      try {
        const v = JSON.parse(window.localStorage.getItem(city === 'nishio' ? 'nsg_gotouchi' : city + '-go:nsg_gotouchi') || '{}');
        if (v && Array.isArray(v.got)) got = v.got.filter(f => typeof f === 'string' && lookup.has(f));
      } catch (error) { got = []; }   // 保存が 無い・こわれて いる ときは 0枚
      const list = [...new Set(got)].reverse(), total = cardOf.size || photos.length;
      el('albumCount').textContent = list.length.toLocaleString('ja-JP') + ' / ' + total.toLocaleString('ja-JP') + '枚';
      el('albumNote').textContent = list.length ? '新しく 取った 順。カードを 押すと、地図の その 場所を 選びます。' : 'まだ カードは ありません。ゲームで 名所へ ころがると カードが もらえます。';
      const siteOf = new Map();
      for (const site of sites) site.photos.forEach((p, i) => siteOf.set(p.file, [site, i]));
      const add = (tag, cls, text, parent) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text) node.textContent = text; parent.append(node); return node; };
      let shown = 0;
      function more() {
        for (const file of list.slice(shown, shown + 60)) {
          const photo = lookup.get(file), card = cardOf.get(file), theme = card && G.THEME_OF[card.theme];
          const button = add('button', '', '', el('albumGrid')); button.type = 'button'; button.setAttribute('aria-label', card ? card.disp : photo.name);
          const face = add('div', 'gc-card' + (card && G.kiraClass ? G.kiraClass(card) : ''), '', button);
          add('div', 'gc-furi', card ? G.furiganaOf(card.disp) : '', face); add('div', 'gc-name', card ? card.disp : photo.name, face); add('div', 'gc-code', theme ? theme.code : '', face);
          const prem = premium(photo), frame = add('div', 'gc-photo' + (prem ? ' gc-prem' : ''), '', face), img = add('img', '', '', frame);
          img.alt = ''; img.loading = 'lazy';
          if (prem) img.onerror = () => { img.onerror = null; img.src = photoURL(photo); };
          img.src = prem ? premiumURL(photo) : photoURL(photo);
          if (prem) add('span', 'gc-prem-tag', 'PREMIUM', frame);
          if (theme) add('div', 'gc-mark', theme.label, face);
          add('div', 'gc-ver', 'Ver1.0(2026.12)', face); add('div', 'gc-num', card ? card.noLabel : '', face);
          button.addEventListener('click', () => {
            const at = siteOf.get(file);
            if (!at) return;
            at[0].index = at[1]; show(at[0], true); el('map').scrollIntoView({ block: 'nearest' });
          });
        }
        shown = Math.min(list.length, shown + 60);
        el('albumMore').hidden = shown >= list.length;
      }
      el('albumMore').addEventListener('click', more);
      more();
    })();
    const start = sites.find(s => s.photos.some(p => p.file === photos.at(-1)?.file)) || sites[0];
    show(start,false);
    el('status').textContent = '地図に配置した カード ' + pins.length.toLocaleString('ja-JP') + '枚・' + sites.length + '地点。地点を選ぶと、その場所の写真を順に見られます。';
  } catch (error) {
    el('status').textContent = '配置マップを読み込めませんでした。写真ドット一覧からもご覧いただけます。';
    console.error(error);
  }
})();
