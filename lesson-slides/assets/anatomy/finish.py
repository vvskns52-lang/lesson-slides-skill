"""찍은 PNG를 여백 없이 자르고 webp로 저장, 번호 자리(spots)를 잘린 그림 기준 비율(0~1)로 바꾼다.
사용: python finish.py [out 폴더]
결과: out/final/<이름>.webp, out/final/spots.json  {"pv": {"array": [0.42, 0.18], ...}}
     out/final/contact.png  (모든 그림을 한 장에 모은 검사용 시트)
"""
import sys, os, json, glob
from PIL import Image
d = sys.argv[1] if len(sys.argv) > 1 else "out"
fin = os.path.join(d, "final"); os.makedirs(fin, exist_ok=True)
spots = {}; tiles = []
for png in sorted(glob.glob(os.path.join(d, "*.png"))):
    name = os.path.basename(png)[:-4]
    im = Image.open(png).convert("RGBA")
    alpha = im.split()[3].point(lambda v: 255 if v > 8 else 0)
    bb = alpha.getbbox()
    pad = 10
    bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad))
    c = im.crop(bb)
    c.save(os.path.join(fin, name + ".webp"), "WEBP", quality=88, method=6)
    js = os.path.join(d, name + ".json")
    if os.path.exists(js):
        info = json.load(open(js)); sx = im.width / info["W"]; sy = im.height / info["H"]
        spots[name] = {k: [round((x * sx - bb[0]) / c.width, 4), round((y * sy - bb[1]) / c.height, 4)] for k, (x, y) in info["spots"].items()}
    tiles.append((name, c))
if not tiles:
    sys.exit("PNG가 없어요. 먼저 node shoot.mjs 로 찍으세요.")
json.dump(spots, open(os.path.join(fin, "spots.json"), "w"), ensure_ascii=False, indent=1)
# 검사용 시트: 덱 바탕색 위에, 번호 자리에 주황 점
cols = 4; tw, th = 480, 340
sheet = Image.new("RGB", (cols * tw, ((len(tiles) + cols - 1) // cols) * th), (245, 243, 238))
from PIL import ImageDraw
for i, (name, c) in enumerate(tiles):
    s = min((tw - 20) / c.width, (th - 20) / c.height)
    t = c.resize((max(1, int(c.width * s)), max(1, int(c.height * s))))
    x0 = (i % cols) * tw + (tw - t.width) // 2; y0 = (i // cols) * th + (th - t.height) // 2
    sheet.paste(t, (x0, y0), t)
    dr = ImageDraw.Draw(sheet)
    for k, (fx, fy) in spots.get(name, {}).items():
        cx, cy = x0 + fx * t.width, y0 + fy * t.height
        dr.ellipse((cx - 9, cy - 9, cx + 9, cy + 9), fill=(240, 138, 60), outline=(255, 255, 255), width=2)
    dr.text(((i % cols) * tw + 8, (i // cols) * th + 6), name, fill=(28, 43, 58))
sheet.save(os.path.join(fin, "contact.png"))
print("완성:", fin, "그림", len(tiles), "개 · 번호 자리", sum(len(v) for v in spots.values()), "개")
