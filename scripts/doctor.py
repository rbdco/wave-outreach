#!/usr/bin/env python3
"""Health check for the Wave Outreach kit. Prints READY when everything is in place.

Run from the kit folder:  python3 scripts/doctor.py
It checks files only. Nothing is sent and nothing is changed.
"""
import sys
from pathlib import Path

KIT = Path(__file__).resolve().parent.parent
DEST = Path.home() / ".claude" / "skills"
SKILLS = {"wave-outreach": "Code.gs", "wave-sourcer-verifier": None, "wave-offer-builder": None, "wave-replies": "Replies.gs"}


def main():
    problems = []
    if sys.version_info < (3, 8):
        problems.append("Python 3.8 or newer is needed.")
    for name, template in SKILLS.items():
        folder = DEST / name
        skill = folder / "SKILL.md"
        if not skill.exists():
            problems.append("The {} skill is not installed. Run: python3 scripts/install.py".format(name))
            continue
        if "name: " + name not in skill.read_text()[:400]:
            problems.append("The {} skill file looks damaged. Run: python3 scripts/install.py".format(name))
        if template and not (folder / template).exists():
            problems.append("{} is missing beside the {} skill. Run: python3 scripts/install.py".format(template, name))
        print("  " + name + ": " + ("installed" if skill.exists() else "missing"))
    waves = KIT / "waves"
    done = sorted(p.name for p in waves.iterdir() if p.is_dir()) if waves.is_dir() else []
    print("  waves started: {}".format(len(done)))
    if problems:
        print("\nNOT READY. Fix these:")
        for p in problems:
            print("  - " + p)
        sys.exit(1)
    print("\nREADY")


if __name__ == "__main__":
    main()
