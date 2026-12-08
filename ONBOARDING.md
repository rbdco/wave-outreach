# Set up Wave Outreach

Setup takes about 30 minutes. Most of it is you answering questions about what you sell and who buys it. It ends with a wave of emails, one per named person, waiting in your Gmail drafts.

## You need 3 things

1. A Mac
2. The Claude Code app, on a paid Claude plan (Pro or Max). Get it at https://claude.com/claude-code
3. A Gmail or Google Workspace account

## The setup box

Open the Claude Code app, start a new chat, and paste everything in the box below. You do not need to type anything else.

```text
You're setting up "Wave Outreach" for me on this Mac. I am NOT technical, so do everything
yourself, never make me run a terminal command or edit a file by hand, and explain each step
in plain English. Keep a visible to-do list and check items off as you go.

1) GET THE KIT
   git clone https://github.com/rbdco/wave-outreach.git   (into my Documents folder)
   Then do all the work inside that "wave-outreach" folder. Install git first if needed.
   Read CLAUDE.md in that folder and follow it.

2) INSTALL THE SKILLS
   Run: python3 scripts/install.py
   Then run: python3 scripts/doctor.py   -> fix what it lists and re-run until READY.
   Then read ~/.claude/skills/wave-outreach/SKILL.md and follow it for the steps below.

3) LEARN WHAT I WANT (interview me, ONE question at a time)
   Ask me the questionnaire in step 1 of that skill. Start me in review mode, where I read
   every draft before anything sends. Save my answers in waves/01/questionnaire.md.

4) FIND MY FIRST WAVE
   Show me two to four groups of people I could write to now, in plain English, best first.
   I'll pick one. Then find 25 real, named people in that group, each with an email address
   that is published on a page you opened today. No guesses. If you find fewer than 25,
   tell me the true number.

5) BUILD THE OFFER AND WRITE THE EMAILS
   Show me two or three offers for that group and let me pick one. Then write one email per
   person, each with a first paragraph that could only be sent to that person. Show me three
   of them before you write the rest.

6) PUT THE DRAFTS IN MY GMAIL
   Write the finished Code.gs file. Then walk me through script.google.com one click at a
   time: new project, paste, run. The drafts must land in my Gmail drafts with nothing sent.
   I read them and send them myself.

Be patient, assume I've never used a terminal, and only use this kit.
```

## What a wave is

A wave is one list of 25 to 75 named people who share one fact you can check, such as "posted a sales job in the last 60 days" or "spoke at this conference last year". Each person gets one email written about their own situation. Each wave carries one offer built for that list.

## Just talk to it

Open the Claude Code app in your `wave-outreach` folder and say what you want.

| Say this | What happens |
|---|---|
| "start my next wave" | Picks up the next group on your list and finds the people. |
| "show me the drafts for wave 2" | Shows you each email before it goes to Gmail. |
| "who has replied?" | Checks your inbox and lists the replies. |
| "set up my replies" | Sorts replies into Gmail labels, and can draft answers for you. |
| "never contact Acme again" | Adds them to your do-not-contact list right away. |
| "switch to hands-off" | The script sends the wave in one run. "switch to review" switches back. |

## How it keeps you safe

- It starts in review mode. You read every draft and you press send.
- It only uses email addresses that are published on a page as a contact. It never guesses an address.
- It tells you the true count. A short checked list is better than a padded one.
- Nothing goes in an email that is not true about you today.
- Emails go from your own Gmail, to one person at a time.
- You are responsible for the email you send. Check the rules that apply where you and your readers live. Every email needs a true subject, your real mailing address and a way to opt out.

## Without Claude Code

`prompts/WAVE-PROMPT.md` runs the same routine in ChatGPT, Claude.ai or Copilot. You paste the prompt, answer its questions, and paste the script it gives you into script.google.com.
