import { k, G, icon } from "./common.mjs";
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
// 보이는 면: 윗면, +x 면, +y 면. 뒤(작은 x+y, 낮은 z)부터 그린다.
const only = process.argv[2] ? process.argv[2].split(",") : null;
const I = (name, b, f, o) => { if (!only || only.includes(name)) icon(name, b, f, o); };
const lat = (S, P, mer, o, a, cls, opt = {}) => S(G.lathe(mer, G.frameAlong(o, a), P, { steps: 40, ...opt }), { tone: "hi", className: cls });
const pr = (S, P, o, a, u, v, poly, len, cls) => S(G.prismOf(G.frameOf(o, a, u, v), poly, 0, len, P), { tone: "hi", className: cls });
const dot = (at, p, r, fill) => { const q = at(p); return `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${fill}"/>`; };
const poly = (at, pts, fill, extra = "") => `<path d="${k.pathOf(pts.map(at), true)}" fill="${fill}" ${extra}/>`;
const line = (at, pts, stroke, w = 1.4) => `<path d="${k.pathOf(pts.map(at))}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

// ===== 표지 =====
I("axe", [[-26, -10, 0], [26, 10, 70]], ({ S, P, halo, tube, at }, out) => {
  halo({ x: -22, y: -8, w: 44, d: 16, r: 8 });
  tube([[-14, 0, 2], [10, 0, 62]], 2.4, "wood");
  // 돌날: 손잡이 위쪽에 가로로 박힌 쐐기
  const blade = [[-2, -3], [20, -5.5], [26, 0], [20, 5.5], [-2, 3], [-6, 0]];
  out.push(pr(S, P, [4, -3.4, 50], Y, X, Z, blade.map(([u, v]) => [u, v * 1.4]), 6.8, "stone"));
  // 묶은 끈
  for (const z of [44, 47.5, 55, 58.5]) { const x = -14 + (z - 2) * 24 / 60; tube([[x - 2.6, -2.8, z], [x + 2.6, 2.8, z + 1]], 0.7, "cord"); }
}, { pad: 18 });

I("landline", [[-30, -24, 0], [30, 24, 34]], ({ box, S, P, halo, tube, at, cyl }, out) => {
  halo({ x: -30, y: -24, w: 60, d: 48, r: 10 });
  // 몸체: 앞이 낮은 경사
  const body = [[-22, 0], [22, 0], [22, 16], [10, 26], [-22, 26]];
  out.push(pr(S, P, [-28, 0, 0], X, Y, Z, body.map(([u, v]) => [u * 1, v * 0.95]), 56, "red"));
  // 경사면 번호 버튼 3x4
  const n = [0, 1, 0.0]; const slope = (u, w) => [u, 22 - w * 12 / Math.hypot(12, 10) * 1, 15.2 + w * 10 / Math.hypot(12, 10)];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const x = -2 + c * 7, s = 1.6 + r * 3.4; const p = [x, 21.6 - s * 0.77, 15.6 + s * 0.64];
    out.push(box(p[0], p[1] - 1.1, p[2] - 0.6, 4.6, 2.2, 1.4, { tone: "hi", className: "steel" }, 0.6, 0.2));
  }
  // 수화기 받침 두 개 + 수화기
  out.push(box(-24, -20, 24.5, 8, 8, 4, { tone: "hi", className: "red" }, 1.5, 0.4));
  out.push(box(-24, 2, 24.5, 8, 8, 4, { tone: "hi", className: "red" }, 1.5, 0.4));
  tube([[-20, -24, 31], [-20, -14, 33], [-20, 8, 33], [-20, 18, 31]], 2.6, "red");
  out.push(lat(S, P, [[0, 0], [0, 5.6], [3.4, 5.6], [4.2, 0]], [-20, -26, 30], Z, "red"));
  out.push(lat(S, P, [[0, 0], [0, 5.6], [3.4, 5.6], [4.2, 0]], [-20, 18, 30], Z, "red"));
  // 꼬인 선
  const coil = []; for (let i = 0; i <= 60; i++) { const t = i / 60; coil.push([28 + Math.cos(t * 40) * 1.6, -10 + t * 28, 3 + Math.sin(t * 40) * 1.6]); }
}, { pad: 18 });

I("phone-up", [[-14, -5, 0], [14, 5, 58]], ({ box, halo, at }, out) => {
  halo({ x: -16, y: -6, w: 32, d: 14, r: 4 });
  out.push(box(-14, -3, 0, 28, 6, 56, { tone: "hi", className: "navy" }, 1.4, 0.6));
  out.push(box(-12, 3, 3, 24, 0.4, 50, { tone: "hi", className: "glass" }, 0.4, 0));
  const tile = (x, z, w, h, c) => out.push(box(x, 3.4, z, w, 0.3, h, { tone: "hi", className: c }, 0.3, 0));
  tile(-10, 38, 9, 9, "hot"); tile(1, 38, 9, 9, "lens"); tile(-10, 27, 9, 9, "leaf"); tile(1, 27, 9, 9, "warm");
  tile(-10, 16, 20, 8, "body"); tile(-10, 7, 20, 6, "cold");
}, { pad: 20 });

// ===== 자원 8 =====
I("res-person", [[-14, -14, 0], [14, 14, 62]], ({ S, P, halo, at }, out) => {
  halo({ x: -14, y: -14, w: 28, d: 28, r: 14 });
  out.push(lat(S, P, [[0, 0], [0, 12], [4, 12.6], [24, 11], [33, 8], [38, 4.6], [40, 0]], [0, 0, 0], Z, "hot"));
  out.push(lat(S, P, [[0, 0], [0, 3], [3, 3.2], [3, 0]], [0, 0, 39.4], Z, "skin"));
  out.push(S(G.sphereOf([0, 0, 50.5], 9.6, P), { tone: "hi", className: "skin" }));
  out.push(lat(S, P, [[0, 0], [0, 9.9], [2.6, 9.4], [5.4, 7.4], [7, 4], [7.6, 0]], [0, 0, 51], Z, "hair"));
});
I("res-info", [[-26, -14, 0], [26, 14, 50]], ({ box, halo }, out) => {
  halo({ x: -26, y: -14, w: 52, d: 28, r: 3 });
  const B = [[-24, 9, 44, "lens"], [-14, 8, 38, "hot"], [-5, 10, 46, "navy"], [6, 7, 34, "leaf"], [14, 9, 40, "warm"]];
  for (const [x, w, h, c] of B) {
    out.push(box(x, -12, 0, w, 24, h, { tone: "hi", className: c }, 0.6, 0.3));
    out.push(box(x + 1, -11, h, w - 2, 22, 0.6, { tone: "hi", className: "paper" }, 0.3, 0));
    out.push(box(x + 1.5, 12, h * 0.62, w - 3, 0.4, 2.6, { tone: "hi", className: "paper" }, 0.2, 0));
  }
});
I("res-tool", [[-34, -20, 0], [34, 20, 12]], ({ box, S, P, halo, tube }, out) => {
  halo({ x: -34, y: -20, w: 68, d: 40, r: 10 });
  // 드라이버 (뒤)
  out.push(lat(S, P, [[0, 0], [0, 3.6], [14, 3.8], [16, 2.4], [16, 0]], [-30, -12, 3.8], X, "hot"));
  out.push(lat(S, P, [[0, 0], [0, 1.1], [22, 1.1], [24, 0.4], [24, 0]], [-14, -12, 3.8], X, "steel"));
  // 망치 (앞)
  tube([[-28, 8, 2.4], [18, 8, 2.4]], 2.4, "wood");
  out.push(box(14, -4, 0, 9, 24, 9, { tone: "hi", className: "navy" }, 1, 0.5));
}, { az: 35 });
I("res-machine", [[-24, -20, 0], [24, 20, 66]], ({ box, cyl, S, P, halo, tube }, out) => {
  halo({ x: -24, y: -20, w: 48, d: 40, r: 3 });
  out.push(box(-22, -18, 0, 44, 36, 6, { tone: "hi", className: "navy" }, 2, 0.5));
  out.push(cyl(-8, -6, 3.4, 6, 54, { tone: "hi", className: "steel" }));
  out.push(box(-14, 4, 22, 28, 14, 3, { tone: "hi", className: "navy" }, 1, 0.3));
  out.push(box(-16, -14, 46, 30, 26, 16, { tone: "hi", className: "hot" }, 3, 0.8));
  out.push(cyl(-2, -1, 7, 60, 6, { tone: "hi", className: "navy" }));
  out.push(lat(S, P, [[0, 0], [0, 3], [6, 2.4], [8, 1], [12, 0.4], [14, 0]], [2, 6, 46], [0, 0, -1], "steel"));
  tube([[14, -4, 54], [22, -4, 52], [24, -4, 46]], 1, "steel");
  out.push(box(-6, 2, 6, 14, 12, 2, { tone: "hi", className: "wood" }, 0.6, 0.2));
});
I("res-material", [[-34, -22, 0], [34, 22, 22]], ({ box, S, P, halo }, out) => {
  halo({ x: -34, y: -22, w: 68, d: 44, r: 6 });
  for (const [y, z] of [[-20, 0], [-10, 0], [0, 0], [-15, 5], [-5, 5]]) out.push(box(-32, y, z, 40, 9.4, 5, { tone: "hi", className: "wood" }, 0.4, 0.3));
  for (const [y, z] of [[8, 2.4], [14, 2.4], [11, 7.6]]) out.push(lat(S, P, [[0, 2.6], [0, 2.8 - 0.2], [40, 2.6]], [-32, y, z], X, "steel", { hole: false }));
});
I("res-energy", [[-16, -16, 0], [16, 16, 60]], ({ S, P, halo, at, cyl }, out) => {
  halo({ x: -16, y: -16, w: 32, d: 32, r: 16 });
  out.push(lat(S, P, [[0, 0], [0, 13], [1, 14], [44, 14], [44, 0]], [0, 0, 0], Z, "navy"));
  out.push(lat(S, P, [[0, 0], [0, 14.1], [10, 14.1], [10, 0]], [0, 0, 34], Z, "leaf"));
  out.push(lat(S, P, [[0, 0], [0, 13], [1, 12], [1, 0]], [0, 0, 44], Z, "steel"));
  out.push(cyl(0, 0, 5, 45, 4, { tone: "hi", className: "steel" }));
  const c = at([10, 10, 22]);
  out.push(`<path d="M${c[0] + 3} ${c[1] - 16} l-10 16 h8 l-4 14 l13 -18 h-8 l5 -12z" fill="#FFD27A" stroke="#1C2B3A" stroke-width=".8"/>`);
});
I("res-time", [[-16, -16, 0], [16, 16, 60]], ({ S, P, halo }, out) => {
  halo({ x: -16, y: -16, w: 32, d: 32, r: 16 });
  out.push(lat(S, P, [[0, 0], [0, 15], [4, 15], [4, 0]], [0, 0, 0], Z, "wood"));
  // 아래 모래 + 유리
  out.push(lat(S, P, [[0, 0], [0, 11], [4, 10.6], [9, 7.6], [12, 3.6], [12.6, 0]], [0, 0, 4], Z, "warm"));
  out.push(lat(S, P, [[0, 0], [0, 12], [10, 10], [20, 3], [26, 1.6], [32, 3], [42, 10], [52, 12], [52, 0]], [0, 0, 4], Z, "glass", { fill: "auto" }));
  out.push(lat(S, P, [[0, 0], [0, 8], [6, 4], [10, 1.6], [12, 0]], [0, 0, 36], Z, "warm"));
  out.push(lat(S, P, [[0, 0], [0, 15], [4, 15], [4, 0]], [0, 0, 56], Z, "wood"));
});
I("res-money", [[-26, -20, 0], [26, 20, 36]], ({ cyl, box, halo, at }, out) => {
  halo({ x: -26, y: -20, w: 52, d: 40, r: 10 });
  // 지폐 묶음 (뒤)
  out.push(box(-24, -18, 0, 30, 16, 8, { tone: "hi", className: "bill" }, 0.6, 0.2));
  out.push(box(-12, -18.4, 0, 6, 16.8, 8.4, { tone: "hi", className: "paper" }, 0.2, 0));
  const stack = (x, y, n) => { for (let i = 0; i < n; i++) out.push(cyl(x, y, 8, i * 3, 2.8, { tone: "hi", className: "gold" }, 40)); };
  stack(-12, 8, 6); stack(6, -4, 10); stack(14, 12, 4);
});

// ===== 확인 퀴즈 =====
I("watch", [[-14, -34, 0], [14, 34, 12]], ({ box, halo, at }, out) => {
  halo({ x: -10, y: -34, w: 20, d: 68, r: 8 });
  out.push(box(-7, -34, 0, 14, 24, 2.4, { tone: "hi", className: "cold" }, 3, 0.4));
  for (const y of [-30, -26, -22]) out.push(box(-1, y, 2.4, 2, 2, 0.3, { tone: "hi", className: "navy" }, 1, 0));
  out.push(box(-12, -12, 0, 24, 24, 9, { tone: "hi", className: "navy" }, 6, 1.4));
  out.push(box(-10, -10, 9, 20, 20, 0.6, { tone: "hi", className: "board" }, 5, 0));
  const ln = [[-7, 1], [-3, 1], [-1.5, -4], [1, 6], [3, -1], [5, 1], [7, 1]].map(([x, y]) => [x, y, 9.8]);
  out.push(line(at, ln, "#F08A3C", 2));
  out.push(dot(at, [0, -6, 9.8], 1.6, "#7FD0A0"));
  out.push(box(12, -2, 3, 1.8, 4, 3.4, { tone: "hi", className: "steel" }, 0.6, 0.2));
  out.push(box(-7, 10, 0, 14, 24, 2.4, { tone: "hi", className: "cold" }, 3, 0.4));
  out.push(box(-5, 28, 2.4, 10, 3, 0.8, { tone: "hi", className: "steel" }, 0.6, 0.2));
}, { pad: 18 });
I("flycar", [[-44, -34, 0], [44, 34, 34]], ({ box, cyl, S, P, halo, tube, at }, out) => {
  halo({ x: -36, y: -18, w: 72, d: 36, r: 12 }, 0, 0.12);
  const rotor = (x, y) => { tube([[x * 0.55, y * 0.45, 18], [x, y, 22]], 1.4, "steel"); out.push(cyl(x, y, 2, 22, 4, { tone: "hi", className: "navy" }, 16)); out.push(`<g opacity=".55">${S(k.cylinder(x, y, 13, 26.2, 0.4, P, 40), { tone: "hi", className: "lens" })}</g>`); };
  rotor(-34, -26); rotor(34, -26);
  out.push(box(-34, -15, 8, 68, 30, 12, { tone: "hi", className: "hot" }, 8, 1.4));
  out.push(box(-16, -12, 20, 30, 24, 9, { tone: "hi", className: "glassd" }, 7, 1));
  for (const x of [-22, 22]) for (const y of [-16, 15]) out.push(S(G.lathe([[0, 0], [0, 6], [2.4, 6], [2.4, 0]], G.frameAlong([x, y, 6], Y), P, { steps: 28 }), { tone: "hi", className: "tire" }));
  rotor(-34, 26); rotor(34, 26);
}, { pad: 16 });
I("lifevest", [[-24, -8, 0], [24, 8, 56]], ({ S, P, halo, box, at }, out) => {
  halo({ x: -22, y: -6, w: 44, d: 12, r: 6 });
  const half = (s) => [[0, 0], [20 * s, 0], [21 * s, 30], [17 * s, 44], [9 * s, 54], [4 * s, 54], [6 * s, 40], [2 * s, 36], [0, 36]];
  out.push(pr(S, P, [-1.5, -6, 0], Y, [-1, 0, 0], Z, half(1).map(([u, v]) => [u, v]), 9, "hot"));
  out.push(pr(S, P, [1.5, -6, 0], Y, X, Z, half(1), 9, "hot"));
  for (const z of [10, 22]) out.push(box(-21, 3, z, 42, 0.5, 3.4, { tone: "hi", className: "navy" }, 0.2, 0));
  for (const z of [10, 22]) out.push(box(-3, 2.6, z - 1, 6, 1.4, 5.4, { tone: "hi", className: "steel" }, 0.6, 0.2));
  for (const x of [-18, 10]) out.push(box(x, 3.2, 30, 8, 0.4, 2, { tone: "hi", className: "steel" }, 0.2, 0));
});

// ===== 특성 사진 대체 =====
I("sign", [[-40, -8, 0], [40, 8, 70]], ({ box, cyl, halo, at }, out) => {
  halo({ x: -10, y: -6, w: 20, d: 12, r: 6 });
  out.push(cyl(-30, 0, 2.4, 0, 46, { tone: "hi", className: "steel" }));
  out.push(cyl(30, 0, 2.4, 0, 46, { tone: "hi", className: "steel" }));
  out.push(box(-40, -4, 44, 80, 8, 24, { tone: "hi", className: "navy" }, 1, 0.4));
  out.push(box(-38, 4, 46, 76, 0.4, 20, { tone: "hi", className: "board" }, 0.4, 0));
  // LED 글자 대신 화살표와 막대
  out.push(poly(at, [[-34, 4.6, 56], [-26, 4.6, 63], [-26, 4.6, 59], [-16, 4.6, 59], [-16, 4.6, 53], [-26, 4.6, 53], [-26, 4.6, 49]], "#FFB347"));
  for (const [x, w, c] of [[-10, 20, "#FFB347"], [14, 20, "#7FD0A0"]]) { out.push(poly(at, [[x, 4.6, 58], [x + w, 4.6, 58], [x + w, 4.6, 62], [x, 4.6, 62]], c)); out.push(poly(at, [[x, 4.6, 50], [x + w * 0.7, 4.6, 50], [x + w * 0.7, 4.6, 54], [x, 4.6, 54]], c)); }
}, { pad: 16 });
I("drone", [[-36, -36, 0], [36, 36, 20]], ({ box, cyl, S, P, halo, tube }, out) => {
  halo({ x: -20, y: -20, w: 40, d: 40, r: 20 }, 0, 0.12);
  const arms = [[-26, -26], [26, -26], [-26, 26], [26, 26]];
  const rotor = ([x, y]) => { out.push(cyl(x, y, 2.6, 8, 6, { tone: "hi", className: "navy" }, 16)); out.push(`<g opacity=".55">${S(k.cylinder(x, y, 12, 14.2, 0.4, P, 40), { tone: "hi", className: "lens" })}</g>`); };
  for (const a of arms.slice(0, 2)) { tube([[0, 0, 10], [a[0], a[1], 10]], 1.6, "steel"); rotor(a); }
  tube([[0, 0, 10], [-26, 26, 10]], 1.6, "steel"); rotor([-26, 26]);
  for (const x of [-6, 6]) tube([[x, -8, 4], [x * 1.4, -10, 0], [x * 1.4, 10, 0], [x, 8, 4]], 0.8, "navy");
  out.push(box(-10, -10, 4, 20, 20, 9, { tone: "hi", className: "body" }, 5, 1.2));
  out.push(S(G.sphereOf([6, 6, 2.6], 3.6, P), { tone: "hi", className: "navy" }));
  tube([[0, 0, 10], [26, 26, 10]], 1.6, "steel"); rotor([26, 26]);
}, { pad: 14 });
I("stadium", [[-42, -42, 0], [42, 42, 30]], ({ box, cyl, S, P, halo, at }, out) => {
  halo({ x: -42, y: -42, w: 84, d: 84, r: 42 });
  out.push(lat(S, P, [[0, 30], [0, 40], [12, 41], [12, 39], [3, 31], [3, 30]], [0, 0, 0], Z, "body", { hole: true, steps: 80 }));
  out.push(cyl(0, 0, 30, 0, 2, { tone: "hi", className: "grassd" }, 64));
  out.push(`<path d="${k.pathOf([at([-18, -10, 2.1]), at([18, -10, 2.1]), at([18, 10, 2.1]), at([-18, 10, 2.1])], true)}" stroke="#fff" stroke-width="1.2" fill="none"/>`);
  out.push(`<path d="${k.pathOf([at([0, -10, 2.1]), at([0, 10, 2.1])])}" stroke="#fff" stroke-width="1.2" fill="none"/>`);
  // 지붕 링 일부와 큰 화면
  out.push(box(-14, -40, 12, 28, 3, 14, { tone: "hi", className: "navy" }, 0.6, 0.3));
  out.push(box(-12, -37, 14, 24, 0.4, 10, { tone: "hi", className: "lens" }, 0.3, 0));
  for (const [x, y] of [[-34, -26], [26, -34]]) { out.push(cyl(x, y, 1, 12, 16, { tone: "hi", className: "steel" }, 10)); out.push(box(x - 3, y - 1, 28, 6, 2, 3, { tone: "hi", className: "warm" }, 0.3, 0.1)); }
}, { pad: 14 });

// ===== 생각 열기 · 넓히기 =====
I("eboard", [[-40, -14, 0], [40, 14, 60]], ({ box, cyl, halo, at }, out) => {
  halo({ x: -30, y: -12, w: 60, d: 24, r: 6 });
  out.push(box(-4, -4, 0, 8, 8, 24, { tone: "hi", className: "steel" }, 1, 0.3));
  out.push(box(-24, -12, 0, 48, 20, 3, { tone: "hi", className: "navy" }, 4, 0.5));
  out.push(box(-40, -2, 18, 80, 5, 42, { tone: "hi", className: "navy" }, 1.4, 0.5));
  out.push(box(-37, 3, 21, 74, 0.4, 36, { tone: "hi", className: "board" }, 0.6, 0));
  const t = (x, z, w, h, c) => out.push(box(x, 3.4, z, w, 0.3, h, { tone: "hi", className: c }, 0.3, 0));
  t(-33, 44, 30, 9, "hot"); t(-33, 34, 22, 6, "steel"); t(-33, 26, 26, 6, "steel"); t(4, 26, 28, 27, "lens");
  out.push(line(at, [[7, 3.8, 30], [13, 3.8, 38], [19, 3.8, 34], [27, 3.8, 48]], "#FFFFFF", 1.6));
}, { pad: 16 });
I("tablet", [[-26, -20, 0], [26, 20, 20]], ({ box, halo, S, P, at }, out) => {
  halo({ x: -26, y: -20, w: 52, d: 40, r: 6 });
  // 받침대 위에 기울여 세운 태블릿
  const t = 0.95, U = [0, -Math.cos(t), Math.sin(t)], V = [0, Math.sin(t), Math.cos(t)];
  out.push(S(G.prismOf(G.frameOf([-24, 12, 0], X, U, V), [[0, 0], [30, 0], [30, 2.4], [0, 2.4]], 0, 48, P), { tone: "hi", className: "navy" }));
  out.push(S(G.prismOf(G.frameOf([-21.5, 12 + V[1] * 2.45, V[2] * 2.45], X, U, V), [[2.5, 0], [27.5, 0], [27.5, 0.3], [2.5, 0.3]], 0, 43, P), { tone: "hi", className: "glass" }));
  const on = (x, u, w, h, c) => S(G.prismOf(G.frameOf([x, 12 + V[1] * 2.8, V[2] * 2.8], X, U, V), [[u, 0], [u + h, 0], [u + h, 0.25], [u, 0.25]], 0, w, P), { tone: "hi", className: c });
  out.push(on(-18, 19, 16, 6, "hot")); out.push(on(-18, 11, 36, 5, "lens")); out.push(on(0, 19, 18, 6, "leaf")); out.push(on(-18, 4, 26, 4, "steel"));
}, { pad: 16 });
I("vr", [[-26, -20, 0], [26, 20, 24]], ({ box, S, P, halo, tube }, out) => {
  halo({ x: -24, y: -16, w: 48, d: 32, r: 12 });
  tube([[-20, -14, 12], [-22, -2, 14], [-20, 6, 13]], 1.8, "navy");
  out.push(box(-24, -2, 4, 48, 20, 20, { tone: "hi", className: "body" }, 7, 1.6));
  out.push(box(-22, 17.6, 6, 44, 1, 16, { tone: "hi", className: "navy" }, 5, 0.4));
  for (const x of [-12, 12]) out.push(S(G.lathe([[0, 0], [0, 3], [0.6, 3], [0.6, 0]], G.frameAlong([x, 18.6, 14], Y), P, { steps: 24 }), { tone: "hi", className: "lens" }));
  tube([[20, 6, 13], [22, -2, 14], [20, -14, 12]], 1.8, "navy");
});
I("chalkboard", [[-40, -14, 0], [40, 14, 56]], ({ box, halo, at }, out) => {
  halo({ x: -30, y: -12, w: 60, d: 24, r: 6 });
  for (const x of [-30, 26]) { out.push(box(x, -10, 0, 4, 4, 40, { tone: "hi", className: "wood" }, 0.4, 0.2)); }
  out.push(box(-40, -4, 16, 80, 4, 40, { tone: "hi", className: "wood" }, 0.8, 0.3));
  out.push(box(-37, 0, 19, 74, 0.4, 34, { tone: "hi", className: "chalk" }, 0.2, 0));
  out.push(box(-38, 0, 15, 76, 5, 2, { tone: "hi", className: "wood" }, 0.4, 0.2));
  out.push(line(at, [[-32, 0.6, 46], [-14, 0.6, 46]], "#F5F3EE", 1.6));
  out.push(line(at, [[-32, 0.6, 40], [-6, 0.6, 40]], "#F5F3EE", 1.4));
  out.push(line(at, [[-32, 0.6, 34], [-18, 0.6, 34]], "#F5F3EE", 1.4));
  out.push(line(at, [[6, 0.6, 26], [12, 0.6, 44], [18, 0.6, 26], [8, 0.6, 33], [16, 0.6, 33]], "#FFD98A", 1.4));
  out.push(box(-20, 1.5, 17, 6, 1.6, 1.6, { tone: "hi", className: "paper" }, 0.6, 0.2));
  for (const x of [-30, 26]) { out.push(box(x, 6, 0, 4, 4, 40, { tone: "hi", className: "wood" }, 0.4, 0.2)); }
}, { pad: 16 });
I("crt", [[-24, -24, 0], [24, 24, 44]], ({ box, S, P, halo }, out) => {
  halo({ x: -24, y: -24, w: 48, d: 48, r: 8 });
  out.push(box(-12, -12, 0, 24, 24, 4, { tone: "hi", className: "beige" }, 3, 0.5));
  out.push(box(-14, -20, 8, 28, 24, 26, { tone: "hi", className: "beige" }, 6, 1));
  out.push(box(-22, 2, 4, 44, 20, 38, { tone: "hi", className: "beige" }, 2.4, 0.8));
  out.push(box(-18, 22, 9, 36, 0.6, 28, { tone: "hi", className: "glassd" }, 3, 0.2));
  out.push(box(12, 22.4, 5.4, 4, 0.4, 2, { tone: "hi", className: "leaf" }, 0.3, 0));
});

// ===== 기술의 분야 6 =====
I("f-factory", [[-36, -24, 0], [36, 24, 60]], ({ box, cyl, halo, at }, out) => {
  halo({ x: -36, y: -24, w: 72, d: 48, r: 3 });
  out.push(cyl(-26, -14, 4, 0, 58, { tone: "hi", className: "brick" }, 24));
  out.push(box(-34, -22, 0, 68, 44, 22, { tone: "hi", className: "body" }, 1, 0.4));
  for (let i = 0; i < 3; i++) { const x = -34 + i * 22.6; out.push(box(x, -22, 22, 22.6, 44, 2, { tone: "hi", className: "navy" }, 0.4, 0.2)); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) out.push(box(-28 + i * 22.6, 22, 6 + j * 8, 10, 0.4, 5, { tone: "hi", className: "glass" }, 0.3, 0));
  out.push(box(34, -10, 0, 0.4, 14, 14, { tone: "hi", className: "hot" }, 0.3, 0));
});
I("f-bridge", [[-50, -12, 0], [50, 12, 40]], ({ box, halo, tube }, out) => {
  out.push(box(-50, -12, -2, 100, 24, 2, { tone: "lo", className: "water" }, 4, 0));
  for (const x of [-22, 22]) out.push(box(x - 3, -6, 0, 6, 4, 40, { tone: "hi", className: "steel" }, 0.6, 0.2));
  for (const s of [-1, 1]) for (const x0 of [-22, 22]) for (const d of [8, 16, 24]) tube([[x0, -4, 38 - d * 0.2], [x0 + s * d * 1.1, -4, 14]], 0.4, "cable");
  out.push(box(-50, -8, 12, 100, 16, 3, { tone: "hi", className: "body" }, 0.4, 0.3));
  for (const x of [-22, 22]) out.push(box(x - 3, 2, 0, 6, 4, 40, { tone: "hi", className: "steel" }, 0.6, 0.2));
  for (const s of [-1, 1]) for (const x0 of [-22, 22]) for (const d of [8, 16, 24]) tube([[x0, 4, 38 - d * 0.2], [x0 + s * d * 1.1, 4, 15]], 0.4, "cable");
}, { pad: 14 });
I("f-wind", [[-26, -10, 0], [26, 10, 80]], ({ S, P, halo, cyl, at }, out) => {
  halo({ x: -8, y: -8, w: 16, d: 16, r: 8 });
  out.push(lat(S, P, [[0, 0], [0, 4], [54, 2], [54, 0]], [0, 0, 0], Z, "body"));
  out.push(lat(S, P, [[0, 0], [0, 3.6], [12, 3.4], [14, 0]], [0, -6, 56], Y, "body"));
  const hub = [0, 8, 56];
  for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + 0.3; const tip = [Math.cos(a) * 26, 9, 56 + Math.sin(a) * 26]; const side = [Math.cos(a + 1.57) * 3, 0, Math.sin(a + 1.57) * 3];
    out.push(poly(at, [[hub[0] + side[0], 9, hub[2] + side[2]], [tip[0] + side[0] * 0.3, 9, tip[2] + side[2] * 0.3], [tip[0], 9, tip[2]], [hub[0] - side[0] * 0.6, 9, hub[2] - side[2] * 0.6]], "#F4F6F8", 'stroke="#1C2B3A" stroke-width=".7"')); }
  out.push(S(G.sphereOf([0, 9.5, 56], 3, P), { tone: "hi", className: "hot" }));
}, { pad: 16 });
I("f-robotarm", [[-26, -26, 0], [26, 26, 64]], ({ S, P, halo, cyl, tube, box }, out) => {
  halo({ x: -20, y: -20, w: 40, d: 40, r: 20 });
  out.push(cyl(0, 0, 16, 0, 5, { tone: "hi", className: "navy" }, 40));
  out.push(cyl(0, 0, 10, 5, 8, { tone: "hi", className: "hot" }, 32));
  tube([[0, 0, 13], [-4, 4, 40]], 4.2, "hotT");
  out.push(S(G.sphereOf([-4, 4, 40], 5.4, P), { tone: "hi", className: "navy" }));
  tube([[-4, 4, 40], [14, 14, 50]], 3.4, "hotT");
  out.push(S(G.sphereOf([14, 14, 50], 4, P), { tone: "hi", className: "navy" }));
  tube([[14, 14, 50], [18, 18, 40]], 2, "steelT");
  tube([[16, 18, 40], [15, 19, 34]], 1, "steelT"); tube([[20, 18, 40], [21, 19, 34]], 1, "steelT");
});
I("f-tower", [[-20, -20, 0], [20, 20, 76]], ({ S, P, halo, tube, cyl, box }, out) => {
  halo({ x: -16, y: -16, w: 32, d: 32, r: 3 });
  const legs = [[-14, -14], [14, -14], [-14, 14], [14, 14]];
  for (const [x, y] of legs.slice(0, 3)) tube([[x, y, 0], [x * 0.2, y * 0.2, 64]], 1.1, "steelT");
  for (let z = 10; z < 60; z += 12) { const s = 1 - z / 64 * 0.8; tube([[-14 * s, 14 * s, z], [14 * s, 14 * s, z], [14 * s, -14 * s, z]], 0.6, "steelT"); }
  tube([[14, 14, 0], [2.8, 2.8, 64]], 1.1, "steelT");
  out.push(box(-4, 4, 40, 6, 2, 12, { tone: "hi", className: "body" }, 0.6, 0.3));
  out.push(box(4, -4, 46, 2, 6, 10, { tone: "hi", className: "body" }, 0.6, 0.3));
  out.push(cyl(0, 0, 0.8, 64, 10, { tone: "hi", className: "steel" }, 10));
  out.push(S(G.sphereOf([0, 0, 75], 2.4, P), { tone: "hi", className: "hot" }));
}, { pad: 18 });
I("f-sprout", [[-18, -18, 0], [18, 18, 52]], ({ S, P, halo, tube, at }, out) => {
  halo({ x: -16, y: -16, w: 32, d: 32, r: 16 });
  out.push(lat(S, P, [[0, 0], [0, 10], [22, 14], [24, 15.4], [26, 15.4], [26, 0]], [0, 0, 0], Z, "brick"));
  out.push(lat(S, P, [[0, 0], [0, 14], [0.4, 14], [0.4, 0]], [0, 0, 23.6], Z, "soil"));
  tube([[0, 0, 24], [0, 1, 34], [1, 0, 42]], 1, "leafT");
  const leaf = (dir) => poly(at, [[1, 0, 38], [dir * 6 + 1, -dir * 6, 41], [dir * 13 + 1, -dir * 11, 40], [dir * 7 + 1, -dir * 5, 37]], "#9CC48A", 'stroke="#1C2B3A" stroke-width=".6"');
  out.push(leaf(-1)); out.push(leaf(1));
});
