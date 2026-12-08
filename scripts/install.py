#!/usr/bin/env python3
"""Install the four Wave skills into Claude Code on this computer.

Run from the kit folder:  python3 scripts/install.py
It copies each folder in skills/ to ~/.claude/skills/ and puts the two Google
script templates beside the skills that fill them in. An older copy of a Wave
skill is saved with a .bak ending first. Nothing else on the computer is touched.
"""
import shutil
import time
from pathlib import Path

KIT = Path(__file__).resolve().parent.parent
DEST = Path.home() / ".claude" / "skills"
TEMPLATES = {"wave-outreach": "Code.gs", "wave-replies": "Replies.gs"}


def main():
    DEST.mkdir(parents=True, exist_ok=True)
    for src in sorted((KIT / "skills").iterdir()):
        if not (src / "SKILL.md").exists():
            continue
        dst = DEST / src.name
        if dst.exists():
            backup = DEST / "{}.bak-{}".format(src.name, time.strftime("%Y%m%d-%H%M%S"))
            shutil.move(str(dst), str(backup))
            print("saved your older copy as " + backup.name)
        shutil.copytree(str(src), str(dst))
        if src.name in TEMPLATES:
            shutil.copy(str(KIT / "apps-script" / TEMPLATES[src.name]), str(dst / TEMPLATES[src.name]))
        print("installed " + src.name)
    print("\nDone. Next: python3 scripts/doctor.py")


if __name__ == "__main__":
    main()
