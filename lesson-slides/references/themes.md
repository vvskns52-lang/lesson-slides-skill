# 바탕 테마 3가지

한 덱의 모든 색은 deck.css 맨 위 **테마 블록**에서만 정한다. 장의 HTML에는 색 값을 쓰지 않고 `var(--bg)`·`var(--card)`·`var(--ink)`·`var(--sub)`·`var(--mute)`·`var(--line)`·`var(--kick)`·`var(--blue)`와 주황 `#F08A3C`만 쓴다. 테마를 바꾸고 싶으면 이 블록만 바꿔 다시 올리면 덱 전체가 같이 바뀐다.

| 테마 | 바탕 | 상자 | 어울리는 때 |
|---|---|---|---|
| `light` | 모든 장 아이보리 | 흰색 | 밝은 교실, 인쇄·PDF로 나눠 줄 때 |
| `bookend` (기본) | 본문 아이보리, 표지·골든벨·정리(`.book`)만 남색 | 본문 흰색, 남색 장은 진한 남색 | 시작과 끝을 또렷하게, 본문은 밝게 |
| `dark` | 모든 장 남색 | 진한 남색 | 어두운 교실, 빔 대비가 약할 때 |

**어느 테마든:** 상자 색은 한 가지. 강조할 상자는 같은 색에 왼쪽 주황 줄(`.em { box-shadow: inset 8px 0 0 #F08A3C }`). 정답 칩 강조(`.chip.em`)는 주황 테두리. 출구 질문 카드처럼 꼭 눈에 띄어야 하는 것 하나만 주황 바탕.

## 테마 블록 (셋 중 하나를 deck.css 맨 위에)

```css
/* light */
section, section.alt, section.book { --bg:#F5F3EE; --ink:#1C2B3A; --sub:#46515C; --mute:#6B7076; --card:#FFFFFF; --line:#E2DDD2; --band:#F0ECE4; --kick:#B04E15; --em-bg:#FFFFFF; --em-line:#E2DDD2; --blue:#2E6FA7; }

/* bookend (기본) */
section, section.alt { --bg:#F5F3EE; --ink:#1C2B3A; --sub:#46515C; --mute:#6B7076; --card:#FFFFFF; --line:#E2DDD2; --band:#F0ECE4; --kick:#B04E15; --em-bg:#FFFFFF; --em-line:#E2DDD2; --blue:#2E6FA7; }
section.book { --bg:#1C2B3A; --ink:#F5F3EE; --sub:#BCC6CF; --mute:#8FA0B2; --card:#26384A; --line:#3A4C5E; --band:#22334A; --kick:#F08A3C; --em-bg:#26384A; --em-line:#3A4C5E; --blue:#8DBBE6; }

/* dark */
section, section.alt, section.book { --bg:#1C2B3A; --ink:#F5F3EE; --sub:#BCC6CF; --mute:#8FA0B2; --card:#26384A; --line:#3A4C5E; --band:#22334A; --kick:#F08A3C; --em-bg:#26384A; --em-line:#3A4C5E; --blue:#8DBBE6; }
```

그다음 공통 규칙은 변수만 쓴다. 예: `section { background: var(--bg); color: var(--ink); }`, `.cd { background: var(--card); border: 1px solid var(--line); }`, `.cd .t { color: var(--sub); }`. 완성된 deck.css는 GitHub 저장소 `examples/solar-1/project/deck.css`.

## 장에 붙이는 클래스

- 표지, 마무리 게임(골든벨), 정리 장: `<section class="book">` — bookend 테마일 때만 남색이 된다.
- 그 밖의 장: 클래스 없이. (`alt`는 예전 덱 호환용이며 테마에서 같은 바탕으로 맞춘다.)
- 강조 상자: `class="cd em"`, `class="hs em"`, `class="chip em"`.

## 사용자가 바꿔 달라고 하면

"어둡게 바꿔 줘", "남색 장 없애 줘" → 테마 블록만 바꿔 deck.css를 다시 올린다. 장 파일은 건드리지 않는다. 바꾼 뒤 표지·본문·골든벨 세 장을 찍어 글자 대비를 확인한다(남색 바탕의 파랑 글자는 `--blue`가 밝은 파랑으로 바뀌는지).
