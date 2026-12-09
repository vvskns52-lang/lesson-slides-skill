import { k, G, T, tools, saveFigure, add } from "./common.mjs";
const W = 900, H = 640;
const GROUND = { x: -90, y: -60, w: 180, d: 140, r: 10 };
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [-80, -50, 95], [80, 70, 95]], W, H, { pad: 28, azimuth: 45 });
const out = [];
const { box, cyl, halo, at, S, L } = tools(P, out);
halo(GROUND, -10);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 10, 1));
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "sand", crease: "none" }));
// 교실 바닥 줄
for (let i = 1; i < 6; i++) out.push(L(k.pathOf([at([GROUND.x + 8, GROUND.y + i * 25, 0.6]), at([GROUND.x + GROUND.w - 8, GROUND.y + i * 25, 0.6])]), { tone: "faint" }));
const spots = {};
function desk(x0, h, name) {
  const TW = 80, TD = 48, y0 = -24;
  // 받침 발 (y 방향)
  for (const x of [x0 + 6, x0 + TW - 14]) {
    out.push(box(x, y0 - 2, 0.5, 8, TD + 4, 3, { tone: "hi", className: "navy" }, 1.5, 0.4));
    for (const y of [y0, y0 + TD - 4]) out.push(cyl(x + 4, y + 2, 1.6, 0, 0.8, { tone: "mid" }, 16));
  }
  // 다리: 굵은 관(바깥) + 가는 관(안) — 높이 조절 구조
  const legs = [];
  for (const x of [x0 + 6, x0 + TW - 14]) {
    const cx = x + 4, cy = y0 + TD / 2;
    out.push(box(cx - 4, cy - 4, 3.5, 8, 8, 40, { tone: "hi", className: "steel" }, 1, 0.3));
    out.push(box(cx - 4.4, cy - 4.4, 41, 8.8, 8.8, 2.4, { tone: "hi", className: "navy" }, 1.2, 0.3));
    out.push(box(cx - 2.8, cy - 2.8, 43.4, 5.6, 5.6, h - 3 - 43.4 - 3, { tone: "hi", className: "steel" }, 0.8, 0.2));
    // 눈금 구멍
    for (let z = 48; z < h - 8; z += 5) out.push(D_(cx + 2.85, cy, z));
    // 위 받침대
    out.push(box(cx - 4, y0 + 3, h - 6, 8, TD - 6, 3, { tone: "hi", className: "navy" }, 1, 0.3));
    legs.push([cx, cy]);
  }
  // 가로대
  out.push(box(x0 + 10, y0 + TD / 2 - 2, 20, TW - 20, 4, 4, { tone: "hi", className: "steel" }, 1, 0.2));
  // 상판(나무)
  out.push(box(x0, y0, h - 3, TW, TD, 3, { tone: "hi", className: "wood" }, 2, 0.6));
  out.push(box(x0 + 0.6, y0 + 0.6, h - 0.05, TW - 1.2, TD - 1.2, 0.05, { tone: "lo", className: "woodtop" }, 1.6, 0));
  // 공책·연필
  out.push(box(x0 + 14, y0 + 10, h, 22, 16, 1.2, { tone: "hi" }, 0.6, 0.2));
  out.push(box(x0 + 15, y0 + 11, h + 1.2, 10, 14, 0.2, { tone: "lo", className: "glass" }, 0.4, 0));
  out.push(S(G.lathe([[0, 0], [0, 0.7], [14, 0.7], [16, 0]], G.frameAlong([x0 + 42, y0 + 18, h + 0.8], [1, 0.3, 0]), P, { steps: 12 }), { tone: "hi", className: "hot" }));
  // 손잡이(크랭크): 오른쪽 아래 기어 상자 + 돌리는 손잡이
  const gx = x0 + TW - 10, gy = y0 + TD + 1;
  out.push(box(gx - 6, y0 + TD - 8, h - 9, 10, 9, 6, { tone: "hi", className: "navy" }, 1, 0.3));
  out.push(S(G.lathe([[0, 0], [0, 1], [8, 1], [8, 0]], G.frameAlong([gx - 1, gy, h - 6], [0, 1, 0]), P, { steps: 12 }), { tone: "hi", className: "steel" }));
  out.push(box(gx - 1.5, gy + 7, h - 17, 2.4, 2.4, 11, { tone: "hi", className: "steel" }, 0.4, 0));
  out.push(S(G.lathe([[0, 0], [0, 1.4], [6, 1.4], [6, 0]], G.frameAlong([gx - 0.5, gy + 8, h - 17], [0, 1, 0]), P, { steps: 14 }), { tone: "hi", className: "hot" }));
  spots[name] = { top: at([x0 + TW * 0.65, y0 + TD * 0.45, h + 2]), leg: at([legs[1][0] + 5, legs[1][1] + 6, 30]), crank: at([gx + 4, gy + 12, h - 17]) };
}
const dots = [];
function D_(x, y, z) { return `<circle cx="${at([x, y, z])[0]}" cy="${at([x, y, z])[1]}" r="1.1" fill="#1C2B3A" opacity=".55"/>`; }
// 의자(등받이 없는 둥근 의자) — 높이 다르게
function stool(x, y, h) {
  for (const [dx, dy] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) out.push(box(x + dx - 1.2, y + dy - 1.2, 0.5, 2.4, 2.4, h - 3, { tone: "mid", className: "steel" }, 0.4, 0));
  out.push(box(x - 9, y - 9, h * 0.35, 18, 1.6, 1.6, { tone: "mid", className: "steel" }, 0.3, 0));
  out.push(S(G.lathe([[0, 0], [0, 12], [2.4, 12], [3, 11], [3, 0]], G.frameAlong([x, y, h - 3], [0, 0, 1]), P, { steps: 36 }), { tone: "hi", className: "navy" }));
}
const GH = 82, LOW = 60, X0 = -50, Y0 = -24;
desk(X0, GH, "high");
// 낮췄을 때 상판 자리(점선)
out.push(L(k.planOutline({ x: X0, y: Y0, w: 80, d: 48, r: 2 }, LOW, P), { tone: "hi", dashed: true }));
stool(48, 52, 46);
// 높이 화살표 (앞 오른쪽 모서리 바깥)
const AX = X0 - 6, AY = Y0 + 60; const a = at([AX, AY, LOW]), b = at([AX, AY, GH]);
for (const z of [LOW, GH]) { const p = at([X0, Y0 + 48, z]), q = at([AX, AY + 2, z]); out.push(`<path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="#F08A3C" stroke-width="1.4" stroke-dasharray="4 3"/>`); }
out.push(`<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#F08A3C" stroke-width="2.4" fill="none" marker-end="url(#ar)" marker-start="url(#ar)"/>`);
const defs = `<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#F08A3C"/></marker></defs>`;
const S2 = { need: [(a[0] + b[0]) / 2 - 30, (a[1] + b[1]) / 2], top: spots.high.top, leg: spots.high.leg, crank: spots.high.crank };
saveFigure("desk", { W, H, label: "손잡이로 높이를 맞추는 높이 조절 책상", body: [defs, ...out], spots: S2,
  extraCss: `.wood>.iso-top{fill:#E8C79A}.wood>.iso-fill{fill:#D9B07A}.wood>.iso-shade{fill:#C79A62}.woodtop path{fill:none}` });
