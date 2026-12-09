# -*- coding: utf-8 -*-
"""
여러 차시의 Claude 슬라이드를 인터넷 없이 여는 HTML 파일 하나로 묶고, 묶기 전에 기본 규칙을 검사한다.

사용법:  python bundle.py bundle.json

bundle.json 예시
{
  "title": "친환경 에너지 자원 (1~3차시 수업 슬라이드)",      # 브라우저 탭 제목
  "sub": "중학교 기술·가정 ① · Ⅵ. 에너지와 수송",            # 목차 화면 위 작은 글씨
  "heading": "친환경 에너지 자원 1~3차시",                   # 목차 화면 큰 제목
  "storageKey": "lesson_slides_energy_1_3",                  # 이어서 보기 위치를 기억하는 이름(묶음마다 다르게)
  "output": "친환경에너지자원_1-3차시_수업슬라이드.html",
  "images": "img",                                           # 그림 폴더: 파일 이름 = /_blob/ 뒤의 id (확장자 jpg/png)
  "lessons": [
    {"lesson_no": 1, "title": "태양광과 태양열", "pages": "교과서 196~199쪽", "deck": "decks/lesson1"},
    {"lesson_no": 2, "title": "풍력·수력·지열", "pages": "교과서 200~203쪽", "deck": "decks/lesson2"}
  ],
  "forbidden": ["모둠 활동", "모둠별로", "짝 활동", "1점", "배점", "점수판", "일어나", "앉기", "번쩍", "공책에 써"]   # 선택: 슬라이드에 나오면 안 되는 말
}

deck 폴더는 슬라이드 게시본을 내려받은 그대로: <deck>/project/deck.json, <deck>/project/slides/<id>.html
"""
import base64
import html as htmllib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = os.path.join(HERE, "bundle_template.html")

# 선 아이콘 (viewBox -3 -3 30 30, stroke=currentColor). 없는 이름은 동그라미로 대신하고 경고를 낸다.
ICONS = {
    "Cloud": '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>',
    "Activity": '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    "Lightbulb": '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    "Search": '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/>',
    "Settings": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    "Clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "CheckCircle": '<circle cx="12" cy="12" r="10"/><polyline points="8 12 11 15 16 9"/>',
    "Tool": '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    "Globe": '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
    "Trust": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    "Chat": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "ThumbsUp": '<path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/><path d="M7 11l4-9a3 3 0 0 1 3 3v4h5.7a2 2 0 0 1 2 2.3l-1.4 9a2 2 0 0 1-2 1.7H7z"/>',
    "Users": '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    "Warning": '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/>',
}

FONT_SWAP = [
    ("'Black Han Sans', 'Noto Sans KR', sans-serif", "'Black Han Sans','BHS Local','Noto Sans KR','NSK Local',sans-serif"),
    ("'Noto Sans KR', Arial, sans-serif", "'Noto Sans KR','NSK Local','Malgun Gothic',sans-serif"),
]

warnings = []


def text_of(fragment):
    t = re.sub(r"<br\s*/?>", " ", fragment)
    t = re.sub(r"<[^>]+>", "", t)
    return re.sub(r"\s+", " ", htmllib.unescape(t)).strip()


def convert_slide(sid, raw, lesson_no):
    """section HTML 하나 → {title, html, embeds, notes, quiz}"""
    s = raw
    notes = ""
    m = re.search(r"<aside[^>]*>(.*?)</aside>", s, re.S)
    if m:
        notes = htmllib.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip()
        s = s[:m.start()] + s[m.end():]

    tm = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S) or re.search(r"<h2[^>]*>(.*?)</h2>", s, re.S)
    title = text_of(tm.group(1)) if tm else sid

    # 그림: /_blob/<id> → {{I:<id>}}
    s = re.sub(r"/_blob/([0-9a-f]{8,})", r"{{I:b\1}}", s)

    # 움직이는 그림: <x-embed 속성>내용</x-embed> → 자리표시 + embeds 배열
    embeds = []

    def emb(mm):
        attrs, inner = mm.group(1), mm.group(2)
        inner = inner.replace("html,body{", ".eroot{").replace("html, body {", ".eroot {")
        embeds.append('<div class="eroot">' + inner + "</div>")
        return '<div class="emb" data-e="%d"%s></div>' % (len(embeds) - 1, attrs)

    s = re.sub(r"<x-embed([^>]*)>(.*?)</x-embed>", emb, s, flags=re.S)

    # 아이콘
    def icon(mm):
        attrs = mm.group(1)
        name = (re.search(r'name="([^"]+)"', attrs) or [None, ""])[1]
        style = (re.search(r'style="([^"]*)"', attrs) or [None, ""])[1]
        path = ICONS.get(name)
        if path is None:
            warnings.append(f"{lesson_no}차시 {sid}: 모르는 아이콘 '{name}' → 동그라미로 대신함")
            path = '<circle cx="12" cy="12" r="9"/>'
        return ('<svg viewBox="-3 -3 30 30" fill="none" stroke="currentColor" stroke-width="2" '
                'stroke-linecap="round" stroke-linejoin="round" style="%s">%s</svg>' % (style, path))

    s = re.sub(r"<x-icon([^>]*)>(?:</x-icon>)?", icon, s)

    # 화살표 도형
    def shape(mm):
        attrs = mm.group(1)
        style = (re.search(r'style="([^"]*)"', attrs) or [None, ""])[1]
        color = (re.search(r"background:\s*([^;]+)", style) or [None, "#9a9a96"])[1].strip()
        style = re.sub(r"background:[^;]+;?", "", style)
        kind = (re.search(r'kind="([^"]+)"', attrs) or [None, "arrow-right"])[1]
        flip = {"arrow-left": "scaleX(-1)", "arrow-down": "rotate(90deg)", "arrow-up": "rotate(-90deg)"}.get(kind, "")
        if flip:
            style += ";transform:" + flip
        return ('<svg viewBox="0 0 100 50" preserveAspectRatio="none" style="%s">'
                '<polygon points="0,14 60,14 60,0 100,25 60,50 60,36 0,36" fill="%s"/></svg>' % (style, color))

    s = re.sub(r"<x-shape([^>]*)>(?:</x-shape>)?", shape, s)

    s = re.sub(r"<a\s+href=", '<a target="_blank" rel="noopener" href=', s)
    for a, b in FONT_SWAP:
        s = s.replace(a, b)

    if "<x-" in s:
        left = sorted(set(re.findall(r"<x-[a-z-]+", s)))
        sys.exit(f"[멈춤] {lesson_no}차시 {sid}: 바꾸지 못한 태그 {left} — bundle.py에 변환을 더하세요.")

    quiz = bool(re.search(r"퀴즈|quiz", sid + " " + title, re.I) or "data-quiz" in s)
    return {"id": sid, "title": title, "html": s.strip(), "embeds": embeds, "notes": notes, "quiz": quiz}


def scope_css(css, prefix):
    """덱 CSS(project/deck.css)의 선택자 앞에 prefix를 붙여 그 차시 슬라이드에만 걸리게 한다."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        head = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        body = css[j + 1:k - 1]
        if head.startswith("@keyframes") or head.startswith("@font-face") or head.startswith("@property"):
            out.append(head + "{" + body + "}")
        elif head.startswith("@"):
            out.append(head + "{" + scope_css(body, prefix) + "}")
        else:
            sels = []
            for sel in head.split(","):
                sel = sel.strip()
                if not sel:
                    continue
                if sel in (":root", "html", "body"):
                    sels.append(prefix + " section")
                elif re.match(r"section\b", sel):
                    sels.append(prefix + " " + sel)
                else:
                    sels.append(prefix + " " + sel)
            out.append(", ".join(sels) + "{" + body + "}")
        i = k
    return "\n".join(out)


def load_deck(deck_dir, lesson_no):
    proj = os.path.join(deck_dir, "project")
    with open(os.path.join(proj, "deck.json"), encoding="utf-8") as f:
        meta = json.load(f)
    order = meta["order"]
    slides = []
    for sid in order:
        with open(os.path.join(proj, "slides", sid + ".html"), encoding="utf-8") as f:
            raw = f.read()
        if re.match(r"\s*<section[^>]*\shidden[\s>=]", raw):
            continue  # 숨긴 장은 빼고 묶는다
        slides.append(convert_slide(sid, raw, lesson_no))
    css = ""
    if meta.get("format"):
        for shared in meta["format"].get("shared", []):
            path = os.path.join(deck_dir, shared)
            if os.path.exists(path):
                with open(path, encoding="utf-8") as f:
                    css += f.read() + "\n"
    faces = [v["href"] for v in (meta.get("faces") or {}).values() if v.get("href", "").startswith("https://fonts.googleapis.com/")]
    return slides, css, faces


def load_images(img_dir, used):
    images = {}
    if not img_dir or not os.path.isdir(img_dir):
        return images
    for fname in sorted(os.listdir(img_dir)):
        stem, ext = os.path.splitext(fname)
        key = "b" + stem
        if key not in used or ext.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
            continue
        mime = {".png": "image/png", ".webp": "image/webp"}.get(ext.lower(), "image/jpeg")
        with open(os.path.join(img_dir, fname), "rb") as f:
            images[key] = f"data:{mime};base64," + base64.b64encode(f.read()).decode("ascii")
    return images


def audit(lessons, images, forbidden):
    errors = []
    for les in lessons:
        lno, slides = les["lesson_no"], les["slides"]
        quiz_at = [i + 1 for i, s in enumerate(slides) if s["quiz"]]
        print(f"[{lno}차시] {les['title']}: {len(slides)}장, 퀴즈 {len(quiz_at)}개 (장 {quiz_at})")
        streak = 0
        for idx, sl in enumerate(slides, start=1):
            tag = f"{lno}차시 {idx:02d}장({sl['id']})"
            for k in re.findall(r"\{\{I:([A-Za-z0-9_]+)\}\}", sl["html"]):
                if k not in images:
                    errors.append(f"{tag}: 그림 파일 없음 ({k[1:]})")
            for label, content in [("본문", sl["html"])] + [(f"그림{i}", e) for i, e in enumerate(sl["embeds"])]:
                for fm in re.finditer(r'font-size\s*[:=]\s*["\']?(\d+(?:\.\d+)?)(?:px)?', content):
                    if float(fm.group(1)) < 24:
                        errors.append(f"{tag} {label}: 글자 {fm.group(1)}px (24px 미만)")
            for i, e in enumerate(sl["embeds"]):
                if len(e.encode("utf-8")) > 16384:
                    errors.append(f"{tag} 그림{i}: 16KB 넘음")
            for term in forbidden:
                if term in sl["html"] or term in sl["notes"]:
                    errors.append(f"{tag}: 쓰지 않기로 한 말 '{term}'")
            streak = 0 if sl["quiz"] or idx <= 2 else streak + 1
            if streak == 4:
                warnings.append(f"{tag}: 퀴즈 없이 설명 장이 4장째 이어짐")
    for w in warnings:
        print("  [확인]", w)
    if errors:
        print("\n=== 고칠 곳 ===")
        for e in errors:
            print("  [오류]", e)
        sys.exit(1)
    print("검사 통과")


def main():
    if len(sys.argv) < 2:
        sys.exit("사용법: python bundle.py bundle.json")
    cfg_path = os.path.abspath(sys.argv[1])
    base = os.path.dirname(cfg_path)
    with open(cfg_path, encoding="utf-8") as f:
        cfg = json.load(f)

    lessons, styles, links = [], [], []
    for li, les in enumerate(cfg["lessons"]):
        slides, css, faces = load_deck(os.path.join(base, les["deck"]), les["lesson_no"])
        lessons.append({"lesson_no": les["lesson_no"], "title": les["title"],
                        "pages": les.get("pages", ""), "v5": bool(css), "slides": slides})
        if css:
            styles.append(scope_css(css, '#stage[data-l="%d"]' % li))
        for h in faces:
            if h not in links:
                links.append(h)
    extra = "".join('<link rel="stylesheet" href="%s">\n' % htmllib.escape(h) for h in links)
    if styles:
        extra += "<style>\n" + "\n".join(styles).replace("</", "<\\/") + "\n</style>"

    used = {k for l in lessons for s in l["slides"] for k in re.findall(r"\{\{I:([A-Za-z0-9_]+)\}\}", s["html"])}
    images = load_images(os.path.join(base, cfg.get("images", "img")), used)
    audit(lessons, images, cfg.get("forbidden", []))

    payload = {"storageKey": cfg.get("storageKey", "lesson_slides_bundle"), "lessons": lessons, "images": images}
    js = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    with open(TEMPLATE, encoding="utf-8") as f:
        tpl = f.read()
    out = (tpl.replace("__DOC_TITLE__", htmllib.escape(cfg.get("title", "수업 슬라이드")))
              .replace("__DECK_SUB__", htmllib.escape(cfg.get("sub", "")))
              .replace("__DECK_HEADING__", htmllib.escape(cfg.get("heading", cfg.get("title", "수업 슬라이드"))))
              .replace("__EXTRA_HEAD__", extra)
              .replace("__BUNDLE_JSON__", js))
    out_path = os.path.join(base, cfg.get("output", "수업슬라이드.html"))
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out)
    n = sum(len(l["slides"]) for l in lessons)
    q = sum(s["quiz"] for l in lessons for s in l["slides"])
    print(f"\n완성 → {out_path}\n{len(lessons)}차시 · {n}장 · 퀴즈 {q}개 · 그림 {len(images)}개 · "
          f"{os.path.getsize(out_path) / 1048576:.2f} MB")


if __name__ == "__main__":
    main()
