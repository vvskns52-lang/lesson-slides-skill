import { k, G, T, icon, add } from "./common.mjs";
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
const CSS = `.tire>.iso-top,.tire>.iso-fill,.tire>.iso-shade{fill:#2B3138}
.body>.iso-top{fill:#F4F6F8}.body>.iso-fill{fill:#E3E8EE}.body>.iso-shade{fill:#C9D1DA}
.glassd>.iso-top,.glassd>.iso-fill{fill:#4E6A88}.glassd>.iso-shade{fill:#3B5470}
.stone>.iso-top,.stone>.iso-fill{fill:#C9C3B6}.stone>.iso-shade{fill:#ADA697}
.stone2>.iso-top,.stone2>.iso-fill{fill:#DCD6CA}.stone2>.iso-shade{fill:#BDB6A8}
.honey>.iso-top{fill:#F6C760}.honey>.iso-fill{fill:#EDB342}.honey>.iso-shade{fill:#D49A2A}
.brick>.iso-top{fill:#E9DDCB}.brick>.iso-fill{fill:#D9C7AE}.brick>.iso-shade{fill:#C3AE92}
.red>.iso-top,.red>.iso-fill{fill:#D8452F}.red>.iso-shade{fill:#B5361F}`;
const tire = (S, P, c, axis, R, wdt) => S(G.lathe([[0, 0], [0, R - 1], [0.4, R], [wdt - 0.4, R], [wdt, R - 1], [wdt, 0]], G.frameAlong(c, axis), P, { steps: 40 }), { tone: "hi", className: "tire" });
// 1 자전거
icon("bicycle", [[-44, -6, 0], [44, 6, 52]], ({ S, P, at, halo, tube, box }, out) => {
  halo({ x: -44, y: -6, w: 88, d: 12, r: 6 });
  const R = 17;
  for (const x of [-26, 26]) {
    out.push(S(G.lathe([[0, R - 2.4], [0, R], [2.2, R], [2.2, R - 2.4]], G.frameAlong([x, -1.1, R], Y), P, { steps: 48, hole: true }), { tone: "hi", className: "tire" }));
    out.push(`<path d="${G.spokesOf(G.frameAlong([x, 0, R], Y), 0, 1.2, R - 2.4, 12, P)}" stroke="#8A939D" stroke-width=".7" fill="none"/>`);
    out.push(S(G.lathe([[0, 0], [0, 2], [1, 2], [1, 0]], G.frameAlong([x, -0.5, R], Y), P, { steps: 16 }), { tone: "hi", className: "steel" }));
  }
  const C = (p) => p; const fr = "hot";
  tube([[-26, 0, R], [-2, 0, R - 2], [-8, 0, 40], [-26, 0, R]], 1.3, fr);
  tube([[-2, 0, R - 2], [18, 0, 42], [-8, 0, 40]], 1.3, fr);
  tube([[18, 0, 42], [26, 0, R]], 1.3, fr);
  tube([[18, 0, 42], [16, 0, 50], [10, 0, 51]], 1.1, "");
  tube([[-8, 0, 40], [-9, 0, 45]], 1, "");
  out.push(box(-15, -2.5, 45, 12, 5, 2.4, { tone: "hi", className: "navy" }, 2, 0.4));
  out.push(S(G.lathe([[0, 0], [0, 3.4], [1, 3.4], [1, 0]], G.frameAlong([-2, -0.5, R - 2], Y), P, { steps: 20 }), { tone: "hi", className: "navy" }));
});
// 2 김치냉장고
icon("fridge", [[-26, -18, 0], [26, 18, 70]], ({ box, halo, L, at }, out) => {
  halo({ x: -26, y: -18, w: 52, d: 36, r: 3 });
  out.push(box(-24, -16, 0, 48, 32, 3, { tone: "mid", className: "navy" }, 1, 0.2));
  out.push(box(-24, -16, 3, 48, 32, 64, { tone: "hi", className: "body" }, 2.5, 0.8));
  for (const z of [26, 46]) out.push(box(-23.5, 15.6, z - 0.4, 47, 0.8, 0.8, { tone: "mid", className: "navy" }, 0.2, 0));
  for (const [z0, z1] of [[8, 24], [29, 44], [49, 64]]) out.push(box(-6, 16, (z0 + z1) / 2 - 0.8, 12, 1.6, 1.6, { tone: "hi", className: "steel" }, 0.6, 0.2));
  out.push(box(12, 16, 56, 8, 0.4, 5, { tone: "hi", className: "glassd" }, 0.4, 0));
  const p = at([16, 16.6, 58.5]); out.push(`<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#7FD0A0"/>`);
});
// 3 조약돌
icon("pebbles", [[-36, -26, 0], [36, 26, 14]], ({ S, P, halo, box }, out) => {
  halo({ x: -36, y: -26, w: 72, d: 52, r: 20 });
  const st = [[-14, -10, 13, 7, "stone"], [12, -12, 10, 6, "stone2"], [-20, 12, 9, 5, "stone2"], [16, 10, 12, 6.5, "stone"], [0, 2, 8, 4.5, "stone"]];
  for (const [x, y, r, h, c] of st) out.push(S(G.lathe([[0, 0], [0, r * 0.8], [h * 0.3, r], [h * 0.75, r * 0.8], [h, 0]], G.frameAlong([x, y, 0], Z), P, { steps: 36 }), { tone: "hi", className: c }));
});
// 4 벌집
icon("beehive", [[-30, -30, 0], [30, 30, 30]], ({ S, P, halo, at }, out) => {
  halo({ x: -30, y: -30, w: 60, d: 60, r: 28 });
  const hex = (r) => Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3)]);
  const cells = []; const r = 7.6;
  for (let q = -2; q <= 2; q++) for (let s = -2; s <= 2; s++) { const x = r * 1.5 * q, y = r * Math.sqrt(3) * (s + q / 2); if (Math.hypot(x, y) < 22) cells.push([x, y]); }
  cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
  for (const [x, y] of cells) {
    const hgt = 22 - Math.hypot(x, y) * 0.35;
    out.push(S(G.prismOf(G.frameOf([x, y, 0], Z, X, Y), hex(r * 0.98), 0, hgt, P), { tone: "hi", className: "honey" }));
    const ring = hex(r * 0.7).map(([u, v]) => at([x + u, y + v, hgt + 0.05]));
    out.push(`<path d="${k.pathOf(ring, true)}" fill="#C98A1F" opacity=".55"/>`);
  }
});
// 5 아파트
icon("apartment", [[-34, -22, 0], [34, 22, 80]], ({ box, halo, at }, out) => {
  halo({ x: -34, y: -22, w: 68, d: 44, r: 3 });
  for (const [x, w, h] of [[-32, 30, 78], [2, 30, 60]]) {
    out.push(box(x, -18, 0, w, 36, h, { tone: "hi", className: "brick" }, 1, 0.4));
    for (let z = 8; z < h - 6; z += 9) for (let i = 0; i < 3; i++) out.push(box(x + 3 + i * 9, 18, z, 6, 0.4, 5, { tone: "hi", className: "glass" }, 0.3, 0));
    for (let z = 8; z < h - 6; z += 9) for (let i = 0; i < 3; i++) out.push(box(x + w, -14 + i * 11, z, 0.4, 7, 5, { tone: "hi", className: "glass" }, 0.3, 0));
    out.push(box(x - 0.5, -18.5, h, w + 1, 37, 1.6, { tone: "hi", className: "navy" }, 1, 0.3));
  }
});
// 6 전기차
icon("ecar", [[-42, -20, 0], [42, 20, 34]], ({ box, S, P, halo, cyl, at }, out) => {
  halo({ x: -40, y: -18, w: 80, d: 36, r: 10 });
  out.push(tire(S, P, [-24, -18, 9], Y, 9, 6)); out.push(tire(S, P, [24, -18, 9], Y, 9, 6));
  out.push(box(-39, -17, 6, 78, 34, 14, { tone: "hi", className: "body" }, 7, 1.2));
  out.push(box(-23, -15, 20, 40, 30, 11, { tone: "hi", className: "glassd" }, 6, 1));
  out.push(box(-21, -14, 30.5, 36, 28, 1.4, { tone: "hi", className: "body" }, 5, 0.4));
  // 충전구 + 번개
  out.push(box(-34, 17, 13, 6, 0.4, 5, { tone: "hi", className: "leaf" }, 0.6, 0));
  out.push(tire(S, P, [-24, 13, 9], Y, 9, 6)); out.push(tire(S, P, [24, 13, 9], Y, 9, 6));
  const p = at([10, 17, 14]); out.push(`<path d="M${p[0]} ${p[1] - 9} l-5 9 h5 l-3 8 l8 -11 h-5 l3 -6z" fill="#3BB273"/>`);
});
// 7 주사기
icon("syringe", [[-40, -8, 0], [40, 8, 16]], ({ S, P, halo, box }, out) => {
  halo({ x: -38, y: -6, w: 76, d: 12, r: 6 });
  const F = G.frameAlong([-36, 0, 8], X);
  out.push(S(G.lathe([[0, 0], [0, 3], [6, 3], [6, 1]], F, P, { steps: 24 }), { tone: "hi", className: "navy" }));
  out.push(S(G.lathe([[0, 0], [0, 1.2], [14, 1.2], [14, 0]], G.frameAlong([-30, 0, 8], X), P, { steps: 16 }), { tone: "hi", className: "steel" }));
  out.push(S(G.lathe([[0, 0], [0, 5], [1.4, 6], [2.4, 6], [2.4, 5], [36, 5], [38, 2], [40, 1.2], [40, 0]], G.frameAlong([-16, 0, 8], X), P, { steps: 40 }), { tone: "hi", className: "glass" }));
  out.push(S(G.lathe([[0, 0], [0, 4.6], [16, 4.6], [16, 0]], G.frameAlong([4, 0, 8], X), P, { steps: 32 }), { tone: "hi", className: "water" }));
  out.push(S(G.lathe([[0, 0], [0, 0.4], [14, 0.4], [16, 0]], G.frameAlong([24, 0, 8], X), P, { steps: 10 }), { tone: "hi", className: "steel" }));
});
// 8 로봇 청소기
icon("robovac", [[-30, -30, 0], [30, 30, 12]], ({ S, P, halo, cyl, box, at }, out) => {
  halo({ x: -30, y: -30, w: 60, d: 60, r: 30 });
  out.push(S(G.lathe([[0, 0], [0, 27], [1, 28], [7, 28], [8, 27], [8, 0]], G.frameAlong([0, 0, 0], Z), P, { steps: 60 }), { tone: "hi", className: "body" }));
  out.push(cyl(0, 0, 22, 8, 0.6, { tone: "hi", className: "navy" }, 48));
  out.push(cyl(6, 6, 6, 8.6, 3, { tone: "hi", className: "steel" }, 32));
  out.push(cyl(6, 6, 3.6, 11.6, 0.6, { tone: "hi", className: "lens" }, 24));
  out.push(box(-14, 22, 3, 24, 4.6, 3, { tone: "hi", className: "navy" }, 2, 0.3));
  const p = at([-12, -6, 8.6]); out.push(`<circle cx="${p[0]}" cy="${p[1]}" r="1.8" fill="#7FD0A0"/>`);
});
// 9 스마트폰(번역 앱)
icon("phone", [[-20, -36, 0], [20, 36, 6]], ({ box, halo, at, L }, out) => {
  halo({ x: -20, y: -36, w: 40, d: 72, r: 6 });
  out.push(box(-19, -35, 0, 38, 70, 4, { tone: "hi", className: "navy" }, 6, 1));
  out.push(box(-16, -30, 4, 32, 60, 0.4, { tone: "hi", className: "glass" }, 3, 0));
  // 말풍선 두 개 (번역)
  out.push(box(-12, -26, 4.4, 20, 12, 0.4, { tone: "hi", className: "warm" }, 3, 0));
  out.push(box(-4, -8, 4.4, 20, 12, 0.4, { tone: "hi", className: "lens" }, 3, 0));
  for (const [x, y, w] of [[-9, -22, 14], [-9, -18, 9], [-1, -4, 14], [-1, 0, 10]]) out.push(L(k.pathOf([at([x, y, 4.9]), at([x + w, y, 4.9])]), { tone: "mid" }));
  out.push(box(-6, 22, 4.4, 12, 4, 0.4, { tone: "hi", className: "hot" }, 2, 0));
});
// 10 3D 프린터
icon("printer", [[-30, -30, 0], [30, 30, 64]], ({ box, halo, S, P, cyl, at }, out) => {
  halo({ x: -30, y: -30, w: 60, d: 60, r: 3 });
  out.push(box(-28, -28, 0, 56, 56, 6, { tone: "hi", className: "navy" }, 2, 0.4));
  for (const [x, y] of [[-27, -27], [23, -27], [-27, 23], [23, 23]]) if (!(x > 0 && y > 0) && !(x < 0 && y > 0)) out.push(box(x, y, 6, 4, 4, 54, { tone: "hi", className: "steel" }, 0.4, 0));
  out.push(box(-28, -28, 58, 56, 56, 4, { tone: "hi", className: "navy" }, 2, 0.4));
  out.push(box(-18, -18, 6, 36, 36, 2, { tone: "hi", className: "steel" }, 1, 0.2));
  // 만들어지는 물체(주황 꽃병)
  out.push(S(G.lathe([[0, 0], [0, 8], [6, 9], [12, 6], [16, 7], [16, 0]], G.frameAlong([0, 0, 8], Z), P, { steps: 40 }), { tone: "hi", className: "hot" }));
  // 가로대 + 노즐
  out.push(box(-26, 2, 34, 52, 4, 3, { tone: "hi", className: "steel" }, 0.6, 0.2));
  out.push(box(-4, -1, 28, 8, 10, 9, { tone: "hi", className: "navy" }, 1, 0.3));
  out.push(S(G.lathe([[0, 0], [0, 1.6], [3, 0.4], [3, 0]], G.frameAlong([0, 4, 28], [0, 0, -1]), P, { steps: 16 }), { tone: "hi", className: "steel" }));
  for (const [x, y] of [[-27, 23], [23, 23]]) out.push(box(x, y, 6, 4, 4, 54, { tone: "hi", className: "steel" }, 0.4, 0));
});
