import { writeFileSync, mkdirSync } from "node:fs";
import { k, G, T, CSS, CSS2, CSS3, page } from "./common.mjs";
mkdirSync("out", { recursive: true });
const W = 360, H = 260;
const EXTRA = `.glass>.iso-top,.glass>.iso-fill{fill:#E3F0F6;fill-opacity:.75}.glass>.iso-shade{fill:#CFE3EE;fill-opacity:.75}
.navy>.iso-top{fill:#3A4E66}.navy>.iso-fill{fill:#2A3B4F}.navy>.iso-shade{fill:#22303F}
.leaf>.iso-top,.leaf>.iso-fill{fill:#9CC48A}.leaf>.iso-shade{fill:#7FAE6C}
.water>.iso-top,.water>.iso-fill{fill:#BFDDF2}.water>.iso-shade{fill:#9CC6E6}
.warm>.iso-top,.warm>.iso-fill,.warm>.iso-shade{fill:#FFD98A}
.bat>.iso-top{fill:#E8F3E4}.ok{fill:#3BB273}
.steel>.iso-top{fill:#F0F2F4}.steel>.iso-shade{fill:#D5DAE0}`;
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function make(name, bounds, draw, opts = {}) {
  const [b0, b1] = bounds; const corners8 = []; for (const x of [b0[0], b1[0]]) for (const y of [b0[1], b1[1]]) for (const z of [b0[2], b1[2]]) corners8.push([x, y, z]);
  const P = k.fitProjection(corners8, W, H, { pad: opts.pad ?? 22, azimuth: opts.az ?? 45, elevation: opts.el });
  const out = [];
  const S = (p, o) => k.solidSvg(p, o), L = (d, o) => k.lineSvg(d, o), at = (p) => k.iso(p, P);
  const box = (x, y, z, w, d, h, o = {}, r = 0.6, bevel = 0.4) => S(k.slabOf({ x, y, w, d, r }, z, h, P, 2, bevel), o);
  const cyl = (x, y, r, z, h, o = {}, steps = 32) => S(k.cylinder(x, y, r, z, h, P, steps), o);
  const path = (pts, closed) => k.pathOf(pts.map(at), closed);
  const prism = (o, a, u, v, poly, len, opt = {}) => S(G.prismOf(G.frameOf(o, a, u, v), poly, 0, len, P), opt);
  const tube = (pts, r, cls, tone = "hi") => { for (const pc of T.tubePieces(pts, r, P)) out.push(`<g class="${cls}">${T.tubeSvg(pc, { tone })}</g>`); };
  const halo = (plan, z = 0) => out.push(`<path class="iso-halo" d="${k.haloOf(plan, z, 1, P)}"/>`);
  const module = (o, t, MW, ML, rows = 6, cols = 4, TH = 1.6) => {
    const U = [0, -Math.cos(t), Math.sin(t)], V = [0, Math.sin(t), Math.cos(t)], A = [1, 0, 0];
    out.push(prism(o, A, U, V, [[0, 0], [ML, 0], [ML, TH], [0, TH]], MW, { tone: "hi", className: "pv" }));
    const top = (s, u) => at(add(add(add(o, A, s), U, u), V, TH + 0.05));
    let g = ""; for (let c = 1; c < cols; c++) g += k.pathOf([top(c * MW / cols, 0.8), top(c * MW / cols, ML - 0.8)]);
    for (let r = 1; r < rows; r++) g += k.pathOf([top(0.8, r * ML / rows), top(MW - 0.8, r * ML / rows)]);
    out.push(`<path class="iso-line pvl" data-tone="lo" d="${g}" style="stroke-width:.5px"/>`);
    out.push(L(k.pathOf([top(0.8, 0.8), top(MW - 0.8, 0.8), top(MW - 0.8, ML - 0.8), top(0.8, ML - 0.8)], true), { tone: "faint" }));
    out.push(`<path d="${k.pathOf([top(MW * 0.55, ML * 0.1), top(MW * 0.75, ML * 0.1), top(MW * 0.45, ML * 0.9), top(MW * 0.25, ML * 0.9)], true)}" fill="#fff" opacity=".12"/>`);
    return { U, V, A, top, back: add(o, U, ML) };
  };
  draw({ out, S, L, at, box, cyl, path, prism, tube, halo, module, P });
  const svg = k.figureSvg({ width: W, height: H, label: name, body: [opts.defs || "", ...out], standalone: "light" }).replace("</style>", CSS + CSS2 + CSS3 + EXTRA + "</style>");
  writeFileSync(`out/ic-${name}.html`, page(svg, W * 2, H * 2));
}
// 1 calculator
make("calculator", [[-30, -40, 0], [30, 40, 6]], ({ out, box, at, halo, S, P, L, path }) => {
  halo({ x: -30, y: -40, w: 60, d: 80, r: 6 });
  out.push(box(-30, -40, 0, 60, 80, 5, { tone: "hi", className: "navy" }, 6, 1));
  out.push(box(-24, -34, 5, 48, 10, 0.8, { tone: "hi", className: "pv" }, 1, 0.2));
  let g = ""; for (let i = 1; i < 4; i++) g += path([[-24 + i * 12, -34, 5.85], [-24 + i * 12, -24, 5.85]]); out.push(`<path class="iso-line pvl" data-tone="lo" d="${g}"/>`);
  out.push(box(-24, -20, 5, 48, 14, 0.8, { tone: "hi", className: "win" }, 1, 0.2));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) out.push(box(-24 + c * 12.4, -1 + r * 9, 5, 9.6, 6.6, 1.4, { tone: "hi", className: c === 3 ? "hot" : "" }, 1.2, 0.3));
});
// 2 solar water heater mini
make("heater", [[-40, -40, 0], [40, 25, 60]], ({ out, box, prism, tube, halo, module, S, L, P, at }) => {
  halo({ x: -40, y: -36, w: 80, d: 62, r: 4 });
  out.push(box(-40, -36, 0, 80, 62, 3, { tone: "hi", className: "roof" }, 3, 0.6));
  const t = 40 * Math.PI / 180; const o = [-34, 18, 9];
  const U = [0, -Math.cos(t), Math.sin(t)]; const back = add(o, U, 44);
  const tc = [-36, back[1] - 9, back[2] + 9];
  for (const x of [-24, 24]) out.push(box(x - 2, tc[1] - 4, 3, 4, 8, tc[2] - 3 - 8, { tone: "mid" }, 0.5, 0));
  out.push(S(G.lathe([[0, 0], [0, 8], [0.5, 9.4, 1], [2, 10], [70, 10], [71.5, 9.4, 1], [72, 8], [72, 0]], G.frameAlong(tc, [1, 0, 0]), P, { steps: 48 }), { tone: "hi", className: "tank" }));
  for (const x of [-30, 30]) { out.push(box(x - 1.2, back[1] - 2, 3, 2.4, 2.4, back[2] - 4, { tone: "mid" }, 0.3, 0)); out.push(box(x - 1.2, o[1] - 2, 3, 2.4, 2.4, 7, { tone: "mid" }, 0.3, 0)); }
  const V = [0, Math.sin(t), Math.cos(t)], A = [1, 0, 0];
  out.push(prism(o, A, U, V, [[0, 0], [44, 0], [44, 3], [0, 3]], 68, { tone: "hi" }));
  const top = (s, u) => at(add(add(add(o, A, s), U, u), V, 3.05));
  out.push(`<path d="${k.pathOf([top(2, 2), top(66, 2), top(66, 42), top(2, 42)], true)}" fill="#2C3440"/>`);
  let f = ""; for (let s = 6; s < 64; s += 5) f += k.pathOf([top(s, 4), top(s, 40)]); out.push(`<path class="iso-line cu" data-tone="lo" d="${f}"/>`);
  out.push(`<path d="${k.pathOf([top(38, 4), top(50, 4), top(30, 40), top(18, 40)], true)}" fill="#fff" opacity=".14"/>`);
  tube([add(add(o, U, 40), [64, 0, 0]), [o[0] + 64, tc[1] + 2, tc[2] - 8]], 1.2, "hot");
});
// 3 solar street lamp
make("streetlamp", [[-20, -20, 0], [30, 20, 120]], ({ out, box, cyl, halo, module, S, P, at, L }) => {
  halo({ x: -10, y: -10, w: 20, d: 20, r: 10 });
  out.push(cyl(0, 0, 7, 0, 3, { tone: "hi" }, 32));
  out.push(S(G.lathe([[3, 0], [3, 3.2], [100, 2], [100, 0]], G.frameAlong([0, 0, 0], [0, 0, 1]), P, { steps: 32 }), { tone: "hi" }));
  out.push(box(2.5, -5, 40, 6, 10, 16, { tone: "hi", className: "bat" }, 1, 0.4));
  out.push(`<rect x="${at([8.5, 0, 52])[0] - 2}" y="${at([8.5, 0, 52])[1] - 1}" width="4" height="2" class="ok"/>`);
  out.push(box(0, -1.5, 92, 32, 3, 2.4, { tone: "hi" }, 0.6, 0.3));
  out.push(box(18, -6, 86, 18, 12, 4, { tone: "hi" }, 1.5, 0.5));
  out.push(box(19.5, -4.5, 85.6, 15, 9, 0.6, { tone: "hi", className: "warm" }, 1, 0));
  out.push(`<path d="M${at([27, 0, 85])[0] - 18} ${at([27, 0, 85])[1] + 60} L${at([27, 0, 85])[0]} ${at([27, 0, 85])[1]} L${at([27, 0, 85])[0] + 18} ${at([27, 0, 85])[1] + 60}Z" fill="#FFE08A" opacity=".35"/>`);
  out.push(box(-1.5, -1.5, 100, 3, 3, 6, { tone: "mid" }, 0.3, 0));
  module([-14, 10, 104], 30 * Math.PI / 180, 28, 22, 4, 4);
});
// 4 parabolic solar cooker
make("cooker", [[-40, -40, 0], [40, 40, 70]], ({ out, box, cyl, halo, S, P, at, L }) => {
  halo({ x: -30, y: -30, w: 60, d: 60, r: 30 });
  for (const [x, y] of [[-22, 14], [14, 18], [0, -22]]) out.push(S(G.lathe([[0, 0], [0, 1.4], [30, 1], [30, 0]], G.frameAlong([x, y, 0], norm([-x * 0.02, -y * 0.02, 1])), P, { steps: 12 }), { tone: "mid" }));
  const ax = norm([-0.35, 0.45, 1]);
  const c = [0, 0, 28];
  const F = G.frameAlong(c, ax);
  const R = 34, D = 10;
  const mer = []; for (let i = 0; i <= 10; i++) { const r = R * i / 10; mer.push([D * (r / R) ** 2, r]); }
  const prof = [[0, 0], ...mer.slice(1).map(([s, r]) => [s - 1.2, r, 1]), [D, R], [D + 0.5, R + 0.6]];
  out.push(S(G.lathe([[-1.5, 0], ...mer.map(([s, r]) => [s - 1.5, r, 1]).slice(1), [D, R + 0.8], [D, 0]], F, P, { steps: 64 }), { tone: "hi", className: "mirror" }));
  let sp = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; sp += k.pathOf([at(G.pointOf(F, D * 0.04, R * 0.2, a)), at(G.pointOf(F, D * 0.96, R * 0.98, a))]); }
  out.push(`<path class="iso-line" data-tone="lo" d="${sp}" style="stroke:#fff;opacity:.7"/>`);
  const focus = add(c, ax, 26);
  out.push(L(k.pathOf([at(add(c, ax, D)), at(add(focus, ax, -4))]), { tone: "mid" }));
  out.push(S(G.lathe([[-4, 0], [-4, 6], [5, 6.4], [5, 0]], G.frameAlong(add(focus, [0, 0, 0]), [0, 0, 1]), P, { steps: 32 }), { tone: "hi", className: "navy" }));
  out.push(S(G.lathe([[5, 0], [5, 6.6], [6, 5], [7.2, 1.2], [7.6, 0]], G.frameAlong(focus, [0, 0, 1]), P, { steps: 32 }), { tone: "hi" }));
  for (let i = 0; i < 3; i++) { const p = at(add(focus, [0, 0, 12 + i * 2])); out.push(`<path d="M${p[0] - 5 + i * 5} ${p[1] + 4} q-3 -5 0 -10 q3 -5 0 -10" stroke="#B9C2CC" stroke-width="1.4" fill="none" stroke-linecap="round"/>`); }
});
// 5 rooftop house with panels
make("rooftop", [[-40, -35, 0], [40, 35, 70]], ({ out, box, halo, module, S, P, at, path, L, prism }) => {
  halo({ x: -40, y: -35, w: 80, d: 70, r: 2 });
  out.push(box(-40, -35, 0, 80, 70, 40, { tone: "hi" }, 0.4, 0.5));
  // gable roof as prism along x
  const pr = [[-38, 0], [38, 0], [0, 22]];
  out.push(prism([-43, 0, 40], [1, 0, 0], [0, 1, 0], [0, 0, 1], [[-39, 0], [39, 0], [0, 24]], 86, { tone: "hi", className: "hot" }));
  for (const x of [-30, 8]) { out.push(box(x, 35, 12, 18, 1.2, 16, { tone: "hi", className: "win" }, 0.2, 0.1)); }
  out.push(box(40, -12, 0, 1.2, 14, 26, { tone: "hi", className: "roof" }, 0.2, 0.1));
  const t = Math.atan2(24, 39);
  const s = Math.sin(t), c = Math.cos(t);
  // modules on front slope (+y side): slope goes from y=39 z=40 up to y=0 z=64
  for (let i = 0; i < 3; i++) module([-36 + i * 24, 34, 40 + 24 * (5 / 39) + 1.2], t, 22, 30, 5, 3);
});
// 6 greenhouse
make("greenhouse", [[-45, -28, 0], [45, 28, 40]], ({ out, box, halo, prism, S, P, at, L, path }) => {
  halo({ x: -45, y: -28, w: 90, d: 56, r: 4 });
  out.push(box(-45, -28, 0, 90, 56, 2, { tone: "hi", className: "roof" }, 2, 0.4));
  const arc = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; arc.push([26 * Math.cos(a), 30 * Math.sin(a)]); }
  // plants inside first
  for (let x = -34; x <= 34; x += 11) for (const y of [-10, 10]) out.push(S(G.sphereOf([x, y, 7], 5, P), { tone: "mid", className: "leaf" }));
  const outer = arc.concat(arc.slice().reverse().map(([u, v]) => [u * 0.96, v * 0.96]));
  out.push(prism([-42, 0, 2], [1, 0, 0], [0, 1, 0], [0, 0, 1], arc, 84, { tone: "mid", className: "glass" }));
  let ribs = ""; for (let x = -42; x <= 42; x += 12) ribs += path(arc.map(([u, v]) => [x, u, 2 + v]));
  out.push(L(ribs, { tone: "mid" }));
  let lines = ""; for (const i of [4, 8, 12]) lines += path([[-42, arc[i][0], 2 + arc[i][1]], [42, arc[i][0], 2 + arc[i][1]]]);
  out.push(L(lines, { tone: "lo" }));
  out.push(box(42, -8, 2, 1.2, 16, 22, { tone: "hi", className: "roof" }, 0.2, 0.1));
});
// 8 module (single, on stand)
make("module", [[-30, -30, 0], [30, 20, 40]], ({ out, box, halo, module }) => {
  halo({ x: -28, y: -26, w: 56, d: 46, r: 4 });
  const t = 30 * Math.PI / 180, o = [-28, 16, 8];
  const back = add(o, [0, -Math.cos(t), Math.sin(t)], 46);
  for (const x of [-22, 22]) { out.push(box(x - 1.3, back[1], 0, 2.6, 2.6, back[2] - 1, { tone: "mid" }, 0.3, 0)); out.push(box(x - 1.3, o[1] - 3, 0, 2.6, 2.6, 8, { tone: "mid" }, 0.3, 0)); }
  module(o, t, 56, 46, 10, 6, 2);
});
// 9 inverter
make("inverter", [[-12, -26, 0], [12, 26, 64]], ({ out, box, halo, at, L, path, tube }) => {
  out.push(box(-14, -28, 0, 4, 56, 66, { tone: "hi", className: "roof" }, 0.4, 0.2));
  out.push(box(-10, -18, 14, 16, 36, 44, { tone: "hi" }, 2, 0.8));
  for (let i = 0; i < 6; i++) out.push(L(path([[6, -12, 20 + i * 3], [6, 0, 20 + i * 3]]), { tone: "lo" }));
  out.push(box(6, 2, 40, 0.6, 12, 8, { tone: "hi", className: "win" }, 0.3, 0));
  const g = at([6.2, 8, 34]); out.push(`<circle cx="${g[0]}" cy="${g[1]}" r="2.2" class="ok"/>`);
  out.push(`<path d="M${at([6.4, 5, 45])[0]} ${at([6.4, 5, 45])[1]} l3 -1.5 l3 2 l3 -3" stroke="#2E6FA7" stroke-width="1" fill="none"/>`);
  tube([[-3, -10, 14], [-3, -10, 6], [-3, -24, 6], [-3, -24, 0]], 1.4, "cold");
  tube([[-3, 10, 14], [-3, 10, 6], [-3, 24, 6], [-3, 24, 0]], 1.4, "hot");
});
// 10 house (lit)
make("house", [[-35, -30, 0], [35, 30, 60]], ({ out, box, halo, prism, at }) => {
  halo({ x: -35, y: -30, w: 70, d: 60, r: 2 });
  out.push(box(-35, -30, 0, 70, 60, 34, { tone: "hi" }, 0.4, 0.5));
  out.push(prism([-38, 0, 34], [1, 0, 0], [0, 1, 0], [0, 0, 1], [[-34, 0], [34, 0], [0, 22]], 76, { tone: "hi", className: "navy" }));
  for (const x of [-26, 8]) out.push(box(x, 30, 12, 16, 1.2, 14, { tone: "hi", className: "warm" }, 0.2, 0.1));
  for (const y of [-20, 4]) out.push(box(35, y, 12, 1.2, 14, 14, { tone: "hi", className: "warm" }, 0.2, 0.1));
  out.push(box(-6, 30, 0, 12, 1.2, 22, { tone: "hi", className: "roof" }, 0.2, 0.1));
  out.push(box(14, -20, 44, 7, 7, 16, { tone: "hi" }, 0.4, 0.3));
});
// 11 grid: lattice pylon
make("grid", [[-25, -25, 0], [25, 25, 120]], ({ out, halo, at, L, path, S, P, cyl }) => {
  halo({ x: -18, y: -18, w: 36, d: 36, r: 4 });
  const leg = (sx, sy) => [[sx * 16, sy * 16, 0], [sx * 4, sy * 4, 90]];
  let g = "";
  const lv = (z) => { const r = 16 - 12 * z / 90; return [[-r, -r, z], [r, -r, z], [r, r, z], [-r, r, z]]; };
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g += path(leg(sx, sy));
  const zs = [0, 18, 36, 54, 72, 90];
  for (const z of zs) g += path(lv(z), true);
  for (let i = 0; i < zs.length - 1; i++) { const a = lv(zs[i]), b = lv(zs[i + 1]); for (let j = 0; j < 4; j++) g += path([a[j], b[(j + 1) % 4]]) + path([a[(j + 1) % 4], b[j]]); }
  g += path([[0, 0, 90], [0, 0, 112]]) + path([[-4, -4, 90], [0, 0, 112]]) + path([[4, 4, 90], [0, 0, 112]]);
  for (const z of [78, 100]) g += path([[-30, 0, z], [30, 0, z]]) + path([[-30, 0, z], [-8, 0, z - 8]]) + path([[30, 0, z], [8, 0, z - 8]]);
  out.push(`<path class="iso-line" data-tone="hi" d="${g}" style="stroke-width:1px"/>`);
  for (const [x, z] of [[-28, 78], [28, 78], [-28, 100], [28, 100]]) { out.push(S(k.cylinder(x, 0, 1.4, z - 6, 6, P, 12), { tone: "hi" })); }
  let w = ""; for (const [x, z] of [[-28, 72], [28, 72], [-28, 94], [28, 94]]) { const pts = []; for (let i = 0; i <= 10; i++) { const s = i / 10; pts.push([x, -60 + 120 * s, z - 8 * Math.sin(Math.PI * s)]); } w += path(pts); }
  out.push(`<path class="iso-line" data-tone="mid" d="${w}"/>`);
  for (let i = 0; i < 3; i++) { const p = at([-28, -30 + i * 30, 72 - 8 * Math.sin(Math.PI * (30 + i * 30) / 120)]); out.push(`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#F2B84B" stroke="#B04E15" stroke-width=".5"/>`); }
});
// 12 heliostat
make("mirrors", [[-30, -30, 0], [30, 30, 60]], ({ out, halo, cyl, S, P, at, L, box }) => {
  halo({ x: -12, y: -12, w: 24, d: 24, r: 12 });
  out.push(box(-10, -10, 0, 20, 20, 3, { tone: "hi" }, 2, 0.5));
  out.push(cyl(0, 0, 2.4, 3, 26, { tone: "mid" }, 20));
  out.push(box(-5, -3, 27, 10, 6, 6, { tone: "hi" }, 1, 0.4));
  const nrm = norm([0.5, 0.7, 0.9]); const u = norm(cross([0, 0, 1], nrm)); const v = cross(nrm, u);
  const o = [0, 0, 34]; const w = 30, h = 20;
  out.push(S(G.prismOf(G.frameOf(add(o, nrm, -1.4), nrm, u, v), [[-w, -h], [w, -h], [w, h], [-w, h]], 0, 1.6, P), { tone: "hi", className: "mirror" }));
  const f = (a, b) => at(add(add(add(o, nrm, 0.3), u, a), v, b));
  let g = ""; for (let i = -2; i <= 2; i++) g += k.pathOf([f(i * w / 3, -h), f(i * w / 3, h)]); g += k.pathOf([f(-w, 0), f(w, 0)]);
  out.push(`<path class="iso-line" data-tone="lo" d="${g}" style="stroke:#fff;opacity:.85"/>`);
  out.push(`<path d="${k.pathOf([f(-w * 0.1, -h), f(w * 0.25, -h), f(-w * 0.3, h), f(-w * 0.65, h)], true)}" fill="#fff" opacity=".4"/>`);
  const c = at(o); out.push(`<path class="ray" d="M${c[0] - 110} ${c[1] - 110} L${c[0]} ${c[1]} L${c[0] + 120} ${c[1] - 115}"/>`);
});
// 13 steam boiler
make("steam", [[-30, -30, 0], [30, 30, 70]], ({ out, halo, S, P, at, box, cyl, tube }) => {
  halo({ x: -24, y: -24, w: 48, d: 48, r: 24 });
  out.push(box(-22, -22, 0, 44, 44, 4, { tone: "hi" }, 3, 0.6));
  const F = G.frameAlong([0, 0, 4], [0, 0, 1]);
  out.push(S(G.lathe([[0, 0], [0, 18], [30, 18], [36, 15, 1], [40, 9, 1], [42, 0]], F, P, { steps: 64 }), { tone: "hi", className: "steel" }));
  for (const z of [8, 16, 24]) out.push(k.lineSvg(G.arcOf(F, z, 18.05, P), { tone: "lo" }));
  // flame window
  out.push(S(G.lathe([[-0.1, 0], [-0.1, 18.4], [6, 18.4], [6, 0]], F, P, { steps: 64 }), { tone: "hi", className: "hot" }));
  tube([[0, 0, 46], [0, 0, 54], [16, 0, 54], [26, 0, 54]], 2.2, "hot");
  out.push(S(G.lathe([[0, 0], [0, 3.6], [3, 3.6], [3, 0]], G.frameAlong([26, 0, 54], [1, 0, 0]), P, { steps: 24 }), { tone: "hi" }));
  for (let i = 0; i < 4; i++) { const p = at([32 + i * 6, 0, 56 + i * 5]); out.push(`<circle cx="${p[0]}" cy="${p[1]}" r="${5 + i * 2.5}" fill="#E9EEF3" stroke="#C6CED6" stroke-width=".7" opacity="${0.95 - i * 0.18}"/>`); }
});
// 14 turbine + generator
make("turbine", [[-10, -14, 0], [80, 14, 30]], ({ out, halo, S, P, at, box, L }) => {
  halo({ x: -8, y: -12, w: 88, d: 24, r: 4 });
  out.push(box(-8, -12, 0, 88, 24, 4, { tone: "mid" }, 1, 0.4));
  const TF = G.frameAlong([-4, 0, 16], [1, 0, 0]);
  out.push(S(G.lathe([[0, 0], [0, 5], [8, 8, 1], [30, 11], [34, 11], [34, 0]], TF, P, { steps: 48 }), { tone: "hi", className: "steel" }));
  for (const s of [8, 16, 24]) out.push(L(G.arcOf(TF, s, 8 + s * 0.1, P), { tone: "lo" }));
  out.push(S(G.lathe([[34, 0], [34, 3], [40, 3], [40, 0]], TF, P, { steps: 24 }), { tone: "hi" }));
  out.push(S(G.lathe([[40, 0], [40, 9], [41.5, 10.5], [74, 10.5], [75.5, 9], [75.5, 0]], TF, P, { steps: 48 }), { tone: "hi", className: "gen" }));
  for (let i = 0; i < 9; i++) out.push(L(G.arcOf(TF, 44 + i * 3.4, 10.55, P), { tone: "lo" }));
  const g = at([56, 0, 30]); out.push(`<path d="M${g[0] + 1} ${g[1] - 16} l-6 11 h6 l-3 9 l9 -12 h-6 l3 -8z" fill="#F2B84B" stroke="#B04E15" stroke-width=".7"/>`);
}, { pad: 18 });
// 15 night: module + battery + moon
make("night", [[-30, -26, 0], [34, 26, 40]], ({ out, box, halo, module, at }) => {
  halo({ x: -28, y: -24, w: 60, d: 48, r: 4 });
  const t = 28 * Math.PI / 180, o = [-28, 18, 6];
  const back = add(o, [0, -Math.cos(t), Math.sin(t)], 34);
  for (const x of [-22, 4]) { out.push(box(x - 1.2, back[1], 0, 2.4, 2.4, back[2] - 1, { tone: "mid" }, 0.3, 0)); out.push(box(x - 1.2, o[1] - 3, 0, 2.4, 2.4, 6, { tone: "mid" }, 0.3, 0)); }
  module(o, t, 32, 34, 7, 4, 1.8);
  out.push(box(14, -6, 0, 18, 26, 22, { tone: "hi", className: "bat" }, 1.5, 0.6));
  for (let i = 0; i < 4; i++) out.push(box(32, 0 + i * 0, 4 + i * 4.2, 0.5, 14, 3, { tone: "hi", className: i < 3 ? "leaf" : "" }, 0.3, 0));
  out.push(box(18, -2, 22, 3, 3, 2, { tone: "hi", className: "hot" }, 0.4, 0), box(26, -2, 22, 3, 3, 2, { tone: "hi", className: "navy" }, 0.4, 0));
  const m = [70, 60]; out.push(`<path d="M${m[0] + 12} ${m[1] - 14} a16 16 0 1 0 6 24 a12 12 0 1 1 -6 -24z" fill="#F2C14E"/>`);
  for (const [dx, dy] of [[40, -6], [62, 12], [28, 22]]) out.push(`<circle cx="${m[0] + dx}" cy="${m[1] + dy}" r="1.6" fill="#F2C14E"/>`);
});
// 16 land: floating solar on water
make("land", [[-50, -40, -4], [50, 40, 14]], ({ out, box, halo, module, S, P }) => {
  out.push(S(k.slabOf({ x: -50, y: -40, w: 100, d: 80, r: 14 }, -4, 3, P, 8, 0.6), { tone: "lo", className: "water" }));
  let wv = ""; for (const [x, y] of [[-40, 30], [20, 34], [36, -30], [-44, -20]]) wv += k.pathOf([[x, y], [x + 8, y]].map(([a, b]) => k.iso([a, b, -0.95], P)));
  out.push(k.lineSvg(wv, { tone: "faint" }));
  const t = 15 * Math.PI / 180;
  for (const y of [-14, 14]) for (const x of [-38, -14, 10]) {
    out.push(box(x - 1, y - 9, -1, 24, 18, 2.2, { tone: "hi" }, 2, 0.4));
    module([x, y + 7, 2.2], t, 22, 15, 3, 3, 1.2);
  }
});
// 17 recycle: exploded module
make("recycle", [[-36, -26, 0], [36, 26, 70]], ({ out, box, halo, prism, S, P, at, L, path }) => {
  halo({ x: -34, y: -24, w: 68, d: 48, r: 3 });
  const lay = (z, cls, tone = "hi", th = 1.2) => out.push(box(-30, -20, z, 60, 40, th, { tone, className: cls }, 1, 0.2));
  // frame bars at bottom, apart
  out.push(box(-34, -26, 0, 68, 4, 4, { tone: "hi", className: "steel" }, 0.6, 0.3));
  out.push(box(-36, -22, 0, 4, 44, 4, { tone: "hi", className: "steel" }, 0.6, 0.3));
  lay(14, "roof");
  lay(30, "pv");
  let g = ""; for (let i = 1; i < 6; i++) g += path([[-30 + i * 10, -20, 31.25], [-30 + i * 10, 20, 31.25]]); for (let j = 1; j < 4; j++) g += path([[-30, -20 + j * 10, 31.25], [30, -20 + j * 10, 31.25]]);
  out.push(`<path class="iso-line pvl" data-tone="lo" d="${g}"/>`);
  lay(46, "glass", "mid");
  out.push(box(32, 24, 0, 4, -48 + 48, 4, { tone: "hi" }));
  out.push(box(30, -22, 0, 4, 44, 4, { tone: "hi", className: "steel" }, 0.6, 0.3));
  out.push(box(-34, 22, 0, 68, 4, 4, { tone: "hi", className: "steel" }, 0.6, 0.3));
  // guide dotted lines
  let d = ""; for (const [x, y] of [[-30, 20], [30, 20], [30, -20]]) d += path([[x, y, 4], [x, y, 46]]);
  out.push(`<path class="iso-line" data-tone="mid" data-dashed="" d="${d}" style="stroke-dasharray:3 3"/>`);
});
// sun (2D)
{
  let r = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; const x1 = 180 + 62 * Math.cos(a), y1 = 130 + 62 * Math.sin(a), x2 = 180 + (i % 2 ? 90 : 104) * Math.cos(a), y2 = 130 + (i % 2 ? 90 : 104) * Math.sin(a); r += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#F2B84B" stroke-width="${i % 2 ? 6 : 9}" stroke-linecap="round"/>`; }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260"><defs><radialGradient id="s" cx=".4" cy=".38"><stop offset="0" stop-color="#FFE7A3"/><stop offset=".6" stop-color="#F7B84B"/><stop offset="1" stop-color="#F08A3C"/></radialGradient><radialGradient id="h"><stop offset=".5" stop-color="#FFD27A" stop-opacity=".45"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient></defs><circle cx="180" cy="130" r="120" fill="url(#h)"/>${r}<circle cx="180" cy="130" r="50" fill="url(#s)"/><circle cx="164" cy="112" r="14" fill="#fff" opacity=".35"/></svg>`;
  writeFileSync("out/ic-sun.html", page(svg, 720, 520));
}
console.log("done");
