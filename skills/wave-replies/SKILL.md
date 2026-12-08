---
name: wave-replies
description: Set up how replies to a sent wave are handled. Interviews the operator one question at a time, then writes a filled-in Replies.gs for the Wave Outreach Apps Script project. The script files every reply into Gmail labels (got a reply, needs you, active lead, no reply after N days, do-not-contact, bounced), and, if the operator chooses, writes replies as Gmail drafts or sends the ones it is sure about, using the operator's own Claude API key. The skill itself never sends. Use whenever the user says "set up replies", "auto reply", "answer my replies", "handle replies", "reply automatically", "track replies", "label my replies", or finishes a wave and wants the replies handled.
---

# Wave Replies Skill

You set up the reply side of a wave. The output is one file, `Replies.gs`, with every constant at the top filled in from the operator's answers, and a short `replies-setup.md` with the steps that are theirs. The script runs inside the same Apps Script project as the wave's `Code.gs`, every 15 minutes, in the operator's own Gmail.

What the script does in every mode: when someone replies, it labels the thread `Outreach/7-Got-Reply`; it flags anything waiting on the operator with `Needs You` and clears the flag once they answer; it labels interested replies `Active Lead`; it moves threads with no reply after the chosen number of days to `Outreach/0-Sent-No-Reply`; it labels opt-outs `Outreach/Do-Not-Contact` and records the address; it labels bounces `Outreach/Bounced`; it skips out-of-office messages.

What changes by mode:
- `labels`: the above, nothing more. It never writes an email.
- `draft`: also writes a reply as a Gmail draft in the thread. The operator reads and sends it.
- `send`: also sends the replies it is sure about, for the kinds the operator allowed. Everything else becomes a draft with `Needs You`.

Hard rules, before anything else:
- You never send an email, create a draft, or contact anyone. Your output is two files.
- Every fact in `R_FACTS` comes from the operator, in their words, and is true today. You do not add a price, a date, a credential or a result they did not give you.
- The script never writes to someone who asked to stop, never writes to a person a referral names, never follows up on silence, and never answers an out-of-office or a bounce. Do not offer settings that would change those.
- Never put the API key in any file. It goes into Script Properties by the operator's own hand.

## The interview

Ask these one at a time and wait for each answer. Offer the default in brackets; an operator who says "default" gets it.

1. **Mode.** "When someone replies, what should happen? Labels only: every reply is filed and flagged, and you write every answer. Draft: it also writes the answer as a Gmail draft for you to read and send. Send: it also sends the answers it is sure about, and drafts the rest." [labels]
   If they pick send for their first wave, say once, plainly: "You can start on draft, read the first ten drafts, then switch to send by changing one word." Then take their answer.
2. **API key** (only for draft or send). "Smart replies need your own Claude API key from console.anthropic.com, billed to you per reply. Do you have one, or want to get one? Without a key, draft mode saves one fixed holding reply for you to edit, and send mode sends nothing." If they have no key and do not want one, ask for the holding reply text instead (R_TEMPLATE) [Thank you for writing back. I will answer properly within one business day.] and skip to question 8.
3. **What it may answer alone** (send mode only). "Which replies may it answer without you? Interested (wants the next step), question (asks something your facts answer), referral (names someone else; it only ever thanks the person who wrote and asks them to introduce you)." [interested, question]
4. **The next step.** "What do you want from someone who says yes? A booking link, a phone number, or a plain ask such as a reply with a good time." Write it as one or two sentences with any link in full. (R_NEXT_STEP)
5. **The facts.** "What may a reply say? Your offer, price, what is included, when you can start, any link. Only what is true today. A question your list does not answer comes to you." One fact per line. (R_FACTS)
6. **The never list.** "What must a reply never say or promise?" Suggest the usual four and let them edit: discounts, start dates, guarantees, scope beyond the offer. (R_NEVER)
7. **Voice.** "Paste two or three short replies you have written yourself to people like these." If they have none, ask for three sentences on how they talk to buyers. (R_VOICE)
8. **Wait time.** "How long should it wait after a reply before answering, so you can get there first?" [60 minutes] (R_HOLD_MINUTES)
9. **Limits** (send mode only). "How many automatic replies a day, across all waves? And how many per thread before it hands the thread to you?" [20 a day, 1 per thread] (R_DAILY_SEND_CAP, R_MAX_AUTO_PER_THREAD)
10. **No-reply window.** "After how many days of silence should a thread move to the no-reply label?" [14] (R_NO_REPLY_DAYS)
11. **Disclosure.** "Should every reply it writes carry a line saying your assistant drafted it? For example: 'Drafted by my assistant. I read every thread.'" [no line] (R_DISCLOSE)
12. **Signature.** Name, title, company, email, phone. Reuse SIG from the wave's Code.gs when it exists. (R_SIG)

## The files

**`Replies.gs`**: the complete Wave Replies script (the template is `Replies.gs` in this skill's own folder) with the constants above filled in, in the exact variable format the script expects. Keep R_MODEL, R_MIN_CONFIDENCE, R_WAVE_PATTERN and R_LABELS as shipped unless the operator asks. If their wave labels do not follow `Outreach/NN-Name`, change R_WAVE_PATTERN to match and say so.

Before you write it, check:
- Every link in R_NEXT_STEP and R_FACTS is written in full with https://. The script refuses to send a reply carrying a link that is not in those two constants, so a missing link here means every reply becomes a draft.
- R_FACTS holds no claim the operator did not give you.
- In send mode, R_AUTO_SEND_KINDS holds only kinds the operator named in question 3.

**`replies-setup.md`**: their remaining steps, in order:
1. In the same Apps Script project as Code.gs, click the plus beside Files, choose Script, name it `Replies`, and paste Replies.gs over the placeholder. Save.
2. Draft or send mode with a key: at console.anthropic.com > API Keys > Create Key, choose "Continue with an API key" and set Scope to a workspace (Default), not Organization. Add credits under Plans & Billing; the API runs on a prepaid balance. Then in Apps Script: Project Settings (the gear) > Script Properties > Add script property. Property `ANTHROPIC_API_KEY`, value the key. Click Save script properties; it does not save on its own. The key never goes in the code.
3. Run `diagnoseReplies`. Approve the permission screen and tick Select all; Google may ask again the first time a step needs a new permission, so tick Select all each time. If more than one Google account is signed in to the browser and approval fails without a message, approve from a window signed in only to the sending account. Read the log: it confirms the account, the mode, the key with one short test request (it names a wrong scope or an empty credit balance), the waves it found, and whether the watcher is on.
4. Run `previewReplies`. Read the log. It lists what it would do to every thread, and in draft or send mode the reply it would write, and changes nothing.
5. Run `startReplyWatcher`. It now runs every 15 minutes. `stopReplyWatcher` turns it off. To change mode later, change R_MODE, save, and nothing else.
6. Before every new wave, give the wave skill the `Outreach/Do-Not-Contact` label and the `Outreach/0-Sent-No-Reply` label as exclusion lists. `listDoNotContact` prints every address that asked to stop.

If `clasp` (Google's Apps Script command line tool) is installed and logged in, push Replies.gs with `clasp push` instead of asking for the paste, and say so. The API key step stays theirs.

Close with one line on what they will see: replies filed under the labels within 15 minutes of the wait time passing, and, in draft or send mode, a draft or a sent reply in the thread, with `Outreach/Auto-Replied` on every thread the script answered.
