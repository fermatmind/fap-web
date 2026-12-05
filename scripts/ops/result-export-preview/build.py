"""Build A4 PDFs for the nine captured FermatMind results."""
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas


ASSESSMENTS = (
    ("01", "mbti", "MBTI 性格测试", "完整报告可见"),
    ("02", "big-five", "大五人格", "本次结果暂不提供购买"),
    ("03", "riasec", "霍兰德职业兴趣", "深度报告待解锁"),
    ("04", "enneagram", "九型人格", "深度报告待解锁"),
    ("05", "iq", "IQ 智商测试", "深度报告待解锁"),
    ("06", "eq", "EQ 情商测试", "本次结果暂不提供购买"),
    ("07", "jung", "荣格十二原型", "深度报告待解锁"),
    ("08", "disc", "DISC 行为测试", "深度报告待解锁"),
    ("09", "career", "费马职业测试", "深度报告待解锁"),
)


def find_page_break(image, start, capacity):
    limit = min(start + capacity, image.height)
    if limit == image.height:
        return limit

    # Use a short run of visually quiet rows near the bottom of the page.
    # The hard limit still guarantees progress when a tall graphic fills the window.
    search_top = max(start + 1, limit - min(capacity // 5, 180))
    strip = image.crop((0, search_top, image.width, limit))
    strip = strip.resize((min(540, strip.width), strip.height), Image.Resampling.BOX)
    bitmap = strip.load()
    quiet = []
    for row in range(strip.height):
        pixels = [bitmap[column, row] for column in range(strip.width)]
        edge_count = sum(
            sum(abs(a - b) for a, b in zip(left, right)) > 64
            for left, right in zip(pixels, pixels[1:])
        )
        quiet.append(edge_count <= 4)

    for row in range(len(quiet) - 5, 4, -1):
        if all(quiet[row - 4:row + 5]):
            return search_top + row
    return limit


def write_a4(image, output, title):
    page_width, page_height = A4
    margin = 24
    content_width = page_width - 2 * margin
    ratio = content_width / image.width
    capacity = int((page_height - 2 * margin) / ratio)
    document = Canvas(str(output), pagesize=A4, pageCompression=1)
    document.setTitle(title)
    start = 0
    pages = 0
    while start < image.height:
        end = find_page_break(image, start, capacity)
        band = image.crop((0, start, image.width, end))
        band_height = band.height * ratio
        document.drawImage(ImageReader(band), margin, page_height - margin - band_height, content_width, band_height)
        document.showPage()
        start = end
        pages += 1
    document.save()
    return pages


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("captures", type=Path, help="directory containing nine numbered result PNGs")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    inputs = []
    for number, slug, title, access in ASSESSMENTS:
        matches = sorted(args.captures.glob(f"{number}-*.png"))
        if len(matches) != 1:
            parser.error(f"expected one PNG for assessment {number}, found {len(matches)}")
        inputs.append((matches[0], slug, title, access))

    args.output.mkdir(parents=True, exist_ok=True)
    template = Path(__file__).with_name("index.html").read_text(encoding="utf-8")
    cards = []
    with TemporaryDirectory(dir=args.output.parent) as staging:
        staging = Path(staging)
        for path, slug, title, access in inputs:
            filename = f"{slug}-a4.pdf"
            with Image.open(path) as source:
                if source.format != "PNG":
                    parser.error(f"{path.name} is not a PNG")
                pages = write_a4(source.convert("RGB"), staging / filename, title)
            cards.append(f"""
      <article>
        <h2>{escape(title)}</h2>
        <p>{pages} 页 · {escape(access)}</p>
        <a href="{filename}" download="费马－{escape(title)}－A4.pdf" aria-label="下载{escape(title)} PDF">下载 PDF</a>
      </article>""")
            print(f"{slug}: {pages} pages")
        (staging / "index.html").write_text(template.replace("<!-- assessments -->", "\n".join(cards)), encoding="utf-8")
        for path in sorted(staging.glob("*.pdf")):
            path.replace(args.output / path.name)
        (staging / "index.html").replace(args.output / "index.html")


if __name__ == "__main__":
    main()
