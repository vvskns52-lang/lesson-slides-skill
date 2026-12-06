// 장면 그림 틀 — 복사해서 '물체'만 바꿔 그린다. 실행: ANATOMY=<anatomy 폴더> node my-scene.mjs
// 순서: 뒤(화면 위쪽) → 앞(화면 아래쪽), 아래 → 위. 카메라는 +x+y 쪽에서 내려다보므로
//       x가 큰 면(오른쪽)과 y가 큰 면(왼쪽 앞)이 보인다. 단면(잘라 보기)은 그 두 면의 벽을 낮추거나 없앤다.
import { k, G, T, tools, saveFigure, add, norm, cross } from "./common.mjs";
const W = 900, H = 640;                                  // 그림 좌표. PNG는 2배(1800×1280)로 찍힌다
const GROUND = { x: -130, y: -95, w: 250, d: 175, r: 10 }; // 받침판(잔디·모래·물)
const P = k.fitProjection([...k.boxCorners(GROUND, -10, 0), [-110, -70, 120]], W, H, { pad: 30, azimuth: 45 });
const out = [];
const { box, cyl, prism, tube, halo, module, L, D, at, path, S } = tools(P, out);

// 1) 받침판
halo(GROUND, -10);
out.push(box(GROUND.x, GROUND.y, -10, GROUND.w, GROUND.d, 10, { tone: "mid" }, 10, 1));
out.push(S(k.slabOf(k.insetPlan(GROUND, 6), 0, 0.5, P, 8), { tone: "lo", className: "grass", crease: "none" }));

// 2) 주인공 물체 — 실물의 특징 부품을 40개 이상: 틀, 나사, 받침, 관, 이음새, 창, 손잡이 …
out.push(box(-100, -60, 0.5, 120, 100, 60, { tone: "hi" }, 0.5, 0.6));          // 예: 집 몸체
module([-95, 20, 66], 25 * Math.PI / 180, 36, 34);                            // 예: 지붕 태양 전지판
tube([[20, -10, 50], [20, -10, 20]], 1.4, "hot");                              // 예: 데운 물 관(주황) · "cold" 파랑

// 3) 햇빛(점선) — 화면 왼쪽 위에서 물체로
const p = at([-60, 0, 80]); out.push(`<path class="ray" d="M${p[0] - 140} ${p[1] - 180} L${p[0]} ${p[1]}"/>`);

// 4) 번호 자리: 슬라이드에서 ①~④를 얹을 곳 (부품 바로 위쪽)
const spots = { one: at([-60, 0, 80]), two: at([20, -10, 55]) };
saveFigure("my-scene", { W, H, label: "그림 설명 한 줄(화면 읽기용)", body: out, spots });
