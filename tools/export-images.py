"""Export the game images from their editable PNGs."""

from io import BytesIO
from pathlib import Path
from tempfile import NamedTemporaryFile
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow が必要です。python -m pip install Pillow を実行してください。")


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets-source" / "images"
OUTPUT = ROOT / "DocRoot" / "images"
BACKGROUND_SIZE = (800, 1422)


def export_png(source):
    png = source.read_bytes()
    with Image.open(BytesIO(png), formats=["PNG"]) as image:
        if image.convert("RGBA").getchannel("A").getextrema()[0] < 255:
            return ".png", png, None, None

        rgb = image.convert("RGB")
        if any(actual < required for actual, required in zip(rgb.size, BACKGROUND_SIZE)):
            raise ValueError(f"背景の原本は幅800px以上、高さ1422px以上で用意してください: {source}")
        rgb = ImageOps.fit(rgb, BACKGROUND_SIZE, Image.Resampling.LANCZOS)
        profile = image.info.get("icc_profile")
        jpeg = BytesIO()
        rgb.save(jpeg, "JPEG", quality=92, optimize=True, icc_profile=profile)
        return ".jpg", jpeg.getvalue(), rgb.tobytes(), profile


def matches(current, data, pixels, profile):
    if current == data:
        return True
    if pixels is None:
        return False
    # Keep an existing JPEG when its decoded pixels are the PNG's migration baseline.
    try:
        with Image.open(BytesIO(current), formats=["JPEG"]) as jpg:
            return (jpg.size == BACKGROUND_SIZE and jpg.info.get("icc_profile") == profile
                    and jpg.convert("RGB").tobytes() == pixels)
    except OSError:
        return False


def main():
    exports = {}
    for source in sorted(SOURCE.rglob("*.png")):
        extension, *content = export_png(source)
        path = source.relative_to(SOURCE).with_suffix(extension)
        exports[path] = content
    if not exports:
        raise ValueError("assets-source/images/ に編集用 PNG がありません。")

    for target in sorted(OUTPUT.rglob("*")):
        if target.is_file() and target.suffix.lower() in {".jpg", ".jpeg", ".png"}:
            if target.relative_to(OUTPUT) not in exports:
                raise ValueError(f"対応する出力がありません。原本・透過・ファイル名を確認してください: {target}")

    updated = 0
    for path, (data, pixels, profile) in exports.items():
        target = OUTPUT / path
        if target.is_file() and matches(target.read_bytes(), data, pixels, profile):
            continue

        target.parent.mkdir(parents=True, exist_ok=True)
        with NamedTemporaryFile(dir=target.parent, delete=False) as temporary:
            tmp = Path(temporary.name)
        try:
            tmp.write_bytes(data)
            tmp.replace(target)
        finally:
            tmp.unlink(missing_ok=True)
        print(path.as_posix())
        updated += 1
    print(f"画像出力 OK  {len(exports)} 件（更新 {updated} 件）")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError) as error:
        sys.exit(str(error))
