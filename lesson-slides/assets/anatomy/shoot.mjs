// out/*.html 을 투명 배경 PNG로 찍는다 (2배 크기). 사용: node shoot.mjs [out 폴더]
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
// playwright: 프로젝트에 설치돼 있으면 그대로, 전역 설치면 NODE_PATH=$(npm root -g) 로 실행
let chromium;
try { ({ chromium } = await import("playwright")); } catch { ({ chromium } = createRequire(import.meta.url)("playwright")); }
const dir = resolve(process.argv[2] || "out");
const b = await chromium.launch();
for (const f of readdirSync(dir).filter((f) => f.endsWith(".html"))) {
  const p = await b.newPage();
  await p.goto(pathToFileURL(`${dir}/${f}`).href);
  const box = await p.evaluate(() => { const s = document.querySelector("svg").getBoundingClientRect(); return { w: Math.ceil(s.width), h: Math.ceil(s.height) }; });
  await p.setViewportSize({ width: box.w, height: box.h });
  await p.screenshot({ path: `${dir}/${f.replace(".html", ".png")}`, omitBackground: true });
  await p.close();
  console.log("찍음", f);
}
await b.close();
