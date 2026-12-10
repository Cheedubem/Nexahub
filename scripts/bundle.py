#!/usr/bin/env python3
"""Bundle the site into ONE self-contained HTML file for quick previews or sharing.

The real site needs no build step (index.html loads css/ and js/ directly). This script is only a
convenience: it inlines every local stylesheet and script from index.html into nexahub-preview.html.

    python3 scripts/bundle.py
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text()

html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',
              lambda m: "<style>" + (root / m.group(1)).read_text() + "</style>", html)
html = re.sub(r'<script src="(js/[^"]+)"></script>',
              lambda m: "<script>" + (root / m.group(1)).read_text() + "</script>", html)

(root / "nexahub-preview.html").write_text(html)
print("wrote nexahub-preview.html (%d KB)" % (len(html) // 1024))
