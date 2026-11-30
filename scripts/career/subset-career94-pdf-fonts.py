"""Build report font files from Noto CJK Sans2.004 SC and TC variable TTFs.

Run with the three upstream font paths in SC, TC, English order.
SC/TC inputs: notofonts/noto-cjk Sans2.004, Sans/Variable/TTF/Subset/NotoSans{SC,TC}-VF.ttf.
English input: google/fonts 5026800714d07231937d92eb4cceabf06e05d74e, ofl/notosans/NotoSans[wdth,wght].ttf.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
SOURCES = (ROOT / "components/career/result-v2", ROOT / "content/career94")

def report_characters():
    values = set(range(32, 127)) | set(range(160, 384))
    for folder in SOURCES:
        for src in folder.iterdir():
            if src.suffix in {".json", ".ts", ".tsx"}:
                values.update(ord(c) for c in src.read_text() if not c.isspace())
    return values

def build(source, locale, chars):
    font = TTFont(source, recalcTimestamp=False)
    axes = {axis.axisTag: axis.defaultValue for axis in font["fvar"].axes}
    instantiateVariableFont(font, {**axes, "wght": 400}, inplace=True)
    options = subset.Options()
    options.name_IDs = ["*"]
    options.drop_tables += ["GSUB", "GPOS", "kern"]
    output = subset.Subsetter(options)
    output.populate(unicodes=chars)
    output.subset(font)
    family = "Fermat Report " + locale.upper()
    names = {1: family, 3: family, 4: family, 6: re.sub(r"\s+", "", family), 16: family}
    for name in font["name"].names:
        if name.nameID in names:
            name.string = names[name.nameID]
    font.save(ROOT / f"public/fonts/career94/{locale}.ttf")

if __name__ == "__main__":
    sc, tc, en = sys.argv[1:]
    chars = report_characters()
    build(sc, "sc", chars)
    build(tc, "tc", chars)
    build(en, "en", chars)
