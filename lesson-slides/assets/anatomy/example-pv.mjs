import { writeFileSync, mkdirSync } from "node:fs";
import { k, G, T, CSS, scene, page } from "./common.mjs";
const W = 900, H = 640;
const GROUND = { x: -165, y: -110, w: 270, d: 200, r: 10 };
const HOUSE = { x: -130, y: -70, w: 130, d: 120 };
const HZ = 72;
const POLE = [70, -78];
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [-130, -70, 110], [POLE[0], POLE[1], 150]], W, H, { pad: 26, azimuth: 45 });
const { S, L, D, at, box, path, prism, cyl } = scene(P);
const out = [];
const t = 25 * Math.PI / 180;
const U = [0, -Math.cos(t), Math.sin(t)], V = [0, Math.sin(t), Math.cos(t)], A = [1, 0, 0];
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
// ground
out.push(`<path class="iso-halo" d="${k.haloOf(GROUND, -10, 10, P)}"/>`);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 10, 1));
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "grass", crease: "none" }));
// path stones to door
for (let i = 0; i < 3; i++) out.push(box(-70, 56 + i * 11, 0.5, 18, 8, 0.8, { tone: "lo" }, 1.5, 0));
// house body
out.push(box(HOUSE.x, HOUSE.y, 0.5, HOUSE.w, HOUSE.d, HZ, { tone: "hi" }, 0.5, 0.6));
// plinth line
out.push(L(k.pathOf([[HOUSE.x + HOUSE.w, HOUSE.y, 6], [HOUSE.x + HOUSE.w, HOUSE.y + HOUSE.d, 6], [HOUSE.x, HOUSE.y + HOUSE.d, 6]].map(at)), { tone: "lo" }));
// windows on +y face
const yF = HOUSE.y + HOUSE.d;
for (const x of [-120, -38]) {
  out.push(box(x, yF, 26, 26, 1.4, 26, { tone: "hi", className: "win" }, 0.3, 0.2));
  out.push(L(path([[x + 13, yF + 1.4, 26], [x + 13, yF + 1.4, 52]]) + path([[x, yF + 1.4, 39], [x + 26, yF + 1.4, 39]]), { tone: "mid" }));
  out.push(box(x - 2, yF, 23, 30, 4, 2.4, { tone: "hi" }, 0.3, 0.2));
}
// door
out.push(box(-78, yF, 0.5, 22, 1.4, 42, { tone: "hi", className: "roof" }, 0.3, 0.2));
out.push(D([at([-74, yF + 1.5, 22])], { size: 0.6, tone: "hi" }));
out.push(box(-82, yF, 42.5, 30, 6, 2, { tone: "hi" }, 0.3, 0.2));
// windows on +x face
const xF = HOUSE.x + HOUSE.w;
for (const y of [-55, -10]) {
  out.push(box(xF, y, 30, 1.4, 22, 24, { tone: "hi", className: "win" }, 0.3, 0.2));
  out.push(L(path([[xF + 1.4, y + 11, 30], [xF + 1.4, y + 11, 54]]), { tone: "mid" }));
}
// roof slab + parapet
out.push(box(HOUSE.x - 2, HOUSE.y - 2, HZ + 0.5, HOUSE.w + 4, HOUSE.d + 4, 3, { tone: "hi", className: "roof" }, 0.5, 0.5));
const PZ = HZ + 3.5;
out.push(box(HOUSE.x - 2, HOUSE.y - 2, PZ, HOUSE.w + 4, 4, 5, { tone: "hi" }));
out.push(box(HOUSE.x - 2, HOUSE.y - 2, PZ, 4, HOUSE.d + 4, 5, { tone: "hi" }));
// rack + modules : 2 rows x 3 modules
const MW = 36, ML = 34, TH = 2.2, LEG = 6;
const rowsY = [-8, 40];
const modules = [];
for (const yFront of rowsY) {
  const z0 = PZ + LEG;
  const back = [yFront - ML * Math.cos(t), z0 + ML * Math.sin(t)];
  // legs (back taller) and rails
  for (const x of [-122, -66, -10]) {
    out.push(box(x - 1.2, back[0] + 2, PZ, 2.4, 2.4, back[1] - PZ - 1, { tone: "mid" }, 0.4, 0));
  }
  for (const x of [-122, -66, -10]) {
    out.push(box(x - 1.2, yFront - 4, PZ, 2.4, 2.4, LEG + 1, { tone: "mid" }, 0.4, 0));
    // diagonal rail under module
    out.push(prism([x - 1.2, yFront - 2, z0 - 1.2], A, U, V, [[0, 0], [ML - 2, 0], [ML - 2, 1.2], [0, 1.2]], 2.4, { tone: "mid" }));
  }
  for (let i = 0; i < 3; i++) {
    const o = [-125 + i * (MW + 2), yFront, z0];
    out.push(prism(o, A, U, V, [[0, 0], [ML, 0], [ML, TH], [0, TH]], MW, { tone: "hi", className: "pv" }));
    // cell grid on top face
    const top = (s, u) => at(add(add(add(o, A, s), U, u), V, TH + 0.05));
    let g = "";
    for (let c = 1; c < 6; c++) g += k.pathOf([top(c * MW / 6, 1), top(c * MW / 6, ML - 1)]);
    for (let r = 1; r < 10; r++) g += k.pathOf([top(1, r * ML / 10), top(MW - 1, r * ML / 10)]);
    out.push(`<path class="iso-line pvl" data-tone="lo" d="${g}" style="stroke-width:.5px"/>`);
    // frame inner line
    out.push(L(k.pathOf([top(1, 1), top(MW - 1, 1), top(MW - 1, ML - 1), top(1, ML - 1)], true), { tone: "faint" }));
    // junction box behind (hidden) skip; glare stripe
    out.push(`<path d="${k.pathOf([top(MW * 0.55, ML * 0.15), top(MW * 0.75, ML * 0.15), top(MW * 0.45, ML * 0.85), top(MW * 0.25, ML * 0.85)], true)}" fill="#ffffff" opacity=".10"/>`);
    modules.push(o);
  }
}
// front parapet
out.push(box(xF - 2, HOUSE.y - 2, PZ, 4, HOUSE.d + 4, 5, { tone: "hi" }));
out.push(box(HOUSE.x - 2, yF - 2, PZ, HOUSE.w + 4, 4, 5, { tone: "hi" }));
// conduit from roof edge down +x wall to inverter
const inv = { x: xF, y: -8, z: 30, w: 7, d: 20, h: 26 };
const route = [[xF - 6, -20, PZ + 7], [xF + 4, -20, PZ + 7], [xF + 4, -20, inv.z + inv.h + 6], [xF + 3.5, inv.y + 10, inv.z + inv.h]];
for (const pc of T.tubePieces([[xF + 2.4, 2, PZ + 5], [xF + 2.4, 2, inv.z + inv.h + 0.5]], 1.4, P)) out.push(T.tubeSvg(pc, { tone: "mid" }));
// inverter
out.push(box(inv.x, inv.y, inv.z, inv.w, inv.d, inv.h, { tone: "hi" }, 1, 0.6));
for (let i = 0; i < 5; i++) out.push(L(path([[inv.x + inv.w, inv.y + 4, inv.z + 6 + i * 2.2], [inv.x + inv.w, inv.y + 16, inv.z + 6 + i * 2.2]]), { tone: "lo" }));
out.push(box(inv.x + inv.w, inv.y + 6, inv.z + 18, 0.6, 8, 4, { tone: "hi", className: "win" }, 0.2, 0));
out.push(`<circle cx="${at([inv.x + inv.w, inv.y + 16, inv.z + 20])[0]}" cy="${at([inv.x + inv.w, inv.y + 16, inv.z + 20])[1]}" r="1.6" fill="#3BB273"/>`);
// cable inverter -> meter
const met = { x: xF, y: -44, z: 32, w: 6, d: 14, h: 20 };
for (const pc of T.tubePieces([[xF + 2.4, inv.y + 4, inv.z], [xF + 2.4, inv.y + 4, inv.z - 6], [xF + 2.4, met.y + 10, inv.z - 6], [xF + 2.4, met.y + 10, met.z]], 1.2, P)) out.push(T.tubeSvg(pc, { tone: "mid" }));
out.push(box(met.x, met.y, met.z, met.w, met.d, met.h, { tone: "hi" }, 1, 0.5));
const mc = at([met.x + met.w, met.y + 7, met.z + 12]);
out.push(`<circle cx="${mc[0]}" cy="${mc[1]}" r="3.4" fill="#fff" stroke="#1C2B3A" stroke-width=".7"/>`);
out.push(D([at([met.x + met.w, met.y + 7, met.z + 5])], { size: 0.5 }));
// mast from meter up to service wire
for (const pc of T.tubePieces([[xF + 3, met.y + 7, met.z + met.h], [xF + 3, met.y + 7, HZ + 18]], 1.3, P)) out.push(T.tubeSvg(pc, { tone: "mid" }));
// tree + bushes
const tree = (x, y, h, r) => { out.push(`<path class="iso-halo" d="${k.haloOf({ x: x - r, y: y - r, w: 2 * r, d: 2 * r, r }, 0, 1, P)}"/>`); out.push(cyl(x, y, 1.8, 0, h, { tone: "mid" }, 16)); const sp = G.sphereOf([x, y, h + r * 0.7], r, P); out.push(S(sp, { tone: "mid", className: "grass" })); };
tree(-150, 70, 22, 14); tree(85, 60, 16, 11);
for (const [x, y] of [[-20, 62], [-8, 66]]) { const sp = G.sphereOf([x, y, 5], 6, P); out.push(S(sp, { tone: "mid", className: "grass" })); }
// utility pole
const [px, py] = POLE;
out.push(`<path class="iso-halo" d="${k.haloOf({ x: px - 6, y: py - 6, w: 12, d: 12, r: 6 }, 0, 2, P)}"/>`);
out.push(cyl(px, py, 3.2, 0, 140, { tone: "hi" }, 28));
for (const z of [30, 60, 90]) out.push(L(k.sideArc(px, py, 3.2, z, P, 16), { tone: "faint" }));
out.push(box(px - 30, py - 2, 128, 60, 4, 4, { tone: "hi" }, 0.6, 0.4));
for (const dx of [-24, 0, 24]) { out.push(cyl(px + dx, py, 1.8, 132, 5, { tone: "hi" }, 16)); out.push(cyl(px + dx, py, 2.6, 135, 1.2, { tone: "hi" }, 16)); }
// transformer can
out.push(box(px - 8, py + 3, 96, 16, 10, 2, { tone: "mid" }));
out.push(S(k.cylinder(px, py + 12, 7, 98, 20, P, 32), { tone: "hi" }));
out.push(S(k.cylinder(px, py + 12, 7.6, 118, 2, P, 32), { tone: "hi" }));
// service wire house mast -> pole (sag)
const a0 = [xF + 3, met.y + 7, HZ + 18], a1 = [px - 24, py, 136];
const sag = []; for (let i = 0; i <= 20; i++) { const s = i / 20; const p = add(a0, [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], s); p[2] -= 14 * Math.sin(Math.PI * s); sag.push(p); }
out.push(L(path(sag), { tone: "hi" }));
// line wires going off to the right
for (const dx of [-24, 0, 24]) { const pts = []; for (let i = 0; i <= 12; i++) { const s = i / 12; pts.push([px + dx, py + 30 - 90 * s, 137 - 8 * Math.sin(Math.PI * s)]); } out.push(L(path(pts), { tone: "mid" })); }
// moving electricity dots along service wire
const dots = sag.map(at);
// sun rays onto array
const rays = [];
for (let i = 0; i < 4; i++) { const tgt = at([-112 + i * 30, 10, PZ + 18]); rays.push(`<path class="ray" d="M${tgt[0] - 150} ${tgt[1] - 190} L${tgt[0]} ${tgt[1]}"/>`); }
out.push(rays.join(""));
const svg = k.figureSvg({ width: W, height: H, label: "지붕 위 태양광 모듈, 인버터, 계량기, 전봇대로 이어지는 태양광 발전 시스템", body: out, standalone: "light" }).replace("</style>", CSS + "</style>");
const spots = {
  array: at([-70, 15, PZ + 20]), inverter: at([inv.x + inv.w, inv.y + 10, inv.z + inv.h + 4]), meter: at([met.x + met.w, met.y + 7, met.z + met.h + 4]), pole: at([px, py, 145]), house: at([-60, yF, 60])
};
mkdirSync("out", { recursive: true }); writeFileSync("out/pv.html", page(svg, W * 2, H * 2));
writeFileSync("out/pv.json", JSON.stringify({ W, H, spots }));
console.log(svg.length, JSON.stringify(spots));
