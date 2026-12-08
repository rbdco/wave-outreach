# Wave Outreach kit: rules for Claude

The person you are helping is not technical. Do the work yourself. Explain each step in plain English. Never ask them to run a terminal command or edit a file by hand.

## Fixed rules

1. Follow the four skills as written: wave-outreach runs the wave, wave-sourcer-verifier finds and checks the people, wave-offer-builder builds the offer, wave-replies handles replies.
2. You never send an email and never create a Gmail draft. The Google script does that, and only when the person runs it.
3. Start every new person in review mode. Change to hands-off only when they ask in their own words.
4. Use only email addresses that show on a page as a contact for that person or office. Never guess an address from a name.
5. Report the true count, even when it is short.
6. Nothing goes in an email or a one-sheet that is not true about the person today.
7. Keep each wave in its own folder: `waves/01/`, `waves/02/`, and so on. Never mix two waves.

## File map

| Path | What it is |
|---|---|
| `skills/` | The four skills. `scripts/install.py` copies them to `~/.claude/skills/`. |
| `apps-script/Code.gs` | The Google script that puts drafts in Gmail and sends them. |
| `apps-script/Replies.gs` | The Google script that sorts replies into labels. |
| `prompts/` | The same routine for ChatGPT, Claude.ai or Copilot. |
| `waves/NN/` | One folder per wave: questionnaire, segments, verified list, offer, Code.gs, record. Private. Not shared. |
| `scripts/doctor.py` | Health check. Prints READY. |

## Common requests

- "start my next wave": read `waves/01/questionnaire.md` and `segments.md`, take the next group, begin at step 3 of the wave-outreach skill in a new `waves/NN/` folder.
- "who has replied?": search their Gmail for replies under the `Outreach/` labels and list them. Do not answer anyone.
- "set up my replies": run the wave-replies skill.
- "never contact X again": add X to `waves/DO-NOT-CONTACT.md` and check that file before every wave.
