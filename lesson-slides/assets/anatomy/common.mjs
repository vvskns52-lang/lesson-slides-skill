// anatomy kit: 이 폴더의 kit/ 사본을 기본으로 쓴다(따로 설치 필요 없음).
// 설치한 anatomy 스킬의 새 kit를 쓰려면: ANATOMY=설치경로 node my-scene.mjs
import { pathToFileURL, fileURLToPath } from "node:url";
const ROOT = process.env.ANATOMY ? `${process.env.ANATOMY}/kit` : fileURLToPath(new URL("./kit", import.meta.url));
const kit = (f) => import(pathToFileURL(`${ROOT}/${f}`).href);
const k = await kit("iso-kit.mjs");
const G = await kit("lathe.mjs");
const T = await kit("tube.mjs");
export { k, G, T };
export const CSS = `
.iso[data-theme="light"]{--anatomy-paper:#FBFAF7;--anatomy-face:#ffffff;--anatomy-top:#FFFFFF;
--anatomy-shade-0:#D9D3C7;--anatomy-shade-1:#E4DFD5;--anatomy-shade-2:#EDE9E1;--anatomy-shade-3:#F5F2EC;
--anatomy-lit-top:#FFF6EC;--anatomy-lit-shade:#F7E6D4;
--anatomy-hi:#1C2B3A;--anatomy-mid:#6E7884;--anatomy-lo:#A9B0B8;--anatomy-faint:#CFD3D8;--anatomy-lit:#B04E15;
--anatomy-halo:#6b5a40;--anatomy-halo-opacity:.22;--anatomy-dot:#1C2B3A;--anatomy-weight:.7px}
.pv>.iso-top,.pv>.iso-shade{fill:#24467A}.pv>.iso-fill{fill:#24467A}
.pvl{stroke:#7FA3D6 !important}
.hot>.iso-top,.hot>.iso-fill{fill:#F08A3C}.hot>.iso-shade{fill:#D9732A}
.tb-hot path{}
.cold>.iso-top,.cold>.iso-fill{fill:#7FB2E0}.cold>.iso-shade{fill:#5E95C8}
.grass>.iso-top,.grass>.iso-fill{fill:#DDE6CF}.grass>.iso-shade{fill:#C8D3B6}
.roof>.iso-top,.roof>.iso-fill{fill:#ECE6DA}
.mirror>.iso-top,.mirror>.iso-fill{fill:#BFD7EE}.mirror>.iso-shade{fill:#8FB3D6}
.glow>.iso-top,.glow>.iso-fill{fill:#FFD27A}.glow>.iso-shade{fill:#F2A23C}
.ray{stroke:#F2B84B;stroke-width:1.4px;stroke-dasharray:5 4;fill:none;vector-effect:non-scaling-stroke}
.win>.iso-top,.win>.iso-fill,.win>.iso-shade{fill:#CFE0F0}
`;
export function scene(P) {
  const S = (paths, o) => k.solidSvg(paths, o);
  const L = (d, o) => k.lineSvg(d, o);
  const D = (pts, o) => k.dotsSvg(pts, o);
  const at = (p) => k.iso(p, P);
  const box = (x, y, z, w, d, h, o = {}, r = 0.6, bevel = 0.4) => S(k.slabOf({ x, y, w, d, r }, z, h, P, 2, bevel), o);
  const path = (pts, closed) => k.pathOf(pts.map(at), closed);
  // generic prism: origin o, axis a (length len), cross-section polygon in (u,v)
  const prism = (o, a, u, v, poly, len, opt = {}) => S(G.prismOf(G.frameOf(o, a, u, v), poly, 0, len, P), opt);
  const cyl = (x, y, r, z, h, o = {}, steps = 32) => S(k.cylinder(x, y, r, z, h, P, steps), o);
  return { S, L, D, at, box, path, prism, cyl };
}
export function page(svg, w, h) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{width:${w}px;height:${h}px}</style></head><body>${svg}</body></html>`;
}
export const CSS2 = `
.absorb>.iso-top,.absorb>.iso-fill{fill:#2C3440}.absorb>.iso-shade{fill:#1F262F}
.cu{stroke:#D07A3A !important;stroke-width:1.1px !important}
.tile{stroke:#D9DEE3 !important}
.tank>.iso-top{fill:#FFFFFF}
`;
export const CSS3 = `
.hot .tb-body{fill:#F08A3C}.hot .tb-shine{fill:#F7B27A}.hot .tb-shade{fill:#C9651F}
.cold .tb-body{fill:#7FB2E0}.cold .tb-shine{fill:#B5D4F0}.cold .tb-shade{fill:#4F86BC}
.steam .tb-body{fill:#E9E5DC}
`;

// ---------- 덱용 공통 도우미 (lesson-slides) ----------
import { writeFileSync, mkdirSync } from "node:fs";
export const PALETTE = CSS + CSS2 + CSS3 + `
.glass>.iso-top,.glass>.iso-fill{fill:#E3F0F6;fill-opacity:.75}.glass>.iso-shade{fill:#CFE3EE;fill-opacity:.75}
.navy>.iso-top{fill:#3A4E66}.navy>.iso-fill{fill:#2A3B4F}.navy>.iso-shade{fill:#22303F}
.leaf>.iso-top,.leaf>.iso-fill{fill:#9CC48A}.leaf>.iso-shade{fill:#7FAE6C}
.water>.iso-top,.water>.iso-fill{fill:#BFDDF2}.water>.iso-shade{fill:#9CC6E6}
.warm>.iso-top,.warm>.iso-fill,.warm>.iso-shade{fill:#FFD98A}
.sand>.iso-top,.sand>.iso-fill{fill:#EFE6D2}
.steel>.iso-top{fill:#F0F2F4}.steel>.iso-shade{fill:#D5DAE0}.ok{fill:#3BB273}
.tire>.iso-top,.tire>.iso-fill,.tire>.iso-shade{fill:#2B3138}
.body>.iso-top{fill:#F4F6F8}.body>.iso-fill{fill:#E3E8EE}.body>.iso-shade{fill:#C9D1DA}
.glassd>.iso-top,.glassd>.iso-fill{fill:#4E6A88}.glassd>.iso-shade{fill:#3B5470}
.stone>.iso-top,.stone>.iso-fill{fill:#C9C3B6}.stone>.iso-shade{fill:#ADA697}
.stone2>.iso-top,.stone2>.iso-fill{fill:#DCD6CA}.stone2>.iso-shade{fill:#BDB6A8}
.honey>.iso-top{fill:#F6C760}.honey>.iso-fill{fill:#EDB342}.honey>.iso-shade{fill:#D49A2A}
.brick>.iso-top{fill:#E9DDCB}.brick>.iso-fill{fill:#D9C7AE}.brick>.iso-shade{fill:#C3AE92}
.red>.iso-top,.red>.iso-fill{fill:#D8452F}.red>.iso-shade{fill:#B5361F}
.lens>.iso-top{fill:#9CC6E6}.lens>.iso-fill{fill:#7FB2E0}.lens>.iso-shade{fill:#5E95C8}
.wood>.iso-top{fill:#D9A86C}.wood>.iso-fill{fill:#C99558}.wood>.iso-shade{fill:#A97A43}
.wood .tb-body{fill:#C99558}.wood .tb-shine{fill:#E2BB86}.wood .tb-shade{fill:#9A6C38}
.cord .tb-body{fill:#8A6A45}.cord .tb-shine{fill:#B08D63}.cord .tb-shade{fill:#5E4528}
.red .tb-body{fill:#D8452F}.red .tb-shine{fill:#EE7A62}.red .tb-shade{fill:#A8301C}
.navy .tb-body{fill:#2A3B4F}.navy .tb-shine{fill:#4C6580}.navy .tb-shade{fill:#1A2633}
.steel .tb-body,.steelT .tb-body{fill:#DDE2E8}.steel .tb-shine,.steelT .tb-shine{fill:#FFFFFF}.steel .tb-shade,.steelT .tb-shade{fill:#AEB7C1}
.hotT .tb-body{fill:#F08A3C}.hotT .tb-shine{fill:#F7B27A}.hotT .tb-shade{fill:#C9651F}
.leafT .tb-body{fill:#7FAE6C}.leafT .tb-shine{fill:#A8D095}.leafT .tb-shade{fill:#5C8A4B}
.cable .tb-body{fill:#8FA0B2}.cable .tb-shine{fill:#C8D2DC}.cable .tb-shade{fill:#6B7C8E}
.skin>.iso-top,.skin>.iso-fill{fill:#F6D2B4}.skin>.iso-shade{fill:#E2B08C}
.hair>.iso-top,.hair>.iso-fill{fill:#3A3330}.hair>.iso-shade{fill:#26211F}
.paper>.iso-top,.paper>.iso-fill{fill:#FBF8F1}.paper>.iso-shade{fill:#E6E0D3}
.gold>.iso-top{fill:#F8D46A}.gold>.iso-fill{fill:#EDBE45}.gold>.iso-shade{fill:#C99A26}
.bill>.iso-top{fill:#BFE0C2}.bill>.iso-fill{fill:#A6CFA9}.bill>.iso-shade{fill:#86B58A}
.board>.iso-top,.board>.iso-fill,.board>.iso-shade{fill:#1E2A36}
.chalk>.iso-top,.chalk>.iso-fill,.chalk>.iso-shade{fill:#3F6B55}
.beige>.iso-top{fill:#EEE8DA}.beige>.iso-fill{fill:#E2DAC8}.beige>.iso-shade{fill:#C9BFA9}
.grassd>.iso-top,.grassd>.iso-fill{fill:#8DBF74}.grassd>.iso-shade{fill:#6FA35A}
.soil>.iso-top,.soil>.iso-fill,.soil>.iso-shade{fill:#7A5A3E}`;
export const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
export const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// 8 corners of a bounding box → fitProjection가 화면을 꽉 채우게
export function corners8([a, b]) { const o = []; for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) o.push([x, y, z]); return o; }
// 그리기 도구 한 벌: box, cyl, prism, tube, halo, module(기울어진 태양 전지판) …
export function tools(P, out) {
  const base = scene(P);
  const tube = (pts, r, cls = "", tone = "hi") => { for (const pc of T.tubePieces(pts, r, P)) out.push(`<g class="${cls}">${T.tubeSvg(pc, { tone })}</g>`); };
  const halo = (plan, z = 0, opacity) => out.push(`<path class="iso-halo" d="${k.haloOf(plan, z, 1, P)}"${opacity ? ` style="opacity:${opacity}"` : ""}/>`);
  const module = (o, t, MW, ML, rows = 6, cols = 4, TH = 1.6) => {
    const U = [0, -Math.cos(t), Math.sin(t)], V = [0, Math.sin(t), Math.cos(t)], A = [1, 0, 0];
    out.push(base.prism(o, A, U, V, [[0, 0], [ML, 0], [ML, TH], [0, TH]], MW, { tone: "hi", className: "pv" }));
    const top = (s, u) => base.at(add(add(add(o, A, s), U, u), V, TH + 0.05));
    let g = ""; for (let c = 1; c < cols; c++) g += k.pathOf([top(c * MW / cols, 0.8), top(c * MW / cols, ML - 0.8)]);
    for (let r = 1; r < rows; r++) g += k.pathOf([top(0.8, r * ML / rows), top(MW - 0.8, r * ML / rows)]);
    out.push(`<path class="iso-line pvl" data-tone="lo" d="${g}" style="stroke-width:.5px"/>`);
    out.push(base.L(k.pathOf([top(0.8, 0.8), top(MW - 0.8, 0.8), top(MW - 0.8, ML - 0.8), top(0.8, ML - 0.8)], true), { tone: "faint" }));
    out.push(`<path d="${k.pathOf([top(MW * 0.55, ML * 0.1), top(MW * 0.75, ML * 0.1), top(MW * 0.45, ML * 0.9), top(MW * 0.25, ML * 0.9)], true)}" fill="#fff" opacity=".12"/>`);
    return { U, V, A, top, back: add(o, U, ML) };
  };
  return { ...base, tube, halo, module, P };
}
export function svgOf({ W, H, label, body, extraCss = "" }) {
  return k.figureSvg({ width: W, height: H, label, body, standalone: "light" }).replace("</style>", PALETTE + extraCss + "</style>");
}
// 장면 그림 저장: out/<name>.html (2배 크기) + out/<name>.json (번호 자리, 그림 좌표 W×H)
export function saveFigure(name, { W, H, label, body, spots, extraCss }) {
  mkdirSync("out", { recursive: true });
  writeFileSync(`out/${name}.html`, page(svgOf({ W, H, label, body, extraCss }), W * 2, H * 2));
  writeFileSync(`out/${name}.json`, JSON.stringify({ W, H, spots }));
}
// 아이콘: 360×260 캔버스, 상자 범위(bounds)에 맞춰 크게
export function icon(name, bounds, draw, { pad = 22, az = 45, defs = "" } = {}) {
  const W = 360, H = 260;
  const P = k.fitProjection(corners8(bounds), W, H, { pad, azimuth: az });
  const out = [];
  draw(tools(P, out), out);
  mkdirSync("out", { recursive: true });
  writeFileSync(`out/ic-${name}.html`, page(svgOf({ W, H, label: name, body: [defs, ...out] }), W * 2, H * 2));
}
