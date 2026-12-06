# 예시 덱 그림 만들기 (anatomy 스킬)

이 폴더의 스크립트로 `solar-1/img/` 의 그림을 다시 만든다. anatomy 스킬(github.com/wheresryan22/anatomy)이 필요하다.

```
ANATOMY=~/.claude/skills/anatomy node pv.mjs       # 지붕 태양광 → pv.html, pv.json(번호 위치)
ANATOMY=~/.claude/skills/anatomy node heater.mjs   # 태양열 온수기(욕실 단면)
ANATOMY=~/.claude/skills/anatomy node tower.mjs    # 탑형 태양열 발전소
ANATOMY=~/.claude/skills/anatomy node icons.mjs    # 아이콘 17개 → ic/*.html
```

만든 html을 크롬으로 2배 크기 PNG로 찍은 뒤(투명 배경), 슬라이드에 그림으로 올린다. `*.json`의 `spots`는 그림 위 번호(①②③④)를 놓을 자리(그림 좌표 900×640 기준)다.

- 색: `common.mjs`의 CSS가 anatomy 밝은 테마를 덱 색(남색 선, 크림 바탕)으로 바꾼다. 태양 전지는 남색, 데운 물 관은 주황, 찬물은 파랑.
