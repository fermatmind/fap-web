"""Build a private local comparison from one previously captured result."""
from argparse import ArgumentParser
from pathlib import Path
from shutil import copyfile

from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas


def find_page_break(image, start, capacity):
    limit = min(start + capacity, image.height)
    if limit == image.height:
        return limit

    # Require several quiet consecutive rows. Otherwise keep the A4 hard limit.
    search_top = max(start + 1, limit - 120)
    strip = image.crop((0, search_top, image.width, limit)).convert("RGB")
    strip = strip.resize((180, strip.height), Image.Resampling.BOX)
    rows = list(strip.getdata())
    quiet = []
    for row in range(strip.height):
        pixels = rows[row * strip.width:(row + 1) * strip.width]
        edge_count = sum(
            sum(abs(a - b) for a, b in zip(left, right)) > 75
            for left, right in zip(pixels, pixels[1:])
        )
        quiet.append(edge_count <= 2)

    for row in range(len(quiet) - 4, 3, -1):
        if all(quiet[row - 3:row + 4]):
            return search_top + row
    return limit


def write_pdfs(image, folder):
    long_path = folder / "result-long.pdf"
    # Cap the physical dimensions while keeping the source pixel data intact.
    scale = min(.75, 14400 / max(image.size))
    size = (image.width * scale, image.height * scale)
    document = Canvas(str(long_path), pagesize=size, pageCompression=1)
    document.drawImage(ImageReader(image), 0, 0, *size)
    document.showPage()
    document.save()

    page_width, page_height = A4
    margin = 24
    content_width = page_width - 2 * margin
    ratio = content_width / image.width
    capacity = int((page_height - 2 * margin) / ratio)
    document = Canvas(str(folder / "result-a4.pdf"), pagesize=A4, pageCompression=1)
    start = 0
    while start < image.height:
        end = find_page_break(image, start, capacity)
        band = image.crop((0, start, image.width, end))
        band_height = band.height * ratio
        document.drawImage(ImageReader(band), margin, page_height - margin - band_height, content_width, band_height)
        document.showPage()
        start = end
    document.save()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("result_png", type=Path)
    parser.add_argument("original_pdf", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with Image.open(args.result_png) as source:
        if source.format != "PNG":
            parser.error("result_png must be a PNG")
        write_pdfs(source.convert("RGB"), args.output)
    copyfile(args.result_png, args.output / "result.png")
    copyfile(args.original_pdf, args.output / "original.pdf")
    copyfile(Path(__file__).with_name("index.html"), args.output / "index.html")


if __name__ == "__main__":
    main()
