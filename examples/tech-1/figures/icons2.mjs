import { k, G, icon, add } from "./common.mjs";
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
// 배 (물 위에 뜬 화물선)
icon("ship", [[-46, -18, -4], [46, 18, 40]], ({ box, S, P, halo, at, cyl }, out) => {
  out.push(box(-46, -18, -4, 92, 36, 4, { tone: "lo", className: "water" }, 10, 0));
  // 선체: 아래가 좁은 단면을 x 방향으로
  const hull = [[-12, 0], [12, 0], [15, 10], [-15, 10]];
  out.push(S(G.prismOf(G.frameOf([-36, 0, -2], X, Y, Z), hull, 0, 70, P), { tone: "hi", className: "red" }));
  out.push(S(G.prismOf(G.frameOf([34, 0, -2], X, Y, Z), [[-12, 0], [12, 0], [15, 10], [-15, 10]], 0, 6, P), { tone: "hi", className: "red" }));
  out.push(box(-36, -15, 8, 76, 30, 1.2, { tone: "hi", className: "body" }, 1, 0.2));
  // 컨테이너
  const C = ["hot", "lens", "leaf", "navy", "hot", "lens"];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) out.push(box(-28 + i * 16, -12 + j * 12, 9.2, 14, 11, 8, { tone: "hi", className: C[i * 2 + j] }, 0.4, 0.2));
  out.push(box(22, -10, 9.2, 12, 20, 18, { tone: "hi", className: "body" }, 1, 0.3));
  for (let i = 0; i < 3; i++) out.push(box(34.05, -7 + i * 6, 22, 0.4, 4, 3, { tone: "hi", className: "glassd" }, 0.2, 0));
  out.push(cyl(28, 0, 2, 27, 8, { tone: "hi", className: "navy" }, 16));
  // 물결선
  const w = [[-44, 14], [-20, 16], [4, 14], [44, 16]].map(([x, y]) => at([x, y, 0.1]));
  out.push(`<path d="M${w.map(p => p.join(" ")).join(" L")}" stroke="#5E95C8" stroke-width="1.6" fill="none"/>`);
});
// 엘리베이터가 있는 고층 건물
icon("elevator", [[-26, -20, 0], [26, 20, 96]], ({ box, halo, at, L }, out) => {
  halo({ x: -26, y: -20, w: 52, d: 40, r: 3 });
  out.push(box(-24, -18, 0, 48, 36, 92, { tone: "hi", className: "glass" }, 1, 0.4));
  for (let z = 8; z < 90; z += 8) out.push(L(k.pathOf([at([-24, 18.05, z]), at([24, 18.05, z])]), { tone: "faint" }));
  for (let z = 8; z < 90; z += 8) out.push(L(k.pathOf([at([24.05, -18, z]), at([24.05, 18, z])]), { tone: "faint" }));
  // 바깥 유리 엘리베이터 통로
  out.push(box(-8, 18, 0, 14, 4, 92, { tone: "hi", className: "steel" }, 0.6, 0.2));
  out.push(box(-6, 22, 46, 10, 6, 12, { tone: "hi", className: "hot" }, 0.8, 0.3));
  out.push(box(-25, -19, 92, 50, 38, 3, { tone: "hi", className: "navy" }, 1, 0.3));
  // 아래 작은 집(옛 건물 높이)
});
