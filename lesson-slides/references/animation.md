# 클릭 등장과 단계별 원리 장면 만들기

## 덱 방식 두 가지

Claude 슬라이드 덱은 두 방식이 있다. `project/deck.json`을 먼저 보고 맞는 쪽을 쓴다.

- **새 덱(`format` 키가 있음, `project/deck.css` 사용):** 클릭 등장은 `class="fragment"`. 모양은 `project/deck.css`에 쓴다.
  - `.fragment { opacity:0; transform:translateY(24px); transition:opacity .4s, transform .4s }`
  - `.fragment.visible { opacity:1; transform:translateY(0) }`
  - 같은 클릭에 함께 나올 것은 `data-fragment-index`를 같은 번호로. 번호가 없으면 문서 순서대로 하나씩.
  - 장에 들어올 때 저절로 나오는 움직임은 `@keyframes` + `animation`(끝 모습을 기본 규칙으로, 시작을 `from`에). 차례로 나오게 하려면 `animation-delay:calc(var(--i) * 120ms)`와 `style="--i:1"`.
- **예전 덱(`format` 키 없음, 인라인 스타일):** 클릭 등장은 위치를 고정한(position:absolute) 자식에 `data-build-in="rise N"`(fade·pop 등). 흐름 속 요소에는 안 된다. 이 덱에 `format`을 새로 넣지 않는다.

`scripts/bundle.py`는 두 방식 모두 HTML 묶음에서 그대로 재생한다.

## 움직이는 그림

- 정지 그림·도식은 인라인 `<svg aria-label>`(52KB 이하, `<text>` 대신 위에 `<p>` 글자). 덱 색만 쓴다.
- 장면 전체가 움직이는 그림은 `<x-embed>`: 슬라이드의 직계 자식, 위치 고정, 장당 8개 이하, 16KB 이하. 안은 작은 웹 페이지라 `<style>`(keyframes)과 `<svg>`를 둔다. 덱 글꼴은 안 들어가니 `"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif`, 24px 이상.
- 이모지·특수 기호는 기기마다 안 보일 수 있으니 선으로 그리거나 `<x-icon>`을 쓴다.

## 단계별 원리 장면

- 새 덱: 단계 카드를 가로로 놓고 1단계만 처음부터 보이게, 2단계부터 `fragment`. 카드마다 번호 동그라미 + 단계 이름 + 한 줄 설명.
- 그림이 단계마다 바뀌어야 하면 장면을 같은 자리에 겹쳐 두고(배경을 불투명하게) 2단계 장면부터 `fragment`로 위에 덮는다. 예전 덱이면 k단계 장면은 `fade k-1`, k단계 카드는 `rise k-1`.
- 장면마다 그 단계에서 일어나는 일만 짧게 보여 준다(자르기, 끼우기, 합쳐지기, 분열 1→2→4, 자라기 등). 장면 아래에 "③ 잘라 낸 DNA를 틈에 끼워요"처럼 단계 문장을 넣는다.
- 노트에 "편집 화면에서는 마지막 단계 그림이 보인다"고 적는다.

## SVG 애니메이션에서 실제로 겪은 문제

- CSS 애니메이션 transform은 SVG `transform` 속성을 덮어쓴다. **바깥 g에 위치(transform 속성), 안쪽 g에 애니메이션**으로 나눈다. 회전·확대는 `transform-box:fill-box; transform-origin:center`(아래에서 자라기는 `50% 100%`).
- CSS `transform-origin`과 SVG `rotate(a cx cy)`를 같은 요소에 함께 쓰지 않는다(위치가 두 번 밀린다).
- 늦게 시작하는 요소는 `both` 때문에 시작 전에도 첫 장면이 보인다. 처음에 안 보여야 하면 0% 장면을 `opacity:0`으로.
- embed 크기를 줄이면 안의 `<svg width height>`도 같이 줄인다(viewBox는 그대로). 안 그러면 그림이 잘린다.
- 그림이 embed 가장자리에 닿으면 잘려 보이니 viewBox에 여백을 둔다.
- `.card p` 같은 규칙은 카드 안 `<p class="num">`에도 걸리고 `.num`보다 세서 색·크기가 사라진다. `.card .num`처럼 써 준다.

## 확인

- embed만 따로 열어 시간 두세 지점(예: 1.2초, 3.2초, 5.2초)을 찍어 움직임이 맞는지 본다.
- 슬라이드 전체는 렌더해서 겹침과 잘림을 본다. 클릭 등장은 모두 보이게 한 상태로도 찍어 본다.
