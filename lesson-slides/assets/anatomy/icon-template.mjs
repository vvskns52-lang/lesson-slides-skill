// 아이콘 틀 — 퀴즈·숙제·흐름 장의 작은 입체 그림. 단순 도형 아이콘 대신 이것을 쓴다.
// 한 덱의 아이콘은 같은 각도(45°), 같은 색, 같은 크기 틀(360×260)로 맞춘다.
import { k, G, icon, add } from "./common.mjs";
// icon(이름, [[최소x,y,z],[최대x,y,z]], (도구) => { 그리기 })
icon("calculator", [[-30, -40, 0], [30, 40, 6]], ({ box, halo, path }, out) => {
  halo({ x: -30, y: -40, w: 60, d: 80, r: 6 });
  out.push(box(-30, -40, 0, 60, 80, 5, { tone: "hi", className: "navy" }, 6, 1));
  out.push(box(-24, -34, 5, 48, 10, 0.8, { tone: "hi", className: "pv" }, 1, 0.2));    // 태양 전지 띠
  out.push(box(-24, -20, 5, 48, 14, 0.8, { tone: "hi", className: "win" }, 1, 0.2));   // 화면
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) out.push(box(-24 + c * 12.4, -1 + r * 9, 5, 9.6, 6.6, 1.4, { tone: "hi", className: c === 3 ? "hot" : "" }, 1.2, 0.3));
});
icon("module", [[-30, -30, 0], [30, 20, 40]], ({ box, halo, module }, out) => {
  halo({ x: -28, y: -26, w: 56, d: 46, r: 4 });
  const t = 30 * Math.PI / 180, o = [-28, 16, 8];
  const back = add(o, [0, -Math.cos(t), Math.sin(t)], 46);
  for (const x of [-22, 22]) { out.push(box(x - 1.3, back[1], 0, 2.6, 2.6, back[2] - 1, { tone: "mid" }, 0.3, 0)); out.push(box(x - 1.3, o[1] - 3, 0, 2.6, 2.6, 8, { tone: "mid" }, 0.3, 0)); }
  module(o, t, 56, 46, 10, 6, 2);
});
