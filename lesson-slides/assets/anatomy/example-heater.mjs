import { writeFileSync, mkdirSync } from "node:fs";
import { k, G, T, CSS, CSS2, CSS3, scene, page } from "./common.mjs";
const W = 900, H = 640;
const GROUND = { x: -135, y: -95, w: 210, d: 170, r: 10 };
const X0 = -112, XM = -42, X1 = 48, Y0 = -72, Y1 = 42, RH = 64, CUT = 20;
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [X0, Y0, 150], [X1, Y1, 30]], W, H, { pad: 30, azimuth: 45 });
const { S, L, D, at, box, path, prism, cyl } = scene(P);
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
const out = [];
const tube = (pts, r, cls, tone = "hi") => { for (const pc of T.tubePieces(pts, r, P)) out.push(`<g class="${cls}">${T.tubeSvg(pc, { tone })}</g>`); };
out.push(`<path class="iso-halo" d="${k.haloOf(GROUND, -10, 10, P)}"/>`);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 10, 1));
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "grass", crease: "none" }));
// ---- left block (full height, roofed)
out.push(box(X0, Y0, 0.5, XM - X0, Y1 - Y0, RH, { tone: "hi" }, 0.5, 0.6));
const yF = Y1;
out.push(box(X0 + 16, yF, 26, 26, 1.4, 24, { tone: "hi", className: "win" }, 0.3, 0.2));
out.push(L(path([[X0 + 29, yF + 1.4, 26], [X0 + 29, yF + 1.4, 50]]), { tone: "mid" }));
out.push(box(X0 + 14, yF, 23, 30, 4, 2.4, { tone: "hi" }, 0.3, 0.2));
// ---- right block: floor, back wall full, cut walls
out.push(box(XM, Y0, 0.5, X1 - XM, Y1 - Y0, 3, { tone: "hi", className: "roof" }));
for (let x = XM + 12; x < X1; x += 12) out.push(L(path([[x, Y0 + 5, 3.5], [x, Y1 - 5, 3.5]]), { tone: "faint" }));
out.push(box(XM, Y0, 3.5, X1 - XM, 5, RH - 3, { tone: "hi" }));
// tiles on divider wall face (x = XM) shower zone y -67..-20
let tl = ""; const xf = XM + 0.05;
for (let z = 3.5; z <= 56; z += 7.5) tl += k.pathOf([at([xf, Y0 + 5, z]), at([xf, -14, z])]);
for (let y = Y0 + 5; y <= -14; y += 9) tl += k.pathOf([at([xf, y, 3.5]), at([xf, y, 56])]);
// tiles on back wall near shower
for (let z = 3.5; z <= 56; z += 7.5) tl += k.pathOf([at([XM, Y0 + 5.05, z]), at([XM + 34, Y0 + 5.05, z])]);
for (let x = XM; x <= XM + 34; x += 8.5) tl += k.pathOf([at([x, Y0 + 5.05, 3.5]), at([x, Y0 + 5.05, 56])]);
out.push(`<path class="iso-line tile" data-tone="faint" d="${tl}"/>`);
// shower tray in corner
out.push(box(XM, Y0 + 5, 3.5, 34, 34, 3, { tone: "hi" }, 1.5, 0.6));
out.push(L(k.ring(XM + 17, Y0 + 22, 1.6, 6.6, P, 16), { tone: "mid" }));
// radiator on back wall right
const rx = XM + 44;
out.push(box(rx, Y0 + 5, 9, 40, 5, 22, { tone: "hi", className: "hot" }, 0.6, 0.3));
let fin = ""; for (let x = rx + 4; x < rx + 40; x += 4) fin += k.pathOf([at([x, Y0 + 10.05, 11]), at([x, Y0 + 10.05, 29])]);
out.push(`<path class="iso-line" data-tone="hi" d="${fin}" style="stroke:#B5561C"/>`);
out.push(box(rx + 3, Y0 + 5, 5, 2, 3, 4, { tone: "mid" }), box(rx + 35, Y0 + 5, 5, 2, 3, 4, { tone: "mid" }));
// hot pipe along back wall top, down to radiator and to mixer
const py = Y0 + 7.5, pz = RH - 6;
tube([[XM + 2, py, pz], [rx + 20, py, pz], [rx + 20, py, 31.5]], 1.3, "hot");
// shower: pipe down divider wall
const sy = Y0 + 22;
tube([[XM + 2, py, pz], [XM + 2, sy, pz], [XM + 2, sy, 40]], 1.3, "hot");
out.push(box(XM, sy - 4, 34, 4, 8, 6, { tone: "hi" }, 1, 0.3));
tube([[XM + 2, sy, 43], [XM + 2, sy, 50], [XM + 12, sy, 50]], 1, "hot", "mid");
out.push(S(G.lathe([[0, 0], [0, 4], [1.2, 4.6], [2, 2], [2, 0]], G.frameAlong([XM + 12, sy, 50], [0, 0, -1]), P, { steps: 24 }), { tone: "hi" }));
let dr = ""; for (const [dx, dy, dz] of [[-2, 0, 44], [1, 1, 40], [0, -1, 36], [2, 0, 31], [-1, 1, 26], [1, -1, 21], [-2, 1, 16], [2, 1, 12]]) { const p = at([XM + 12 + dx, sy + dy, dz]); dr += `<path d="M${p[0]} ${p[1]} l0 3.2" stroke="#5E95C8" stroke-width="1.2" stroke-linecap="round"/>`; }
out.push(dr);
// cut walls (front y and right x) at CUT height, with section caps
out.push(box(X1 - 5, Y0 + 5, 3.5, 5, Y1 - Y0 - 5, CUT, { tone: "hi" }));
out.push(box(XM, Y1 - 5, 3.5, X1 - XM, 5, CUT, { tone: "hi" }));
const cap = (x, y, w, d) => out.push(S(k.slabOf({ x, y, w, d, r: 0 }, CUT + 3.5, 0.4, P, 1), { tone: "mid", className: "hot", crease: "none" }));
// ---- left roof + heater
const RZ = RH + 0.5;
out.push(box(X0 - 3, Y0 - 3, RZ, XM - X0 + 6, Y1 - Y0 + 6, 4, { tone: "hi", className: "roof" }, 0.5, 0.5));
const RT = RZ + 4;
const t = 40 * Math.PI / 180;
const U = [0, -Math.cos(t), Math.sin(t)], V = [0, Math.sin(t), Math.cos(t)], A = [1, 0, 0];
const CW = 62, CL = 50, CT = 4;
const o = [X0 + 4, 22, RT + 6];
const back = add(o, U, CL);
const TL = 70, TR = 12;
const tankC = [X0 + 2, back[1] - 12, back[2] + 12];
for (const x of [tankC[0] + 12, tankC[0] + TL - 12]) out.push(box(x - 2, tankC[1] - 5, RT, 4, 10, tankC[2] - RT - TR + 2, { tone: "mid" }, 0.5, 0));
const TF = G.frameAlong(tankC, [1, 0, 0]);
out.push(S(G.lathe([[0, 0], [0, TR - 2], [0.6, TR - 0.6, 1], [2, TR], [TL - 2, TR], [TL - 0.6, TR - 0.6, 1], [TL, TR - 2], [TL, 0]], TF, P, { steps: 64 }), { tone: "hi", className: "tank" }));
for (const s of [12, TL - 12]) out.push(L(G.arcOf(TF, s, TR + 0.05, P), { tone: "lo" }));
// cold supply into tank right end, hot out down through roof and across to bathroom
tube([[tankC[0] + TL + 0.5, tankC[1], tankC[2] - 5], [tankC[0] + TL + 6, tankC[1], tankC[2] - 5], [tankC[0] + TL + 6, tankC[1], RT + 0.5]], 1.2, "cold");
tube([[tankC[0] + TL + 0.5, tankC[1] + 4, tankC[2] + 3], [XM + 8, tankC[1] + 4, tankC[2] + 3], [XM + 8, tankC[1] + 4, RT + 6], [XM + 8, py, RT + 6], [XM + 8, py, pz + 3]], 1.3, "hot");
for (const x of [-90, -66, -46]) {
  out.push(box(x - 1.3, back[1] - 2, RT, 2.6, 2.6, back[2] - RT - 2, { tone: "mid" }, 0.4, 0));
  out.push(box(x - 1.3, o[1] - 2, RT, 2.6, 2.6, 7, { tone: "mid" }, 0.4, 0));
  out.push(prism([x - 1.3, o[1] - 1, RT + 1.5], [0, -1, 0], [1, 0, 0], [0, 0, 1], [[0, 0], [2.6, 0], [2.6, 1.6], [0, 1.6]], o[1] - back[1], { tone: "mid" }));
}
const hdrBot = add(add(o, U, 5), V, CT / 2);
tube([add(hdrBot, A, 2), [o[0] + 2, o[1] - 6, o[2] - 4], [o[0] + 2, back[1] + 2, o[2] - 4], [o[0] + 2, tankC[1] + 4, tankC[2] - TR + 3]], 1.1, "cold");
out.push(prism(o, A, U, V, [[0, 0], [CL, 0], [CL, CT], [0, CT]], CW, { tone: "hi" }));
const top = (s, u, h = CT + 0.05) => at(add(add(add(o, A, s), U, u), V, h));
const inner = k.pathOf([top(2.5, 2.5), top(CW - 2.5, 2.5), top(CW - 2.5, CL - 2.5), top(2.5, CL - 2.5)], true);
out.push(`<path d="${inner}" fill="#2C3440"/>`);
let fins = ""; for (let s = 7; s < CW - 4; s += 5.5) fins += k.pathOf([top(s, 5), top(s, CL - 5)]);
out.push(`<path class="iso-line cu" data-tone="lo" d="${fins}"/>`);
out.push(`<path class="iso-line cu" data-tone="lo" d="${k.pathOf([top(4, 5), top(CW - 4, 5)])}${k.pathOf([top(4, CL - 5), top(CW - 4, CL - 5)])}" style="stroke-width:2.2px !important"/>`);
out.push(`<path d="${k.pathOf([top(CW * 0.55, CL * 0.12), top(CW * 0.72, CL * 0.12), top(CW * 0.45, CL * 0.88), top(CW * 0.28, CL * 0.88)], true)}" fill="#ffffff" opacity=".14"/>`);
out.push(L(inner, { tone: "mid" }));
const hdrTop = add(add(o, U, CL - 5), V, CT / 2);
tube([add(hdrTop, A, CW - 5), [o[0] + CW - 5, tankC[1] + 3, tankC[2] - TR + 1.5]], 1.2, "hot");
// rays
let rays = ""; for (let i = 0; i < 3; i++) { const p = top(10 + i * 20, CL * 0.5); rays += `<path class="ray" d="M${p[0] - 140} ${p[1] - 180} L${p[0]} ${p[1]}"/>`; }
out.push(rays);
// bush & door stone
for (const [x, y, r] of [[56, 30, 7], [62, 20, 5]]) out.push(S(G.sphereOf([x, y, r * 0.8], r, P), { tone: "mid", className: "grass" }));
const svg = k.figureSvg({ width: W, height: H, label: "태양열 온수기: 지붕 위 집열판과 물통, 관을 따라 욕실 샤워기와 난방기로 가는 따뜻한 물", body: out, standalone: "light" }).replace("</style>", CSS + CSS2 + CSS3 + "</style>");
const spots = { collector: top(CW * 0.5, CL * 0.45), tank: at([tankC[0] + TL * 0.5, tankC[1], tankC[2] + TR + 2]), pipe: at([XM + 30, py, pz + 2]), shower: at([XM + 12, sy, 22]), radiator: at([rx + 20, Y0 + 10, 26]) };
mkdirSync("out", { recursive: true }); writeFileSync("out/heater.html", page(svg, W * 2, H * 2));
writeFileSync("out/heater.json", JSON.stringify({ W, H, spots }));
console.log(svg.length);
