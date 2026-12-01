"""python3 tools/test_okazaki_photodot_import.py"""
import base64
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

TOOL = Path(__file__).with_name("import-okazaki-photodots.py")
PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8"
    "/x8AAwMCAO+j5FYAAAAASUVORK5CYII="
)


class ImportTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.images = self.root / "images"
        self.images.mkdir()
        self.dest = self.root / "okazaki-go"
        self.row = dict(file="岡崎城 正面.png", title="岡崎城の正面", name="岡崎城",
                        license="CC BY 4.0", artist="撮影者", source="https://example.org/castle")
        (self.images / self.row["file"]).write_bytes(PNG)

    def build(self, rows, *, success=True):
        meta = self.root / "meta.json"
        meta.write_text(json.dumps(rows), encoding="utf-8")
        result = subprocess.run([sys.executable, TOOL, meta, self.images, "--output", self.dest],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode == 0, success, result.stderr)
        return result.stderr

    def test_import_and_repeat(self):
        second = dict(self.row, file="park.png", title="岡崎公園", category="風景",
                      subject="公園の入口", caption="入口からの眺め")
        del second["name"]
        (self.images / "park.png").write_bytes(PNG)
        self.build([self.row, second])
        manifest = self.dest / "photodots.json"
        first = manifest.read_bytes()
        rows = {row["name"]: row for row in json.loads(first)}
        self.assertEqual(set(rows), {"岡崎城", "岡崎公園"})
        castle = rows["岡崎城"]
        self.assertRegex(castle["file"], r"^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.png$")
        self.assertEqual(castle, dict(file=castle["file"], name="岡崎城", subject=self.row["title"],
                                      category="その他", caption=self.row["title"], license=self.row["license"],
                                      artist=self.row["artist"], source=self.row["source"]))
        self.assertEqual(rows["岡崎公園"], {k: second[k] for k in second if k != "title"} | {"name": second["title"]})
        for row in rows.values():
            self.assertEqual((self.dest / "photodots" / row["file"]).read_bytes(), PNG)
        self.build([second, self.row])
        self.assertEqual(manifest.read_bytes(), first)

    def test_existing_image_conflict_keeps_previous_batch(self):
        self.build([self.row])
        manifest = self.dest / "photodots.json"
        before = manifest.read_bytes()
        target = self.dest / "photodots" / json.loads(before)[0]["file"]
        (self.images / self.row["file"]).write_bytes(PNG + b"changed")
        (self.images / "new.png").write_bytes(PNG)
        self.build([dict(self.row, file="new.png"), self.row], success=False)
        self.assertEqual(manifest.read_bytes(), before)
        self.assertEqual(target.read_bytes(), PNG)
        self.assertFalse((target.parent / "new.png").exists())

    def test_invalid_delivery_preserves_catalog(self):
        self.build([self.row])
        manifest = self.dest / "photodots.json"
        before = manifest.read_bytes()
        for rows in ([self.row, self.row], [dict(self.row, file="missing.png")],
                     [dict(self.row, artist="")], [dict(self.row, source="javascript:alert(1)")],
                     [dict(self.row, file="../escape.png")], []):
            with self.subTest(rows=rows):
                self.build(rows, success=False)
                self.assertEqual(manifest.read_bytes(), before)
        (self.images / "extra.png").write_bytes(PNG)
        self.build([self.row], success=False)
        self.assertEqual(manifest.read_bytes(), before)


if __name__ == "__main__":
    unittest.main()
