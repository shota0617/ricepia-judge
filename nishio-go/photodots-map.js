// 写真一覧から開く配置図。歩くゲームのセーブや現在地は使わない。
(async () => {
  'use strict';
  const el = id => document.getElementById(id);
  const city = new URLSearchParams(location.search).get('city') === 'okazaki' ? 'okazaki' : 'nishio';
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

  // 岡崎版の9名所。正式名か括弧を外した別名が一意で、市域内にある場合だけ採用する。
  function okazakiPins(photos, spots, region) {
    const normalize = s => s.replace(/[\s　]+/g, '').replace(/ヶ/g,'ケ').replace(/ヵ/g,'カ');
    const places = new Map();
    for (const spot of spots) {
      for (const key of new Set([normalize(spot.name), normalize(spot.name.replace(/（[^）]*）|\([^)]*\)/g,''))])) {
        if (!places.has(key)) places.set(key, []);
        places.get(key).push(spot);
      }
    }
    const pins = [], seen = new Set();
    for (const photo of photos) {
      const sites = places.get(normalize(photo.name).replace(/(?:（岡崎市）|\(岡崎市\))$/,''));
      if (sites?.length !== 1 || seen.has(photo.file) || !/^[a-z0-9_-][a-z0-9_.-]*\.(png|webp|jpe?g|gif)$/i.test(photo.file)) continue;
      const {lat,lng,name} = sites[0];
      if (!region.rings.some(r => insideRing(lat,lng,r))) continue;
      seen.add(photo.file);
      pins.push({file:photo.file,name,lat,lng});
    }
    return pins;
  }

  try {
    const region = NISHIO_REGION.cities.find(r => r.id === (city === 'nishio' ? 'nishio-city' : 'okazaki'));
    const [photos, spots, atlas, extra] = await Promise.all([
      read('photodots'), read('spots'), read('photodots-map-thumbnails').catch(() => null),
      city === 'nishio' ? Promise.all([read('osm-spots'),read('landmarks'),read('photodot-places').catch(() => null)]) : Promise.resolve([])
    ]);
    const pins = city === 'nishio' ? nishioPhotoDotsMap.matchAll(photos,spots,...extra) : okazakiPins(photos,spots.spots,region);
    const lookup = new Map(photos.map(p => [p.file,p]));
    const groups = new Map();
    for (const {lat,lng,name,file} of pins) {
      const key = lat + ',' + lng;
      if (!groups.has(key)) groups.set(key, {lat,lng,name,photos:[],index:0});
      groups.get(key).photos.push(lookup.get(file));
    }
    const sites = [...groups.values()].sort((a,b) => a.name.localeCompare(b.name,'ja'));
    if (!sites.length) { el('status').textContent = '地図に配置された写真はまだありません。'; return; }
    const map = L.map('map', {scrollWheelZoom:false, maxZoom:19});
    L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
      maxZoom:19, maxNativeZoom:18, attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html">地理院タイル</a>'
    }).addTo(map);
    L.polygon(region.rings.map(r => [r]), {
      color:city === 'nishio' ? '#345f46' : '#5a4083', weight:1.5, fillOpacity:0.055, interactive:false,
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
      const tile = document.createElement('div');
      tile.style.cssText = 'position:absolute;inset:0;border-radius:2px;background-position:center;background-size:cover';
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
      const size = active ? 54 : 30;
      return L.divIcon({html:tile, className:'tile-photo' + (active ? ' chosen' : ''), iconSize:[size,size], iconAnchor:[size/2,size/2]});
    }
    function show(site,zoom) {
      if (selected && selected !== site) selected.marker.setIcon(icon(selected,false));
      selected = site;
      site.marker.setIcon(icon(site,true));
      if (zoom) map.setView([site.lat,site.lng], Math.max(map.getZoom(),15));
      el('sites').selectedIndex = sites.indexOf(site);
      const photo = site.photos[site.index];
      el('photo').hidden = false;
      el('photo').src = photoURL(photo); el('photo').alt = photo.subject || photo.name;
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
    const start = sites.find(s => s.photos.some(p => p.file === photos.at(-1)?.file)) || sites[0];
    show(start,false);
    el('status').textContent = '地図に配置 ' + pins.length.toLocaleString('ja-JP') + '枚・' + sites.length + '地点。地点を選ぶと、その場所の写真を順に見られます。';
  } catch (error) {
    el('status').textContent = '配置マップを読み込めませんでした。写真ドット一覧からもご覧いただけます。';
    console.error(error);
  }
})();
