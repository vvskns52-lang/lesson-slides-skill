import { k, G, T, tools, saveFigure, add } from "./common.mjs";
const W = 900, H = 640;
const GROUND = { x: -110, y: -66, w: 220, d: 132, r: 10 };
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [-50, -30, 60]], W, H, { pad: 28, azimuth: 45 });
const out = [];
const { box, cyl, halo, at, S, L } = tools(P, out);
halo(GROUND, -10);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 10, 1));
// 잔디 + 도로(x 방향)
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "grass", crease: "none" }));
out.push(box(-104, -40, 0.5, 208, 80, 0.6, { tone: "hi", className: "road" }, 0.5, 0));
for (let x = -100; x < 100; x += 30) out.push(box(x, -1.5, 1.1, 16, 3, 0.1, { tone: "hi", className: "lane" }, 0.3, 0));
for (const y of [-38, 36]) out.push(box(-104, y, 1.1, 208, 2, 0.1, { tone: "hi", className: "lane" }, 0.2, 0));
// 신호등 (뒤쪽)
out.push(box(70, -58, 0.5, 4, 4, 64, { tone: "hi", className: "steel" }, 0.6, 0));
out.push(box(70, -58, 60, 4, 22, 3, { tone: "hi", className: "steel" }, 0.6, 0));
out.push(box(68, -46, 52, 8, 22, 10, { tone: "hi", className: "navy" }, 1.2, 0.3));
[["#D8452F", -42], ["#F2C14E", -35], ["#3BB273", -28]].forEach(([c, y], i) => { const p = at([76.2, y + 2, 57]); out.push(`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3.2" ry="3.6" fill="${i == 2 ? c : "#55606B"}"/>`); });
// 나무
function tree(x, y) { out.push(cyl(x, y, 2.4, 0.5, 18, { tone: "hi", className: "trunk" }, 16)); out.push(S(G.sphereOf([x, y, 30], 13, P), { tone: "hi", className: "leaf" })); }
tree(-90, -54); tree(-20, -56); tree(-92, 52);
// 자동차 (x 방향으로 달림)
const CX = -30, CY = 0;
const L0 = 78, W0 = 34;
// 바퀴 뒤쪽 두 개 먼저
function wheel(x, y) {
  const F = G.frameAlong([x, y, 9], [0, 1, 0]);
  out.push(S(G.lathe([[0, 0], [0, 8.5], [0.6, 9], [5.4, 9], [6, 8.5], [6, 0]], F, P, { steps: 40 }), { tone: "hi", className: "tire" }));
  const F2 = G.frameAlong([x, y + (y > 0 ? 6.05 : -0.05), 9], [0, 1, 0]);
  out.push(S(G.lathe([[0, 0], [0, 5.2], [0.4, 5.2], [0.4, 0]], F2, P, { steps: 32 }), { tone: "hi", className: "steel" }));
}
wheel(CX - 24, CY - W0 / 2 - 2); wheel(CX + 24, CY - W0 / 2 - 2);
// 차체 아래·위
out.push(box(CX - L0 / 2, CY - W0 / 2, 6, L0, W0, 14, { tone: "hi", className: "body" }, 7, 1.2));
out.push(box(CX - L0 / 2 + 16, CY - W0 / 2 + 2, 20, 40, W0 - 4, 11, { tone: "hi", className: "glassd" }, 6, 1));
out.push(box(CX - L0 / 2 + 18, CY - W0 / 2 + 3, 30.5, 36, W0 - 6, 1.4, { tone: "hi", className: "body" }, 5, 0.4));
// 앞뒤 등
out.push(box(CX + L0 / 2 - 1.2, CY - W0 / 2 + 3, 13, 1.4, 6, 2.4, { tone: "hi", className: "warm" }, 0.4, 0));
out.push(box(CX + L0 / 2 - 1.2, CY + W0 / 2 - 9, 13, 1.4, 6, 2.4, { tone: "hi", className: "warm" }, 0.4, 0));
// 문 선
for (const x of [CX - 4, CX + 16]) out.push(L(k.pathOf([at([x, CY + W0 / 2 + 0.05, 8]), at([x, CY + W0 / 2 + 0.05, 20])]), { tone: "mid" }));
// 지붕 라이다 센서
out.push(cyl(CX - 2, CY, 4.6, 32, 3, { tone: "hi", className: "navy" }, 32));
out.push(cyl(CX - 2, CY, 3.6, 35, 4, { tone: "hi", className: "lens" }, 32));
// 앞 카메라·레이더
out.push(box(CX + L0 / 2 - 2, CY - 3, 9, 2.4, 6, 3, { tone: "hi", className: "navy" }, 0.6, 0.2));
// 바퀴 앞쪽
wheel(CX - 24, CY + W0 / 2 - 4); wheel(CX + 24, CY + W0 / 2 - 4);
// 전파 고리(센서가 주변을 살핌)
const c = at([CX - 2, CY, 40]);
for (const r of [16, 26, 36]) out.push(`<path d="M${c[0] - r} ${c[1] - r * 0.25} Q${c[0]} ${c[1] - r * 0.95} ${c[0] + r} ${c[1] - r * 0.25}" stroke="#2E6FA7" stroke-width="2" fill="none" opacity=".8"/>`);
// 앞쪽 감지 범위
const f0 = at([CX + L0 / 2, CY, 10]), f1 = at([CX + L0 / 2 + 56, CY - 22, 1]), f2 = at([CX + L0 / 2 + 56, CY + 22, 1]);
out.push(`<path d="M${f0[0]} ${f0[1]} L${f1[0]} ${f1[1]} L${f2[0]} ${f2[1]}Z" fill="#7FB2E0" opacity=".22"/>`);
// 충전 표시(전기차)
const spots = { body: at([CX - 30, CY + W0 / 2, 18]), sensor: at([CX - 2, CY, 52]), wheel: at([CX + 26, CY + W0 / 2 + 4, 4]), road: at([CX + L0 / 2 + 46, CY, 2]) };
saveFigure("car", { W, H, label: "센서를 달고 도로를 달리는 자율 주행 자동차", body: out, spots,
  extraCss: `.road>.iso-top,.road>.iso-fill{fill:#5B6470}.road>.iso-shade{fill:#4A525C}
.lane>.iso-top,.lane>.iso-fill,.lane>.iso-shade{fill:#F5F3EE}
.body>.iso-top{fill:#F4F6F8}.body>.iso-fill{fill:#E3E8EE}.body>.iso-shade{fill:#C9D1DA}
.glassd>.iso-top,.glassd>.iso-fill{fill:#4E6A88}.glassd>.iso-shade{fill:#3B5470}
.tire>.iso-top,.tire>.iso-fill,.tire>.iso-shade{fill:#2B3138}
.lens>.iso-top{fill:#9CC6E6}.lens>.iso-fill{fill:#7FB2E0}.lens>.iso-shade{fill:#5E95C8}
.trunk>.iso-top,.trunk>.iso-fill{fill:#A07A55}.trunk>.iso-shade{fill:#86643F}` });
