#!/usr/bin/env python3
"""Build docs/Wave-Outreach-Setup-Guide.pdf from guide.template.html.

The setup box is read from ONBOARDING.md, so the PDF and the repo always match.
Maintainer tool: needs Google Chrome on a Mac. Run: python3 docs/build_guide.py
"""
import html
import re
import subprocess
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent
KIT = DOCS.parent
REPO_URL = "https://github.com/rbdco/wave-outreach"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def main():
    onboarding = (KIT / "ONBOARDING.md").read_text()
    m = re.search(r"```text\n(.*?)\n```", onboarding, re.S)
    if not m:
        sys.exit("No setup box found in ONBOARDING.md.")
    box = m.group(1)
    if REPO_URL + ".git" not in box:
        sys.exit("The setup box does not point at " + REPO_URL)

    page = (DOCS / "guide.template.html").read_text()
    page = page.replace("{{SETUP_BOX}}", html.escape(box))
    page = page.replace("{{REPO_URL}}", REPO_URL)
    page = page.replace("{{REPO_SHORT}}", REPO_URL.replace("https://", ""))
    out_html = DOCS / "guide.html"
    out_html.write_text(page)

    out_pdf = DOCS / "Wave-Outreach-Setup-Guide.pdf"
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
        "--virtual-time-budget=8000", "--print-to-pdf=" + str(out_pdf), out_html.as_uri(),
    ], check=True, capture_output=True)
    print("wrote " + str(out_pdf))


if __name__ == "__main__":
    main()
