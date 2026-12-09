# lesson-slides · 수업 슬라이드 Claude 스킬

교과서·교사용 지도서 PDF나 수업 주제를 주면 **45분 한 차시 수업 슬라이드**를 만들어 주는 Claude 스킬입니다.
중학교 기술·가정 교사가 실제 수업에 쓰면서 다듬었습니다.

## 무엇을 해 주나요

- **차시별 45분 흐름:** 도입(표지·목표·생각 열기) → 전개 1~3 → 정리(요약·출구 질문), 16~20장
- **표지 모션 인트로:** 단원 핵심 사물(입체 그림)이 사방에서 날아와 모이고, 장면이 비키며 제목이 들어오는 5초짜리 움직임
- **그림은 직접 그리기:** 교과서 만화·사진도 입체 그림으로 다시 그리고, 개념 장·확인 퀴즈 장은 항목마다 그림을 둠
- **몸동작 없는 진행:** 일어서기·팔로 O/X 대신 함께 외치기·손가락 번호·공책에 쓰기, 초성 퀴즈 대신 힌트 퀴즈
- **교과서 그림 + 3D 인포그래픽:** 구조·과정·층·비교 그림은 실물을 닮은 입체 그림으로 다시 그림 (예: 태양 전지 셀 → 모듈 → 어레이). 스킬 안에 함께 넣은 [anatomy](https://github.com/wheresryan22/anatomy) kit로 부품 수십 개짜리 실물형 그림을 그림(따로 설치 필요 없음)
- **단계별 원리 장면:** 클릭할 때마다 한 단계씩
- **점수 없는 퀴즈:** 2~3장마다 O/X·분류·상황 퀴즈, 손 들기와 손가락 번호로 진행
- **지어내지 않기:** 통계·인용을 만들지 않고, 확인하지 못한 영상은 넣지 않음
- **HTML 파일 하나로 묶기:** 여러 차시를 인터넷·로그인 없이 전자칠판에서 바로 여는 파일로 (`scripts/bundle.py`)

## 설치

1. 이 저장소의 **`lesson-slides.zip`** 을 내려받습니다(압축은 풀지 않아도 돼요).
2. Claude → **사용자 지정(Customize) → 스킬(Skills) → +** 에서 zip을 올립니다. ("파일 만들기·편집" 기능이 켜져 있어야 해요)
3. "교과서 216~219쪽으로 태양광과 태양열 수업 슬라이드 만들어 줘"처럼 요청합니다.

### 입체 그림: anatomy kit 포함

입체 그림 도구인 [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy)(MIT)의 kit 3개(`iso-kit`·`lathe`·`tube`)를 두 스킬 안에 함께 넣었습니다. **anatomy를 따로 설치하지 않아도 됩니다.** 원작자 라이선스는 `kit/LICENSE-anatomy.txt`에 있습니다.

스킬 안 `lesson-slides/assets/anatomy/`에 덱 색에 맞춘 그림 틀(장면·아이콘), 찍기·자르기·번호 자리 도구, 완성 예시(장면 4개, 생활 물건 아이콘 45개)가 들어 있어서, 새 덱은 이것을 복사해 물체만 바꿔 그리면 됩니다. 원리 장면 2~3개와 퀴즈 아이콘을 모두 이 방식으로 그리고, 단순 도형 아이콘은 쓰지 않습니다.

그림은 Node.js와 크롬으로 만들고 검사하므로, 코드 실행이 되는 환경(Claude Code, Cowork, 코드 실행이 켜진 Claude 앱)에서 씁니다.

### 함께 쓰면 좋은 스킬: impeccable

슬라이드 디자인(색·글꼴·배치)을 점검하고 다듬을 때 [pbakaus/impeccable](https://github.com/pbakaus/impeccable)(Apache 2.0)을 함께 쓰면 좋습니다. 화면 디자인 전문 스킬로, 결과물을 실제로 찍어 보고 고칩니다.

- 설치: Claude Code `npx skills add pbakaus/impeccable` · Claude 앱은 저장소의 `impeccable` 스킬 폴더를 ZIP으로 올리기
- 이렇게 씁니다
  - **새 덱 디자인을 정할 때:** "impeccable로 이 덱의 색과 글꼴을 정해 줘" — 0장(내 수업 방식)과 4장(디자인 기본값)을 바꿀 때
  - **다 만든 뒤 점검:** `critique`(보기 좋은지 평가), `audit`(글자 크기·대비·접근성), `polish`(마지막 다듬기)
  - **밋밋하거나 너무 요란할 때:** `bolder` / `quieter`, 간격·위계가 어수선하면 `layout`, 글꼴 위계는 `typeset`
- 지킬 것: 교실 빔 기준(글자 24px 이상, 맨 뒷자리에서 읽히는 대비)과 이 스킬의 덱 색(남색·주황·크림)을 브리프로 먼저 알려 줍니다. impeccable은 브리프를 우선하므로 수업용 규칙이 유지됩니다.

## 내 수업에 맞게 고치기

`lesson-slides/SKILL.md`의 **0장 "내 수업 방식"** 만 고치면 됩니다. 모둠 활동 여부, 퀴즈 진행 방식, 퀴즈 소재 같은 것이 여기 있어요.
다른 과목이라면 Claude에게 "이 스킬을 ○○ 과목에 맞게 고쳐 줘"라고 요청해 보세요.

## 예시

`examples/` 에 두 개가 있습니다. 내려받아 크롬·엣지로 열면 바로 수업할 수 있어요.

**대표 예시: 수송 수단과 운송 1차시 (18장)** — 실제 수업에 쓰는 덱
- `examples/수송_1차시_수업슬라이드.html` — 묶음 파일
- `examples/transport-1/` — Claude 슬라이드 원본 (`project/deck.json`, `slides/*.html`)
- `examples/bundle-transport.json` — 묶음 파일 설정
- 12장 '모둠 퀴즈'는 이 선생님의 실제 수업 방식이라 그대로 두었습니다. 스킬 0장 규칙(모둠 없음)과 다릅니다.

**두 번째 예시: 태양광과 태양열 1차시 (15장)** — 대표 예시의 틀로 새로 만든 덱
- `examples/태양광과태양열_1차시_수업슬라이드.html` — 묶음 파일
- `examples/solar-1/` — Claude 슬라이드 원본 (`project/deck.json`, `deck.css`, `slides/*.html`)
- `examples/bundle.json` — 묶음 파일 설정 (`python lesson-slides/scripts/bundle.py examples/bundle.json`)

**세 번째 예시: 기술의 의미와 특성 1차시 (16장)** — 표지 모션 2판, 그림 28개를 새로 그린 덱
- `examples/기술의의미와특성_1차시_수업슬라이드.html` — 묶음 파일
- `examples/tech-1/` — Claude 슬라이드 원본과 그림 스크립트(`figures/`)
- `examples/bundle-tech.json` — 묶음 파일 설정

## 폴더 구조

```
lesson-slides/
├── SKILL.md                    스킬 본문
├── references/                 자세한 방법 (필요할 때만 읽음)
│   ├── example-lesson.md       완성 예시 장 구성표
│   ├── intro-motion.md         표지 모션 인트로
│   ├── infographic-3d.md       교과서 그림 → 3D 인포그래픽
│   ├── animation.md            클릭 등장·원리 장면
│   ├── textbook-images.md      교과서 PDF 그림 자르기
│   └── bundle-html.md          HTML 하나로 묶기
├── assets/                     바로 고쳐 쓰는 견본 (cover-motion: 표지 모션, anatomy: 입체 그림 도구)
└── scripts/                    묶기 스크립트·재생 화면·3D 그림 도우미
```

## 주의

- 교과서 그림·사진은 교과서 저작권을 따릅니다. 수업 밖으로 공개할 때는 출처를 밝히고 학교·출판사 지침을 확인하세요.
- 스킬은 AI가 그대로 따르는 설명서입니다. 남이 만든 스킬은 등록 전에 내용을 한 번 읽어 보세요.
