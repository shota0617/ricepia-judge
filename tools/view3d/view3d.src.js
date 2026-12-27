/* にしおさんぽGO — 歩く地図の 立体の 絵（店主 2026-12-26「いまの2Dゲームをそのまま3D化する」）
 * 遊びの しくみ（迷路・当たり・名所・保存）は pixel.js の まま。ここは「絵」だけ。
 * 座標：X＝マス x・Z＝マス y（南が ＋）・Y＝高さ（1＝1マス＝8m）。カメラは いつも 北向き。
 * 作り直し：node tools/view3d/build.mjs → nishio-go/view3d.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, PointLight, Mesh, Group, BufferGeometry, BufferAttribute,
  MeshLambertMaterial, MeshPhongMaterial, MeshBasicMaterial, CanvasTexture, NearestFilter, LinearFilter, RepeatWrapping, SRGBColorSpace, SphereGeometry,
  PlaneGeometry, CircleGeometry, Vector3, Vector4, Quaternion, Matrix4, Raycaster, Plane, PCFShadowMap, BackSide, DoubleSide,
} from 'three';

const CH = 16, PX = 16, PITCH = 45 * Math.PI / 180, FOV = 32, LEAN = 0.42;
const HD = [1.02, 1.17, 1.33, 1.5, 1.66], HF = [0, 0.8, 1, 0.8, 0];   // 生け垣の 断面：道すじからの 遠さ → 高さ
const HH = { ike: 0.72, cha: 0.62, ishi: 0.66, kuro: 0.95, ami: 0.78, dote: 0.5, matsu: 0.85, ine: 0.6 };
const hash = (x, y) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function create(host, env) {
  const { C, K } = env;
  const cv = document.createElement('canvas');
  cv.id = 'px3d'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none';
  const gl = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });   // 作れない 端末では ここで 例外 → 2D の まま
  host.style.position = 'relative';
  host.parentNode.insertBefore(cv, host);
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(FOV, 1, 4, 260);
  const sky = new Color('#bfe3f0'); scene.background = sky; scene.fog = new Fog(sky, 80, 150);
  const hemi = new HemisphereLight('#f4f8ff', '#a9b3a2', 1.55), sun = new DirectionalLight('#fff2dc', 2.05), lamp = new PointLight('#ffcf8a', 0, 14, 1.4);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 34, bottom: -26, near: 1, far: 120 });
  scene.add(hemi, sun, sun.target, lamp);

  let base = null;                       // 原点（マス）。大きな 数の ままだと 絵が ふるえる
  const world = new Group(); scene.add(world);

  /* ---- 高さ（標高。水は 一段 低く） ---- */
  let h0 = 0;
  const hC = new Map(); let hKey = '';
  function hv(x, y) {                     // マスの かど
    const k = x * 100003 + y; let v = hC.get(k);
    if (v !== undefined) return v;
    const m = env.heightAt(x, y);
    let wet = true;
    for (let j = -1; j <= 0 && wet; j++) for (let i = -1; i <= 0; i++) if (env.codeAt(x + i, y + j) !== C.A) { wet = false; break; }
    v = (m === null ? 0 : m / env.TILE_M) - (wet ? 0.34 : 0);
    if (m !== null) hC.set(k, v);
    return v;
  }
  const view = { x: 0, y: 0, r: 0, h: 0 };   // いま 見える 所。その 外の 高さは 読まない（遠くの 札の 場所を 出す だけで、町じゅうの 標高の 絵を 200枚 いじょう 取って いた）
  function hAt(x, y) {
    if (view.r && (Math.abs(x - view.x) > view.r || Math.abs(y - view.y) > view.r)) return view.h;
    const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b;
    const p = hv(a, b), q = hv(a + 1, b), r = hv(a, b + 1), s = hv(a + 1, b + 1);
    return (p * (1 - u) + q * u) * (1 - v) + (r * (1 - u) + s * u) * v;
  }

  /* ---- ドット絵の 小片を 1枚に ---- */
  const AT = 1024, atlas = document.createElement('canvas'); atlas.width = atlas.height = AT;
  const ag = atlas.getContext('2d'); ag.imageSmoothingEnabled = false;
  const tex = (c, rep) => { const t = new CanvasTexture(c); t.magFilter = NearestFilter; t.minFilter = NearestFilter; t.generateMipmaps = false; t.colorSpace = SRGBColorSpace; if (rep) t.wrapS = t.wrapT = RepeatWrapping; return t; };
  const aTex = tex(atlas); let aN = 1; const slots = new Map();
  ag.fillStyle = '#fff'; ag.fillRect(0, 0, 16, 16);
  function slot(c, sx = 0, sy = 0, sw = 16, sh = 16, key = c) {
    let s = slots.get(key);
    if (s) return s;
    if (aN >= 4096) return slots.get('white');
    const i = aN++, X = (i % 64) * 16, Y = (i >> 6) * 16;
    ag.drawImage(c, sx, sy, sw, sh, X, Y, 16, 16); aTex.needsUpdate = true;
    const e = 0.06; s = [(X + e) / AT, 1 - (Y + 16 - e) / AT, (X + 16 - e) / AT, 1 - (Y + e) / AT];
    slots.set(key, s); return s;
  }
  slots.set('white', [4 / AT, 1 - 12 / AT, 12 / AT, 1 - 4 / AT]);
  const white = slots.get('white');

  /* ---- 三角形を ためる 箱 ---- */
  class Buf {
    constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
    quad(a, b, c, d, n, uv = white, col = [1, 1, 1]) {   // a 左下・b 右下・c 右上・d 左上
      const [u0, v0, u1, v1] = uv, P = [a, b, c, a, c, d], U = [u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1];
      for (const q of P) { this.p.push(q[0], q[1], q[2]); this.n.push(n[0], n[1], n[2]); this.c.push(col[0], col[1], col[2]); }
      this.u.push(...U);
    }
    tri(a, b, c, n, col) { for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(n[0], n[1], n[2]); this.c.push(col[0], col[1], col[2]); this.u.push(white[0], white[1]); } }
    geo() {
      const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3));
      g.setAttribute('uv', new BufferAttribute(new Float32Array(this.u), 2)); if (this.c.length) g.setAttribute('color', new BufferAttribute(new Float32Array(this.c), 3));
      g.computeBoundingSphere(); return g;
    }
  }
  const srgb = h => { const c = new Color(h); return [c.r, c.g, c.b]; };

  /* ---- 材料 ---- */
  const solidM = new MeshLambertMaterial({ map: aTex, vertexColors: true });
  const cardM = new MeshLambertMaterial({ map: aTex, vertexColors: true, alphaTest: 0.5, side: DoubleSide, emissive: '#ffffff', emissiveMap: aTex, emissiveIntensity: 0.16 });
  // 地面：上に「足あと・道すじ・光」の 絵（decal）を 重ねる
  const decal = document.createElement('canvas'), DW = 44, DH = 60; decal.width = DW * PX; decal.height = DH * PX;
  const dTex = tex(decal), dU = { uDecal: { value: dTex }, uRect: { value: new Vector4(0, 0, DW, DH) } };
  const groundMat = map => {
    const m = new MeshLambertMaterial({ map });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, dU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvXZ=(modelMatrix*vec4(position,1.)).xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDecal;uniform vec4 uRect;varying vec2 vXZ;')
        .replace('#include <map_fragment>', '#include <map_fragment>\nvec2 q=(vXZ-uRect.xy)/uRect.zw; if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 d=texture2D(uDecal,vec2(q.x,1.-q.y));diffuseColor.rgb=mix(diffuseColor.rgb,d.rgb,d.a);}');
    };
    m.customProgramCacheKey = () => 'ground'; return m;
  };
  const dentU = { uDent: { value: new Vector4(0, 0, 0, 0) }, uT: { value: 0 } }, hedgeMs = new Map();
  function hedgeM(style, src) {
    const old = hedgeMs.get(style);
    if (old && old.src === src) return old.m;
    const m = new MeshLambertMaterial({ map: tex(src, true) });
    m.onBeforeCompile = s => {   // やわらかい 生け垣：当たった 所が ぽよんと 押される
      Object.assign(s.uniforms, dentU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uDent;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec2 dv=(modelMatrix*vec4(position,1.)).xz-uDent.xy;float dk=exp(-dot(dv,dv)*.55);transformed.xz+=uDent.zw*dk;');
    };
    m.customProgramCacheKey = () => 'hedge'; hedgeMs.set(style, { src, m }); return m;
  }

  /* ---- 建物：つながった マスを 1つの 建物に ---- */
  const bC = new Map();
  function building(tx, ty) {
    const k = tx + ',' + ty; let b = bC.get(k);
    if (b) return b;
    const q = [[tx, ty]], seen = new Set([k]); let mx = tx, my = ty;
    for (let i = 0; i < q.length && q.length < 500; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = q[i][0] + dx, y = q[i][1] + dy, kk = x + ',' + y;
      if (!seen.has(kk) && env.codeAt(x, y) === C.B) { seen.add(kk); q.push([x, y]); if (y < my || (y === my && x < mx)) { mx = x; my = y; } }
    }
    const n = q.length, r = hash(mx, my);
    const fl = n > 60 ? 2 : n > 12 ? 1 + r % 3 : 1 + r % 2;   // 階の 数（ひかえめに。道が かくれない ように）
    let g = 0, gn = 0; for (const [x, y] of q) { if (gn++ > 40) break; g += hAt(x + .5, y + .5); }
    b = { h: 0.2 + fl * 0.74, fl, ground: g / Math.min(gn, n), r };
    for (const kk of seen) bC.set(kk, b);
    return b;
  }
  const pxCol = (c, x, y) => { const d = c.getContext('2d').getImageData(x, y, 1, 1).data; return srgb(`rgb(${d[0]},${d[1]},${d[2]})`); };
  const houseC = new Map();
  function houseCols(v) { let q = houseC.get(v % 50); if (!q) { const c = env.houseTile(v % 50); if (!c) return null; q = [pxCol(c, 8, 6), pxCol(c, 3, 11)]; houseC.set(v % 50, q); } return q; }
  function box(B, x0, y0, z0, x1, y1, z1, col, uv) {
    B.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], uv, col); B.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], uv, col);
    B.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], uv, col); B.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], uv, col);
    B.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], white, col);
  }
  function house(B, tx, ty, gy) {
    const v = env.tileVarAt(C.Q, tx, ty), cs = env.houseTile(0) && houseCols(v), r = hash(tx, ty);
    const [rc, wc] = cs || [[.25, .28, .34], [.9, .88, .8]], turn = Math.floor(v / 50) & 1;
    const cx = tx + .5 - base.x + ((r & 7) - 3.5) * .012, cz = ty + .5 - base.y, w = turn ? .34 : .42, d = turn ? .42 : .34, h = .5 + (r >> 4 & 3) * .06, y0 = gy - .1, y1 = gy + h, rh = .3, o = .07;
    box(B, cx - w, y0, cz - d, cx + w, y1, cz + d, wc);
    const win = srgb('#7fb6d8'), dr = srgb('#6b4526'), z = cz + d + .006;   // 南の 窓と 戸
    const pane = (a, b, c, e, col) => B.quad([cx + a, gy + b, z], [cx + c, gy + b, z], [cx + c, gy + e, z], [cx + a, gy + e, z], [0, 0, 1], white, col);
    pane(-w * .75, h * .45, -w * .3, h * .8, win); pane(w * .3, h * .45, w * .75, h * .8, win); pane(-w * .16, 0, w * .16, h * .62, dr);
    const X0 = cx - w - o, X1 = cx + w + o, Z0 = cz - d - o, Z1 = cz + d + o, e = y1 - .03, t = y1 + rh, dk = rc.map(c => c * .72);
    if (!turn) {
      const n = Math.hypot(rh, d + o), ny = (d + o) / n, nz = rh / n;
      B.quad([X0, e, Z1], [X1, e, Z1], [X1, t, cz], [X0, t, cz], [0, ny, nz], white, rc); B.quad([X1, e, Z0], [X0, e, Z0], [X0, t, cz], [X1, t, cz], [0, ny, -nz], white, dk);
      B.tri([X1, e, Z1], [X1, e, Z0], [X1, t, cz], [1, 0, 0], wc); B.tri([X0, e, Z0], [X0, e, Z1], [X0, t, cz], [-1, 0, 0], wc);
    } else {
      const n = Math.hypot(rh, w + o), ny = (w + o) / n, nx = rh / n;
      B.quad([X1, e, Z1], [X1, e, Z0], [cx, t, Z0], [cx, t, Z1], [nx, ny, 0], white, rc); B.quad([X0, e, Z0], [X0, e, Z1], [cx, t, Z1], [cx, t, Z0], [-nx, ny, 0], white, dk);
      B.tri([X0, e, Z1], [X1, e, Z1], [cx, t, Z1], [0, 0, 1], wc); B.tri([X1, e, Z0], [X0, e, Z0], [cx, t, Z0], [0, 0, -1], wc);
    }
  }
  const TREE = ['#3f7a3c', '#4f8f45', '#5f9a4a', '#37704a', '#6d9a4c'].map(srgb), KOYO = ['#d98a35', '#c9562e', '#e0b040', '#7a9a45'].map(srgb), SAKU = ['#f3b9cb', '#f7cfdb'].map(srgb), TRUNK = srgb('#6b4a2e');
  function blob(B, x, y, z, r, ry, col, seed) {   // まるい 葉の かたまり（6角 × 3段）
    const N = 7, rings = [[-.75, .62], [-.05, 1], [.62, .72]], pt = [];
    for (const [yy, rr] of rings) pt.push(Array.from({ length: N }, (_, i) => { const a = (i + (seed & 3) * .2) / N * Math.PI * 2, j = 1 + ((hash(seed + i, rr * 10 | 0) & 7) - 3) * .025; return [x + Math.cos(a) * r * rr * j, y + yy * ry, z + Math.sin(a) * r * rr * j]; }));
    const nn = q => { const a = (q[0] - x) / r, b = (q[1] - y) / ry, c = (q[2] - z) / r, l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
    const T = (a, b, c) => { for (const q of [a, b, c]) { const n = nn(q), s = .82 + .22 * n[1]; B.p.push(...q); B.n.push(...n); B.c.push(col[0] * s, col[1] * s, col[2] * s); B.u.push(white[0], white[1]); } };
    const top = [x, y + ry, z];
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; for (let k = 0; k < 2; k++) { T(pt[k][i], pt[k + 1][i], pt[k][j]); T(pt[k][j], pt[k + 1][i], pt[k + 1][j]); } T(pt[2][i], top, pt[2][j]); }
  }
  function tree(B, x, z, gy, s, seed) {
    const se = env.season(), pal = se.sakura ? SAKU : se.koyo ? KOYO : TREE, col = pal[seed % pal.length];
    box(B, x - .05 * s, gy - .1, z - .05 * s, x + .05 * s, gy + .4 * s, z + .05 * s, TRUNK);
    if (seed % 5 === 0) { blob(B, x, gy + .62 * s, z, .36 * s, .36 * s, col, seed); blob(B, x, gy + 1.05 * s, z, .24 * s, .34 * s, col.map(c => c * 1.12), seed + 9); }
    else blob(B, x, gy + .74 * s, z, .44 * s, .46 * s, col, seed);
  }

  /* ---- 生け垣：道すじからの 遠さで 断面を 切り出す（2D と 同じ 形・同じ 当たり） ---- */
  function hedges(x0, y0, curves, out) {
    const R = .5, N = CH / R + 3, D = new Float32Array(N * N).fill(9), S = new Array(N * N);
    for (const { q, st } of curves) for (let i = 1; i < q.length; i++) {
      const ax = q[i - 1][0], ay = q[i - 1][1], dx = q[i][0] - ax, dy = q[i][1] - ay, l = dx * dx + dy * dy, m = 2.4;
      const i0 = Math.max(0, Math.floor((Math.min(ax, ax + dx) - m - x0) / R) + 1), i1 = Math.min(N - 1, Math.ceil((Math.max(ax, ax + dx) + m - x0) / R) + 1), j0 = Math.max(0, Math.floor((Math.min(ay, ay + dy) - m - y0) / R) + 1), j1 = Math.min(N - 1, Math.ceil((Math.max(ay, ay + dy) + m - y0) / R) + 1);
      for (let b = j0; b <= j1; b++) for (let a = i0; a <= i1; a++) {
        const px = x0 + (a - 1) * R, py = y0 + (b - 1) * R, t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0, d = Math.hypot(px - ax - dx * t, py - ay - dy * t);
        if (d < D[b * N + a]) { D[b * N + a] = d; S[b * N + a] = st; }
      }
    }
    const node = (a, b) => { const k = b * N + a, gx = D[b * N + Math.min(N - 1, a + 1)] - D[b * N + Math.max(0, a - 1)], gy = D[Math.min(N - 1, b + 1) * N + a] - D[Math.max(0, b - 1) * N + a]; return [x0 + (a - 1) * R, y0 + (b - 1) * R, D[k], gx, gy]; };
    const cut = (P, v, keep) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], A = keep * (a[2] - v) >= 0, Bb = keep * (b[2] - v) >= 0; if (A) o.push(a); if (A !== Bb) { const t = (v - a[2]) / (b[2] - a[2]); o.push(a.map((q, k) => q + (b[k] - q) * t)); } } return o; };
    for (let b = 1; b <= CH / R; b++) for (let a = 1; a <= CH / R; a++) {
      const n = [node(a, b), node(a + 1, b), node(a, b + 1), node(a + 1, b + 1)], lo = Math.min(n[0][2], n[1][2], n[2][2], n[3][2]), hi = Math.max(n[0][2], n[1][2], n[2][2], n[3][2]);
      if (lo > HD[4] || hi < HD[0]) continue;
      const st = S[b * N + a] || S[b * N + a + 1] || S[(b + 1) * N + a] || 'ike', B = out[st] || (out[st] = new Buf()), H = HH[st] || .7;
      for (const T of [[n[0], n[2], n[1]], [n[1], n[2], n[3]]]) for (let k = 0; k < 4; k++) {
        if (hi < HD[k] || lo > HD[k + 1]) continue;
        const P = cut(cut(T, HD[k], 1), HD[k + 1], -1);
        if (P.length < 3) continue;
        const V = P.map(p => {
          const f = (p[2] - HD[k]) / (HD[k + 1] - HD[k]), h = (HF[k] + (HF[k + 1] - HF[k]) * f) * H, l = Math.hypot(p[3], p[4]) || 1, s = clamp((p[2] - 1.34) / .33, -1, 1), y = hAt(p[0], p[1]) + h - (h < .02 ? .08 : 0), up = Math.sqrt(1 - .85 * s * s);
          return { p: [p[0] - base.x, y, p[1] - base.y], n: [p[3] / l * s, up, p[4] / l * s], u: [(p[0] + p[1] * .35) / 2, (p[1] - h * 1.1) / 2] };
        });
        for (let i = 2; i < V.length; i++) for (const v of [V[0], V[i - 1], V[i]]) { B.p.push(...v.p); B.n.push(...v.n); B.u.push(...v.u); }
      }
    }
  }

  /* ---- 区画 ---- */
  const chunks = new Map();
  let need = [], rev = '';
  function curvesOf(cx, cy) {   // 区画と まわりの 道すじ。まだ 読めて いない 所が あれば null
    const x0 = cx * CH, y0 = cy * CH, out = []; let sig = 7;
    for (let b = Math.floor((y0 - 3) / K); b <= Math.floor((y0 + CH + 3) / K); b++) for (let a = Math.floor((x0 - 3) / K); a <= Math.floor((x0 + CH + 3) / K); a++) {
      const cs = env.curves(a, b); if (!cs) return null;
      if (cs.length) { const st = env.style(a, b); for (const q of cs) { out.push({ q, st }); sig = Math.imul(sig ^ (q.length * 31 + (q[0][0] * 8 | 0) + (q[0][1] * 16 | 0) + (q[q.length - 1][0] * 8 | 0) + (q[q.length - 1][1] * 64 | 0)), 16777619) >>> 0; } }
    }
    return { out, sig };
  }
  const drop = c => { for (const m of c.meshes) { world.remove(m); m.geometry.dispose(); if (m.userData.own) { m.material.map.dispose(); m.material.dispose(); } } c.meshes = []; };
  function buildChunk(cx, cy, maze) {
    const x0 = cx * CH, y0 = cy * CH;
    for (const [i, j] of [[-2, -2], [CH + 2, -2], [-2, CH + 2], [CH + 2, CH + 2]]) if (!env.ready(x0 + i, y0 + j)) return null;
    const cur = maze ? curvesOf(cx, cy) : { out: [], sig: 0 }; if (!cur) return null;
    const c = document.createElement('canvas'); c.width = c.height = CH * PX;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; env.paintFlat(g, x0, y0, CH, PX);
    if (cur.out.length) {   // 通路は 白く（2D と 同じ）
      g.save(); g.globalAlpha = .3; g.strokeStyle = '#fffef4'; g.lineWidth = 2.1 * PX; g.lineCap = g.lineJoin = 'round'; g.beginPath();
      for (const { q } of cur.out) q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo']((p[0] - x0) * PX, (p[1] - y0) * PX)); g.stroke(); g.restore();
    }
    const G = new BufferGeometry(), n1 = CH + 1, P = new Float32Array(n1 * n1 * 3), U = new Float32Array(n1 * n1 * 2), NN = new Float32Array(n1 * n1 * 3), I = [];
    for (let j = 0; j < n1; j++) for (let i = 0; i < n1; i++) {
      const k = j * n1 + i, x = x0 + i, y = y0 + j, l = [-(hv(x + 1, y) - hv(x - 1, y)) / 2, 1, -(hv(x, y + 1) - hv(x, y - 1)) / 2], L = Math.hypot(...l);
      P.set([x - base.x, hv(x, y), y - base.y], k * 3); U.set([i / CH, 1 - j / CH], k * 2); NN.set(l.map(v => v / L), k * 3);
      if (i < CH && j < CH) I.push(k, k + n1, k + 1, k + 1, k + n1, k + n1 + 1);
    }
    G.setAttribute('position', new BufferAttribute(P, 3)); G.setAttribute('normal', new BufferAttribute(NN, 3)); G.setAttribute('uv', new BufferAttribute(U, 2)); G.setIndex(I); G.computeBoundingSphere();
    const meshes = [], add = (geo, mat, cast, own) => { const m = new Mesh(geo, mat); m.receiveShadow = true; m.castShadow = cast; m.userData.own = own; m.matrixAutoUpdate = false; world.add(m); meshes.push(m); return m; };
    add(G, groundMat(tex(c)), false, true);
    const B = new Buf(), D = new Buf();
    const dist = (x, y) => { let d = 9; for (const { q } of cur.out) for (let i = 1; i < q.length; i++) { const ax = q[i - 1][0], ay = q[i - 1][1], dx = q[i][0] - ax, dy = q[i][1] - ay, l = dx * dx + dy * dy; if (Math.abs(ax - x) > 5 || Math.abs(ay - y) > 5) continue; const t = l ? clamp(((x - ax) * dx + (y - ay) * dy) / l, 0, 1) : 0; d = Math.min(d, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return d; };
    for (let ty = y0; ty < y0 + CH; ty++) for (let tx = x0; tx < x0 + CH; tx++) {
      const code = env.codeAt(tx, ty), X = tx - base.x, Z = ty - base.y, d = maze ? dist(tx + .5, ty + .5) : 9, open = d > 1.75;   // 通路と 生け垣の 上には 建てない
      if (code === C.B) {
        if (!open) continue;
        const is = (x, y) => env.codeAt(x, y) === C.B && (!maze || dist(x + .5, y + .5) > 1.75), b = building(tx, ty), y1 = b.ground + b.h, lo = Math.min(hv(tx, ty), hv(tx + 1, ty), hv(tx, ty + 1), hv(tx + 1, ty + 1)) - .1;
        B.quad([X, y1, Z + 1], [X + 1, y1, Z + 1], [X + 1, y1, Z], [X, y1, Z], [0, 1, 0], slot(env.roofTile(tx, ty)));
        const wall = (a, c2, n, s) => { const f = env.facade(tx, ty); for (let k = 0; k < b.fl; k++) { const yb = k ? b.ground + k * .74 : lo, yt = k === b.fl - 1 ? y1 : b.ground + (k + 1) * .74, t = k === 0 && s ? f.type : f.type === 4 ? 4 : 0; const src = f.row && f.row[t], uv = src ? slot(src, 0, k === b.fl - 1 ? 9 : 10, 16, k === b.fl - 1 ? 7 : 6, f.id + '/' + t + '/' + (k === b.fl - 1)) : white; B.quad([a[0], yb, a[1]], [c2[0], yb, c2[1]], [c2[0], yt, c2[1]], [a[0], yt, a[1]], n, uv); } };
        if (!is(tx, ty + 1)) wall([X, Z + 1], [X + 1, Z + 1], [0, 0, 1], true);
        if (!is(tx + 1, ty)) wall([X + 1, Z + 1], [X + 1, Z], [1, 0, 0]);
        if (!is(tx - 1, ty)) wall([X, Z], [X, Z + 1], [-1, 0, 0]);
        if (!is(tx, ty - 1)) wall([X + 1, Z], [X, Z], [0, 0, -1]);
        continue;
      }
      const r = hash(tx, ty), gy = hAt(tx + .5, ty + .5);
      if (code === C.Q) { if (open) house(B, tx, ty, gy); continue; }
      if (code === C.W || (code === C.M || code === C.K) && r % 3 === 0 || code === C.P && r % 9 === 0) { if (open) tree(B, X + .3 + (r & 15) / 38, Z + .3 + (r >> 4 & 15) / 38, gy, (code === C.W ? 1.05 : .95) + (r >> 8 & 7) * .06, r >>> 11); if (code !== C.P) continue; }
      if (maze && d < 1.9 && d > .75) continue;   // 生け垣の 中の 小物は かくす
      const pic = env.deco(code, tx, ty);
      if (pic) { const s = 1.05, y = gy - .02, zz = Z + .8, L = [0, Math.cos(LEAN) * s, -Math.sin(LEAN) * s]; D.quad([X, y, zz], [X + s, y, zz], [X + s, y + L[1], zz + L[2]], [X, y + L[1], zz + L[2]], [0, .8, .6], slot(pic)); }
    }
    if (B.p.length) add(B.geo(), solidM, true); if (D.p.length) add(D.geo(), cardM, true);
    const hs = {}; hedges(x0, y0, cur.out, hs);
    for (const st in hs) if (hs[st].p.length) add(hs[st].geo(), hedgeM(st, env.hedge(st)), true);
    return { meshes, sig: cur.sig, maze, rev, hk: env.demKey() };
  }

  /* ---- 立て絵（名所・人・宝箱）：ドット絵に 厚みを つけて 立てる ---- */
  const cuts = new Map(), live = new Map(); let stamp = 0;
  function cutMat(img, side) {
    let e = cuts.get(img);
    if (!e) { const map = tex(img); e = [new MeshLambertMaterial({ map, alphaTest: .5, emissive: '#fff', emissiveMap: map, emissiveIntensity: .22, side: DoubleSide }), new MeshLambertMaterial({ map, alphaTest: .5, color: '#7d7468', side: DoubleSide })]; cuts.set(img, e); }
    return e[side];
  }
  const unit = new PlaneGeometry(1, 1); unit.translate(0, .5, 0);
  // key：同じ 物は 使い回す・(x, y)：足もとの マス・size：マス・foot：絵の 下から 足もとまでの わりあい・deep：厚みの 枚数
  function sprite(key, img, x, y, size, { foot = 0, deep = 1, lift = 0, w = size } = {}) {
    if (!base || !img || !img.width) return;
    let o = live.get(key);
    if (!o || o.deep !== deep) { if (o) scene.remove(o.g); o = { g: new Group(), deep, img: null }; for (let i = 0; i < deep; i++) { const m = new Mesh(unit, cutMat(img, i ? 1 : 0)); m.castShadow = i === 0; m.position.set(0, 0, -i * .055 / size); o.g.add(m); } scene.add(o.g); live.set(key, o); }
    if (o.img !== img) { o.img = img; o.g.children.forEach((m, i) => { m.material = cutMat(img, i ? 1 : 0); }); }
    o.t = stamp; o.g.visible = true;
    const le = foot ? .62 : LEAN, z = y + foot * size * 1.25;
    o.g.position.set(x - base.x, hAt(x, z) + lift - .02, z - base.y); o.g.rotation.x = -le; o.g.scale.set(w, size, size);
    const p = screen(x, z, lift), q = screen(x, z - Math.sin(le) * size, Math.cos(le) * size + hAt(x, z) - hAt(x, z - Math.sin(le) * size) + lift);
    if (!p || p[2] > 1) return null;
    const s = p[1] - q[1];
    return [(p[0] + q[0]) / 2 - s / 2, q[1], s];   // 画面の 上の 四角（タップ・印に 使う）
  }

  /* ---- 電車・車・船：小さな 箱の 模型 ---- */
  const CAR = ['#f2f2ee', '#d8392f', '#2f6fc4', '#b9c2cc', '#f0c530'].map(srgb), GLASS = srgb('#5f93b8'), TIRE = srgb('#26262a'), models = new Map();
  function model(kind, color, head) {   // 前は −Z
    const k = kind + color + (head ? 'h' : ''); let g = models.get(k); if (g) return g;
    const B = new Buf(), b = (x, y0, z0, y1, z1, c) => box(B, -x, y0, z0, x, y1, z1, c);
    if (kind === 'train') {   // 赤い 電車
      const red = srgb('#cf2f2a'), dk = srgb('#3a3a40');
      b(.2, .06, -.44, .14, .44, dk); b(.25, .14, -.49, .42, .49, red); b(.255, .42, -.46, .56, .46, GLASS); b(.25, .56, -.49, .66, .49, red); b(.19, .66, -.42, .7, .42, srgb('#a9aeb6'));
      if (head) { b(.2, .4, -.5, .58, -.45, srgb('#26384a')); for (const s of [-1, 1]) box(B, s * .16 - .04, .22, -.505, s * .16 + .04, .3, -.48, srgb('#fff3b0')); }
    } else if (kind === 'car') {
      const c = CAR[color % 5]; b(.17, .08, -.32, .23, .32, c); b(.15, .23, -.17, .36, .22, GLASS); b(.14, .36, -.15, .4, .2, c);
      for (const s of [-1, 1]) for (const z of [-.2, .2]) box(B, s * .17 - .03, .02, z - .06, s * .17 + .03, .14, z + .06, TIRE);
      for (const s of [-1, 1]) box(B, s * .11 - .03, .14, -.33, s * .11 + .03, .19, -.31, srgb('#fff3b0'));
    } else {
      const w = srgb('#f4f1e6'), bl = srgb('#2f6fae'); b(.2, .02, -.3, .2, .42, w); b(.13, .02, -.44, .22, -.3, w); b(.205, .1, -.28, .14, .42, bl); b(.12, .2, -.02, .44, .26, w); b(.125, .3, 0, .39, .2, GLASS); b(.13, .44, -.04, .48, .28, bl);
    }
    g = B.geo(); models.set(k, g); return g;
  }
  function vehicle(key, kind, color, x, y, dx, dy, head) {
    if (!base) return;
    key = 'v' + key; let o = live.get(key);
    if (!o) { o = { g: new Mesh(model(kind, color, head), solidM), a: Math.atan2(-dx, -dy) }; o.g.castShadow = true; o.g.scale.setScalar(kind === 'train' ? 1.04 : 1); scene.add(o.g); live.set(key, o); }
    let d = Math.atan2(-dx, -dy) - o.a; d = Math.atan2(Math.sin(d), Math.cos(d)); o.a += d * .16;
    o.t = stamp; o.g.visible = true; o.g.rotation.y = o.a; o.g.position.set(x - base.x, hAt(x, y) + (kind === 'boat' ? .16 : .01), y - base.y);
  }
  function hidden(x, y) {   // 手前の 建物・家の かげか
    const g = hAt(x, y) + .3;
    for (let i = 1; i <= 3; i++) { const tx = Math.floor(x), ty = Math.floor(y + i * .8); if (ty === Math.floor(y)) continue; if (env.codeAt(tx, ty) === C.B && !(last && last.maze && nearPath(tx + .5, ty + .5))) { const b = building(tx, ty); if (b.ground + b.h > g + i * .8 * Math.tan(PITCH)) return true; } }
    return false;
  }
  function nearPath(x, y) { const a = Math.floor(x / K), b = Math.floor(y / K); for (let j = b - 1; j <= b + 1; j++) for (let i = a - 1; i <= a + 1; i++) for (const q of env.curves(i, j) || []) for (const p of q) if (Math.hypot(p[0] - x, p[1] - y) < 1.6) return true; return false; }

  /* ---- お米：本当に まるい ---- */
  const rice = new Group(), body = new Group(); let foot = null, riceMesh = null, faceT = null; const faceU = { uFace: { value: null }, uFB: { value: new Vector4() }, uOn: { value: 0 } };
  const RA = .74, RB = .98, RC = .68;
  function riceMake(rb) {
    const g = new SphereGeometry(1, 48, 36), p = g.attributes.position, nx = (rb.nx - rb.gx) / rb.a, ny = -(rb.ny - rb.gy) / rb.b, nr = rb.nr / rb.a;
    for (let i = 0; i < p.count; i++) {   // 胚芽の くぼみ
      const v = new Vector3().fromBufferAttribute(p, i), d = new Vector3(v.x - nx, v.y - ny, v.z * .9), l = d.length();
      if (l < nr * 1.12) { const f = nr * 1.12 / l; v.x = nx + d.x * f; v.y = ny + d.y * f; v.z *= f; if (v.length() > 1) v.normalize().multiplyScalar(.97); }
      p.setXYZ(i, v.x, v.y, v.z);
    }
    const g2 = g.clone(); g.scale(RA, RB, RC); g.computeVertexNormals();
    const m = new MeshPhongMaterial({ color: '#ffffff', shininess: 60, specular: '#777777', emissive: '#8c9096', emissiveIntensity: .34 });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, faceU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;uniform sampler2D uFace;uniform vec4 uFB;uniform float uOn;')
        .replace('#include <color_fragment>', `#include <color_fragment>\nif(uOn>.5&&vO.z>0.){vec2 f=vec2(uFB.x+vO.x/${RA.toFixed(3)}*uFB.z,uFB.y-vO.y/${RB.toFixed(3)}*uFB.w);if(f.x>0.&&f.x<1.&&f.y>0.&&f.y<1.){vec4 t=texture2D(uFace,vec2(f.x,1.-f.y));diffuseColor.rgb=mix(diffuseColor.rgb,t.rgb,step(.5,t.a));}}`);
    };
    riceMesh = new Mesh(g, m); riceMesh.castShadow = true; riceMesh.receiveShadow = false;
    g2.scale(RA + .035, RB + .035, RC + .035); const line = new Mesh(g2, new MeshBasicMaterial({ color: '#3a342c', side: BackSide }));
    body.add(riceMesh, line); line.renderOrder = 8; riceMesh.renderOrder = 9; rice.add(body); scene.add(rice);
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 4, 32, 32, 31); q.addColorStop(0, 'rgba(20,24,30,.62)'); q.addColorStop(.6, 'rgba(20,24,30,.34)'); q.addColorStop(1, 'rgba(20,24,30,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
    foot = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); foot.rotation.x = -Math.PI / 2; foot.renderOrder = 2; scene.add(foot);
  }
  const faces = new Map(), qa = new Quaternion(), qb = new Quaternion(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Zz = new Vector3(0, 0, 1);
  function hero(o) {
    rice.visible = !!o; if (foot) foot.visible = !!o; if (!o) return;
    const rb = o.rb; if (!riceMesh) riceMake(rb);
    const see = !hidden(o.x, o.y) && !(env.codeAt(Math.floor(o.x), Math.floor(o.y)) === C.B); for (const m of body.children) m.material.depthTest = see;   // 建物の うしろでも お米は いつも 見える
    const f = (rb.faces && rb.faces[o.mood]) || rb.face; let t = faces.get(f); if (!t) { t = tex(f); faces.set(f, t); }
    faceU.uFace.value = t; faceU.uOn.value = 1; const N = f.width; faceU.uFB.value.set(rb.gx / N, rb.gy / N, rb.a / N, rb.b / N);
    qa.setFromAxisAngle(X, -.5 * (1 - Math.min(1, o.v / 3) * .35));   // 少し 上を 向く（顔が 見える）
    body.quaternion.copy(qa).multiply(qb.setFromAxisAngle(Zz, -o.th)).multiply(qb.setFromAxisAngle(Y, o.spin)).multiply(qb.setFromAxisAngle(X, o.pitch));
    const e = new Matrix4().makeRotationFromQuaternion(body.quaternion).elements, low = Math.sqrt((e[1] * RA) ** 2 + (e[5] * RB) ** 2 + (e[9] * RC) ** 2);
    const k = o.b / RB; rice.scale.set(o.sx * k, o.sy * k, o.sx * k); rice.position.set(o.x - base.x, hAt(o.x, o.y) + low * o.sy * k + o.hop, o.y - base.y);
    foot.position.set(o.x - base.x + .06, hAt(o.x, o.y) + .035, o.y - base.y + .04); foot.scale.setScalar(2.5 * RA * k / (1 + o.hop));   // 足もとの 影
    const c = Math.cos(PITCH), s = Math.sin(PITCH), up = i => e[i * 4 + 1] * c - e[i * 4 + 2] * s, q = v3.copy(rice.position).project(cam);
    return (1 - q.y) / 2 * H - Math.hypot(up(0) * RA, up(1) * RB, up(2) * RC) * k * o.sy * Ts;   // 画面での 頭の てっぺん
  }

  /* ---- 1こま ---- */
  let lv = 0, ema = 16, slowT = 0, prevT = 0, dead = false, tick = 0;
  const SC = [1, .75, .6];
  function pace() {   // 遅い スマホでは だんだん かるく する。それでも だめなら これまでの 2Dの 絵に もどす
    const t = performance.now(), d = t - prevT; prevT = t;
    if (d > 250 || d <= 0) return;   // かくれて いた・読みこみの 山
    ema += (d - ema) * .05; if (ema < 27) slowT = 0; else slowT += d;
    if (slowT > (lv < 2 ? 2500 : 6000)) { slowT = 0; if (lv < 2) { ema = 16; level(lv + 1); } else if (ema > 42) { dead = true; off(); } }
  }
  function level(n) { lv = n; W = 0; const s = n ? 1024 : 2048; if (n === 2) { gl.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(m => { if (m.material) m.material.needsUpdate = true; }); } else { sun.shadow.mapSize.set(s, s); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } }
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; off(); });
  const ray = new Raycaster(), v3 = new Vector3(), pl = new Plane(Y, 0); let W = 0, H = 0, Ts = 40, last = null, on = false, builtN = 0;
  function begin(o) {   // o：cam（お米の マス）・w・h・cy・ts（お米の 所の 1マス＝何点）
    stamp++; last = o; pace(); if (dead) return;
    if (aN > 3900) { for (const c of chunks.values()) drop(c); chunks.clear(); slots.clear(); slots.set('white', white); aN = 1; }   // 長く 遊んで 絵の 置き場が いっぱい：作り直す
    if (cuts.size > 300) { const use = new Set([...live.values()].map(v => v.img)); for (const [k, e] of cuts) if (!use.has(k)) { e[0].map.dispose(); e.forEach(m => m.dispose()); cuts.delete(k); } }
    if (!base || Math.hypot(o.cam.x - base.x, o.cam.y - base.y) > 1500) { for (const c of chunks.values()) drop(c); chunks.clear(); base = { x: Math.round(o.cam.x), y: Math.round(o.cam.y) }; }
    if (!on) { on = true; cv.style.display = 'block'; }
    if (W !== o.w || H !== o.h) { W = o.w; H = o.h; gl.setPixelRatio(Math.min(1, 1000 / Math.min(W, H)) * SC[lv]); gl.setSize(W, H, false); }
    Ts = o.ts;
    const f = H / 2 / Math.tan(FOV * Math.PI / 360), D = f / Ts, x = o.cam.x - base.x, z = o.cam.y - base.y; Object.assign(view, { x: o.cam.x, y: o.cam.y, r: D * 3.5 }); const y = (view.h = hAt(o.cam.x, o.cam.y)) + .7;
    cam.aspect = W / H; cam.near = Math.max(1, D * .3); cam.far = D * 3.2; cam.setViewOffset(W, H, 0, H / 2 - o.cy, W, H);
    cam.position.set(x, y + Math.sin(PITCH) * D, z + Math.cos(PITCH) * D); cam.lookAt(x, y, z); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    scene.fog.near = D * 1.25; scene.fog.far = D * 2.1;
    uRect(o.cam);
    const n = clamp(o.night, 0, 1), sc = new Color('#bfe3f0').lerp(new Color('#141d3d'), n); sky.copy(sc); scene.fog.color.copy(sc);
    hemi.intensity = 1.55 - .7 * n; hemi.color.set('#f4f8ff').lerp(new Color('#7f95d8'), n); sun.intensity = 2.05 - 1.4 * n; sun.color.set('#fff2dc').lerp(new Color('#9db4f0'), n);
    lamp.intensity = 34 * n; lamp.position.set(x, y + 2.6, z + 1.4);
    const q = 52 / 2048, sx = Math.round(x / q) * q, sz = Math.round(z / q) * q; sun.target.position.set(sx, y, sz); sun.position.set(sx - 30, y + 40, sz - 5);
    dentU.uDent.value.set(o.dent.x - base.x, o.dent.y - base.y, o.dent.dx, o.dent.dy);
    /* 見える 区画（1こまに 2つ まで 作る） */
    const nr = Math.max(26, D * .62), zw = Math.max(14, W / Ts * .8), cx0 = Math.floor((o.cam.x - zw) / CH), cx1 = Math.floor((o.cam.x + zw) / CH), cy0 = Math.floor((o.cam.y - nr) / CH), cy1 = Math.floor((o.cam.y + nr * .72) / CH);
    if (env.demKey() !== hKey) { hKey = env.demKey(); hC.clear(); bC.clear(); }
    rev = o.rev; need = [];
    for (const [k, c] of chunks) { const [a, b] = k.split('_').map(Number); if (a < cx0 - 1 || a > cx1 + 1 || b < cy0 - 1 || b > cy1 + 1) { drop(c); chunks.delete(k); } }
    for (let b = cy0; b <= cy1; b++) for (let a = cx0; a <= cx1; a++) {
      const c = chunks.get(a + '_' + b), pr = Math.hypot((a + .5) * CH - o.cam.x, (b + .5) * CH - o.cam.y);
      if (!c) need.push([pr, a, b]); else if (c.rev !== rev || c.hk !== hKey || c.maze !== o.maze) need.push([pr + 100, a, b]);
      else if (o.maze && c.ck !== o.curveKey) { const s = curvesOf(a, b); if (s && s.sig !== c.sig) need.push([pr + 50, a, b]); else if (s) c.ck = o.curveKey; }
    }
    need.sort((p, q) => p[0] - q[0]);
    let made = 0; const t0 = performance.now();
    for (const [, a, b] of need) { if (made >= 3 || performance.now() - t0 > 14) break; const n2 = buildChunk(a, b, o.maze); if (!n2) continue; made++; builtN++; n2.ck = o.curveKey; const k = a + '_' + b, old = chunks.get(k); if (old) drop(old); chunks.set(k, n2); }
  }
  function uRect(c) { dU.uRect.value.set(Math.floor(c.x) - DW / 2 - base.x, Math.floor(c.y) - DH * .62 - base.y, DW, DH); }
  const decalAt = c => ({ ctx: decal.getContext('2d'), tx0: Math.floor(c.x) - DW / 2, ty0: Math.floor(c.y) - DH * .62, w: DW, h: DH, T: PX });
  function end() { if (dead) return; if (lv < 2 || ++tick & 1) dTex.needsUpdate = true; for (const [k, o] of live) if (o.t !== stamp) { o.g.visible = false; if (stamp - o.t > 600) { scene.remove(o.g); live.delete(k); } } gl.render(scene, cam); }
  function screen(x, y, lift = 0) { if (!base) return null; v3.set(x - base.x, hAt(x, y) + lift, y - base.y).project(cam); return [(v3.x + 1) * W / 2, (1 - v3.y) * H / 2, v3.z]; }
  function ground(px, py) {   // 画面の 点 → 地面の マス
    if (!base || !last) return null;
    ray.setFromCamera({ x: px / W * 2 - 1, y: 1 - py / H * 2 }, cam);
    let h = hAt(last.cam.x, last.cam.y), r = null;
    for (let i = 0; i < 4; i++) { pl.constant = -h; const q = ray.ray.intersectPlane(pl, v3); if (!q) return null; r = { x: q.x + base.x, y: q.z + base.y }; h = hAt(r.x, r.y); }
    return r;
  }
  function off() { if (on) { on = false; cv.style.display = 'none'; } }
  return { get live() { return on; }, get dead() { return dead; }, vehicle, hidden, level, begin, end, off, sprite, hero, screen, ground, hAt, decalAt, canvas: cv, fill: () => { aN = 3901; }, stats: () => ({ lv, ms: +ema.toFixed(1), chunks: chunks.size, wait: need.length, built: builtN, calls: gl.info.render.calls, tris: gl.info.render.triangles, slots: aN }) };
}
