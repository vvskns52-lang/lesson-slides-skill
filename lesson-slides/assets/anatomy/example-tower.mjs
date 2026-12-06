import { writeFileSync, mkdirSync } from "node:fs";
import { k, G, T, CSS, CSS2, CSS3, scene, page } from "./common.mjs";
const W = 900, H = 640;
const GROUND = { x: -150, y: -150, w: 268, d: 252, r: 12 };
const TW = [-85, -85], TH = 150;
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [TW[0], TW[1], TH + 20]], W, H, { pad: 26, azimuth: 45 });
const { S, L, D, at, box, path, prism, cyl } = scene(P);
const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
const out = [];
const tube = (pts, r, cls, tone = "hi") => { for (const pc of T.tubePieces(pts, r, P)) out.push(`<g class="${cls}">${T.tubeSvg(pc, { tone })}</g>`); };
out.push(`<path class="iso-halo" d="${k.haloOf(GROUND, -10, 10, P)}"/>`);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 12, 1));
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "sand", crease: "none" }));
const REC = [TW[0], TW[1], TH - 8];
const SUN = norm([-0.35, 1, 1.5]);
// items with depth for sorting
const items = [];
// heliostats
for (let ring = 0; ring < 6; ring++) {
  const r = 55 + ring * 30;
  const n = 5 + ring * 3;
  for (let i = 0; i < n; i++) {
    const a = (-12 + (i + (ring % 2) * 0.5) * (114 / (n - 1 + (ring % 2) * 0.5))) * Math.PI / 180;
    const x = TW[0] + r * Math.cos(a), y = TW[1] + r * Math.sin(a);
    if (x > GROUND.x + GROUND.w - 14 || y > GROUND.y + GROUND.d - 14 || x < GROUND.x + 14 || y < GROUND.y + 14) continue;
    if (x > 20 && y < -45) continue;
    if (x < -105 && y > -5 && y < 70) continue;
    items.push({ kind: "h", x, y, d: k.depthOf([x, y, 0], P) });
  }
}
// power block items
const PB = { x: 38, y: -142, w: 70, d: 42 };
items.push({ kind: "pb", d: k.depthOf([PB.x + 35, PB.y + 23, 0], P) - 1000 });
items.push({ kind: "tanks", d: k.depthOf([-130, 0, 0], P) - 1000 });
items.push({ kind: "tower", d: k.depthOf([TW[0], TW[1], 0], P) });
items.sort((a, b) => a.d - b.d);
const mirrors = [];
function heliostat(x, y) {
  const c = [x, y, 10];
  const toR = norm([REC[0] - x, REC[1] - y, REC[2] - c[2]]);
  const nrm = norm(add(toR, SUN));
  const u = norm(cross([0, 0, 1], nrm));
  const v = cross(nrm, u);
  out.push(`<path class="iso-halo" d="${k.haloOf({ x: x - 7, y: y - 7, w: 14, d: 14, r: 7 }, 0, 1, P)}" style="opacity:.12"/>`);
  out.push(cyl(x, y, 3, 0.5, 1.4, { tone: "mid" }, 16));
  out.push(cyl(x, y, 0.9, 1.9, 7.4, { tone: "mid" }, 12));
  // mirror: prism along nrm (thin), cross-section rect in (u,v)
  const w = 10, h = 6.5;
  const o = add(c, nrm, -0.6);
  out.push(S(G.prismOf(G.frameOf(o, nrm, u, v), [[-w, -h], [w, -h], [w, h], [-w, h]], 0, 0.9, P), { tone: "hi", className: "mirror" }));
  const face = (a, b) => at(add(add(add(o, nrm, 0.95), u, a), v, b));
  out.push(`<path class="iso-line" data-tone="lo" d="${k.pathOf([face(0, -h), face(0, h)])}${k.pathOf([face(-w, 0), face(w, 0)])}" style="stroke:#ffffff;opacity:.8"/>`);
  out.push(`<path d="${k.pathOf([face(-w * 0.2, -h), face(w * 0.15, -h), face(-w * 0.35, h), face(-w * 0.7, h)], true)}" fill="#fff" opacity=".35"/>`);
  mirrors.push(c);
}
function tower() {
  const F = G.frameAlong([TW[0], TW[1], 0], [0, 0, 1]);
  out.push(`<path class="iso-halo" d="${k.haloOf({ x: TW[0] - 16, y: TW[1] - 16, w: 32, d: 32, r: 16 }, 0, 2, P)}"/>`);
  out.push(S(k.slabOf({ x: TW[0] - 15, y: TW[1] - 15, w: 30, d: 30, r: 2 }, 0.5, 4, P, 3, 0.6), { tone: "hi" }));
  out.push(S(G.lathe([[4.5, 0], [4.5, 9], [TH - 20, 6, 1], [TH - 20, 0]], F, P, { steps: 48 }), { tone: "hi" }));
  for (const z of [30, 60, 90]) out.push(L(G.arcOf(F, z, 9 - (z - 4.5) * 3 / (TH - 24.5) + 0.05, P), { tone: "faint" }));
  // platform + receiver
  out.push(S(G.lathe([[TH - 22, 0], [TH - 22, 9], [TH - 19, 9], [TH - 19, 0]], F, P, { steps: 48 }), { tone: "hi" }));
  out.push(S(G.lathe([[TH - 19, 0], [TH - 19, 7], [TH - 2, 7], [TH - 2, 0]], F, P, { steps: 48 }), { tone: "hi", className: "glow" }));
  out.push(S(G.lathe([[TH - 2, 0], [TH - 2, 8], [TH + 1, 8], [TH + 1, 5], [TH + 8, 2.5], [TH + 8, 0]], F, P, { steps: 48 }), { tone: "hi" }));
  for (let i = 0; i < 6; i++) out.push(L(G.arcOf(F, TH - 17 + i * 2.6, 7.05, P), { tone: "faint" }));
  // stair cage
  out.push(box(TW[0] + 8, TW[1] - 3, 4.5, 4, 6, TH - 26, { tone: "mid" }, 0.5, 0));
}
function powerBlock() {
  out.push(`<path class="iso-halo" d="${k.haloOf(PB, 0, 2, P)}"/>`);
  out.push(box(PB.x, PB.y, 0.5, PB.w, PB.d, 26, { tone: "hi" }, 0.6, 0.6));
  for (let i = 0; i < 4; i++) out.push(box(PB.x + 8 + i * 15, PB.y + PB.d, 12, 9, 1.2, 8, { tone: "hi", className: "win" }, 0.2, 0.1));
  for (let i = 0; i < 2; i++) out.push(box(PB.x + PB.w, PB.y + 8 + i * 20, 12, 1.2, 12, 8, { tone: "hi", className: "win" }, 0.2, 0.1));
  out.push(box(PB.x - 1, PB.y - 1, 26.5, PB.w + 2, PB.d + 2, 2, { tone: "hi", className: "roof" }));
  // turbine + generator on roof deck? -> outside on skid in front
  const sk = { x: PB.x + 6, y: PB.y + PB.d + 6, w: 60, d: 16 };
  out.push(box(sk.x, sk.y, 0.5, sk.w, sk.d, 3, { tone: "mid" }));
  const TF = G.frameAlong([sk.x + 4, sk.y + 8, 12], [1, 0, 0]);
  out.push(S(G.lathe([[0, 0], [0, 5], [6, 7.5, 1], [22, 9], [26, 9], [26, 0]], TF, P, { steps: 48 }), { tone: "hi" }));
  out.push(S(G.lathe([[26, 0], [26, 3], [30, 3], [30, 0]], TF, P, { steps: 32 }), { tone: "hi" }));
  out.push(S(G.lathe([[30, 0], [30, 7], [31, 8], [52, 8], [53, 7], [53, 0]], TF, P, { steps: 48 }), { tone: "hi", className: "gen" }));
  for (let i = 0; i < 7; i++) out.push(L(G.arcOf(TF, 33 + i * 2.8, 8.05, P), { tone: "lo" }));
  out.push(box(sk.x + 8, sk.y + 4, 3.5, 6, 8, 2, { tone: "mid" }), box(sk.x + 40, sk.y + 4, 3.5, 6, 8, 2, { tone: "mid" }));
  // lightning spark on generator
  const g = at([sk.x + 46, sk.y + 8, 21.5]);
  out.push(`<path d="M${g[0] - 2} ${g[1] - 9} l-4 7 h4 l-2 6 l6 -8 h-4 l2 -5z" fill="#F2B84B" stroke="#B04E15" stroke-width=".5"/>`);
  return sk;
}
function tanks() {
  for (const [x, y, cls] of [[-128, 18, "hot"], [-128, 48, "cold"]]) {
    out.push(`<path class="iso-halo" d="${k.haloOf({ x: x - 12, y: y - 12, w: 24, d: 24, r: 12 }, 0, 1, P)}"/>`);
    out.push(S(G.lathe([[0.5, 0], [0.5, 11], [20, 11], [22, 8, 1], [23, 0]], G.frameAlong([x, y, 0], [0, 0, 1]), P, { steps: 48 }), { tone: "hi", className: cls }));
    for (const z of [7, 14]) out.push(L(G.arcOf(G.frameAlong([x, y, 0], [0, 0, 1]), z, 11.05, P), { tone: "lo" }));
  }
}
let sk;
for (const it of items) {
  if (it.kind === "h") heliostat(it.x, it.y);
  else if (it.kind === "tower") tower();
  else if (it.kind === "pb") sk = powerBlock();
  else if (it.kind === "tanks") tanks();
}
// steam pipe tower -> turbine (behind field: route along back)
tube([[TW[0] + 9, TW[1] - 6, 18], [TW[0] + 9, TW[1] - 6, 6], [TW[0] + 9, -122, 6], [sk.x - 6, -122, 6], [sk.x - 6, sk.y + 8, 6], [sk.x - 6, sk.y + 8, 12], [sk.x + 4, sk.y + 8, 12]], 1.6, "hot");
// rays: sun -> few mirrors -> receiver
let rays = "";
const recP = at(REC);
mirrors.filter((_, i) => i % 5 === 0).forEach((m) => { const p = at(m); rays += `<path class="ray" d="M${p[0]} ${p[1]} L${recP[0]} ${recP[1]}" style="opacity:.85"/>`; });
mirrors.filter((_, i) => i % 14 === 3).forEach((m) => { const p = at(m); rays += `<path class="ray" d="M${p[0] - 120} ${p[1] - 150} L${p[0]} ${p[1]}" style="opacity:.6"/>`; });
out.push(rays);
out.push(`<circle cx="${recP[0]}" cy="${recP[1]}" r="26" fill="url(#gl)"/>`);
const defs = `<defs><radialGradient id="gl"><stop offset="0" stop-color="#FFE08A" stop-opacity=".9"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient></defs>`;
const svg = k.figureSvg({ width: W, height: H, label: "탑형 태양열 발전소: 거울이 햇빛을 탑 꼭대기로 모으고, 증기가 터빈과 발전기를 돌린다", body: [defs, ...out], standalone: "light" }).replace("</style>", CSS + CSS2 + CSS3 + `.sand>.iso-top,.sand>.iso-fill{fill:#EFE6D2}.gen>.iso-top{fill:#DCE8F3}` + "</style>");
const spots = { mirrors: at([TW[0] + 120, TW[1] + 90, 16]), receiver: at([TW[0], TW[1], TH + 10]), turbine: at([sk.x + 16, sk.y + 8, 24]), generator: at([sk.x + 46, sk.y + 8, 22]), tanks: at([-128, 33, 26]) };
mkdirSync("out", { recursive: true }); writeFileSync("out/tower.html", page(svg, W * 2, H * 2));
writeFileSync("out/tower.json", JSON.stringify({ W, H, spots }));
console.log(svg.length, items.length);
