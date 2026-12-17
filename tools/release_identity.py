"""Stable identity of the actual pre-version-rewrite app shell.
The first Pages build stage feeds this marker into subsequent release suffixes.
A worker-only or HTML-only change must rotate the published cache identifier.
"""
from hashlib import sha256
from pathlib import Path

def shell_release_id(root):
    root = Path(root)
    h = sha256()
    for name in ("app.js", "index.html", "sw.js"):
        h.update(name.encode("ascii") + b"\0")
        h.update(sha256((root / name).read_bytes()).digest())
    return "genesis-" + h.hexdigest()[:12]
