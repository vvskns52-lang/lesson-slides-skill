# anatomy 그림 도구 (lesson-slides)

수업 슬라이드의 **원리 장면 그림(2~3개)** 과 **퀴즈·흐름 아이콘**을 anatomy kit로 덱 색에 맞춰 그리는 틀이다. kit 3개(`kit/iso-kit.mjs`·`lathe.mjs`·`tube.mjs`, github.com/wheresryan22/anatomy, MIT)가 함께 들어 있어 anatomy 스킬을 따로 설치하지 않아도 된다. Node 20 이상, Playwright(크롬), Python Pillow가 필요하다.

| 파일 | 하는 일 |
|---|---|
| `kit/` | anatomy kit 사본 3개와 라이선스 |
| `common.mjs` | kit 불러오기(기본은 `kit/` 사본, `ANATOMY` 환경 변수를 주면 설치한 anatomy 스킬의 kit), **덱 색 CSS**(남색 선·크림 바탕·태양 전지 남색·데운 물 주황·찬물 파랑·잔디·유리·물 …), 그리기 도구(`tools`), 장면 저장(`saveFigure`: 그림 + 번호 자리), 아이콘 틀(`icon`) |
| `scene-template.mjs` | 장면 그림 틀. 복사해서 물체만 바꾼다 |
| `icon-template.mjs` | 아이콘 틀(계산기·모듈 예) |
| `example-pv.mjs` · `example-heater.mjs` · `example-tower.mjs` · `example-icons.mjs` | 완성 예시(태양광 지붕, 태양열 온수기 욕실 단면, 탑형 태양열 발전소, 아이콘 17개) |
| `example-icons-tech.mjs` | 생활 물건 아이콘 28개(표지용 돌도끼·유선 전화·스마트폰, 자원 8가지, 스마트워치·구명조끼, 드론·경기장, 칠판·볼록 모니터·전자 칠판 …). `node example-icons-tech.mjs axe,landline`처럼 이름을 주면 그것만 그린다 |
| `shoot.mjs` | `out/*.html` → 투명 배경 2배 PNG |
| `finish.py` | 여백 자르기 → `out/final/*.webp`, 번호 자리를 잘린 그림 비율로 → `out/final/spots.json`, 검사 시트 → `out/final/contact.png` |

## 순서

```
cp -r assets/anatomy ./figs && cd figs
cp scene-template.mjs my-scene.mjs        # 물체를 그린다
node my-scene.mjs                          # kit는 kit/ 사본을 씀
node shoot.mjs && python finish.py        # 찍고 자르고 검사 시트
```

`out/final/contact.png`를 **반드시 열어 본다**(references/infographic-3d.md의 "확인" 목록). 고칠 곳이 없을 때까지 그리기 → 찍기 → 보기를 되풀이한다.

## 슬라이드에 넣기

webp를 슬라이드 그림(에셋)으로 올리고, 번호는 `spots.json` 비율로 얹는다(그림 폭 w, 높이 h일 때 `left = fx·w − 28`, `top = fy·h − 28`):

```html
<div style="position:relative;width:860px;height:<h>px;flex:none">
  <img src="/_blob/<id>" style="width:100%;height:auto">
  <p class="spot" style="left:<fx·860−28>px;top:<fy·h−28>px">1</p> …
</div>
```

`.spot`(주황 동그라미 번호)과 오른쪽 번호 카드 `.hs`는 references/example-lesson.md의 두 번째 예시 deck.css를 쓴다.
