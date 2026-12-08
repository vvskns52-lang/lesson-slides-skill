// kit: 저장소의 lesson-slides/assets/anatomy/kit 사본을 쓴다(따로 설치 필요 없음). 새 kit: ANATOMY=설치경로
import { pathToFileURL, fileURLToPath } from "node:url";
const ROOT = process.env.ANATOMY ? `${process.env.ANATOMY}/kit` : fileURLToPath(new URL("../../../lesson-slides/assets/anatomy/kit", import.meta.url));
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
