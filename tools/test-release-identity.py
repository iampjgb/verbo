"""Regression for Pages #157/#158: a worker-only fix must get a new marker."""
from pathlib import Path
from tempfile import TemporaryDirectory
from release_identity import shell_release_id

with TemporaryDirectory() as tmp:
    root = Path(tmp)
    files = ("app.js", "index.html", "sw.js")
    for name in files:
        (root / name).write_text("baseline " + name, encoding="utf-8")
    old = shell_release_id(root)
    assert old == shell_release_id(root)
    assert old.startswith("genesis-") and len(old) == 20
    for name in files:
        p = root / name
        original = p.read_bytes()
        p.write_bytes(original + b"\nchange")
        assert shell_release_id(root) != old, name + " must rotate the cache version"
        p.write_bytes(original)
        assert shell_release_id(root) == old, "exact source restores exact marker"
print("Pages release identity rotates for app, HTML and service-worker changes")
