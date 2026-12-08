---
name: wave-offer-builder
description: Conceive and draft the offer for one outreach wave, plus a one-sheet when the wave needs one. Spawns a research agent that reads what the verified targets published and what their market already buys, proposes two or three offers with evidence, and after the operator picks one, drafts the FORM block and the one-sheet. Owns step 4 of the Wave Outreach Skill. Use whenever the user says "build the offer", "what should I offer them", "draft the offer", "price this wave", "what should this cost", "make a one-sheet", "one-pager", "one pager", "leave-behind", "write the FORM block", "is this offer right for this list", or has a verified target list and no settled offer. Never sends anything and never contacts anyone.
---

# Wave Offer Builder

A wave sells one thing, at one price or one clear ask, to people who share one condition. This skill finds that one thing. A research agent reads what the verified targets published and what their market already pays for, then proposes offers built around how these buyers are able to say yes. The operator picks. The agent then writes the FORM block and, only when the wave needs one, a one-page sheet.

Install: save this file as `~/.claude/skills/wave-offer-builder/SKILL.md`. The Wave Outreach Skill calls it at step 4. It also runs on its own: say "build the offer" and give it the inputs below.

It runs after step 3, because the offer is built for the people actually on the list, and their own pages are the best evidence of what they need. It runs before step 5, because every email carries the offer in its FORM block.

## What it produces

An `offer/` folder inside the wave's run folder (the folder the sourcer wrote `verified.md` into), holding:

1. `offer/research.md`: one row per source, written the moment each is found.
2. `offer/options.md`: two or three offers and a recommendation, or a STOP.
3. `offer/FORM.txt`: the block 3 text for the email, written after the operator picks.
4. `offer/one-sheet.html`: only when the one-sheet test below says yes.
5. `offer/claims.md`: every statement the FORM block and the one-sheet make about the operator, each with a box for the operator to tick.

## Inputs, before the agent starts

Get these from the operator, or from the wave skill's step 1 to step 3 output:

1. What the operator can deliver, and what they will not do. Include capacity: how many buyers they can take on in the next 60 days.
2. Their floor: the lowest price or the smallest ask they will accept.
3. Any offer they already have in mind. It is an input, not a conclusion. The agent tests it next to its own options.
4. What is true of the operator today that this buyer would care about: credentials, results, published work, clients they have permission to name. Nothing in process.
5. The condition and the register, from steps 1 and 2.
6. The path to `verified.md`, from step 3.
7. The title check from step 1: who says yes, and whether that title can say yes alone.
8. Contact details for the one-sheet: name, title, company, email, phone, physical address. The agent uses only what is given here.

If any input is missing, ask for it before spawning the agent.

## The offer rules

Every option the agent proposes follows these. They outrank a higher price and a bigger deal.

- One offer, one price or one clear ask, one form of yes per wave.
- The offer is designed around how the buyer is able to buy, not around what the operator would like to sell.
- Three questions shape every option:
  1. What can this person authorize alone? Every buyer has a ceiling below which they need no one's approval: a card limit, a discretionary budget, the amount under which a purchase skips procurement. Price at or just under that ceiling. Check the vendor programs too: a master contract, a vendor pool, or a small-business set-aside can let the same buyer pick a qualified vendor directly at a much higher amount.
  2. What form of yes clears fastest? Fixed price beats hourly. One deliverable beats a program. A written thing beats a schedule of sessions.
  3. What description keeps it in the fast lane? The words on the invoice or the ask decide which rules and approvals apply. Find the wording that keeps it inside what this buyer can say yes to alone.
- The offer is genuinely one small thing. Splitting a large job into several small purchases to stay under a limit is prohibited in public purchasing and reads as evasion everywhere else.
- A priced offer never gives the paid work away. Nothing runs on spec. An ask with no price (a name, a meeting, a booking, a yes to a review copy) is a fine offer on its own terms.
- Every price cites evidence: what this segment already pays for comparable work, or a published approval limit. A price with no source is labeled OPERATOR'S NUMBER.
- Nothing in an offer is claimed about the operator unless it is true today.

## Step A. Spawn the research agent

Spawn one research agent (in Claude Code, the Agent tool with a general-purpose agent). Give it the brief below, with the inputs pasted in verbatim, not summarized. One agent is enough: this is one line of reasoning across many sources, not a list to split into slices.

```
You are researching the offer for one outreach wave. You read public web
pages and the files named in these inputs. You read nothing else on this
computer. You never contact anyone, never submit a form, never sign up
for anything, and never send or draft an email.

INPUTS
Operator can deliver:        <paste>
Operator will not do:        <paste>
Capacity, next 60 days:      <paste>
Floor price or smallest ask: <paste>
Offer in mind, if any:       <paste or "none">
True of the operator today:  <paste>
Condition:                   <paste>
Register:                    <paste, with URL>
Who says yes, and alone?:    <paste>
Contact for the one-sheet:   <paste, or "not supplied">
Verified list:               <path to verified.md>
Write to:                    <path to the run folder>/offer/

RECORDING RULE
Create offer/research.md with this header row, then append one row per
source the moment you find it. Never hold findings for one final write.
  question | finding | source URL | quote, copied exactly | source date

WORK IN THIS ORDER
1. The need. Open the evidence URL and read the condition fact for the
   top 10 rows of verified.md (all rows if fewer). For each, write one
   line: what the condition means for this organization in the next 90
   days, in its own published words where it has any. Then state the need
   the rows share. If they do not share one need, say so. That is a
   finding, not a failure.
2. What they already pay. Find at least three published prices for
   comparable help sold to organizations like these: providers' pricing
   pages, public rate cards, award or contract records, grant budgets,
   association fee schedules. Note the form of each (fixed fee, hourly,
   retainer, subscription, per seat).
3. What the title can approve alone. Find the published limit for this
   buyer's title in this segment: purchasing thresholds for public
   bodies, card limits, delegated-authority policies, approval rules in
   bylaws. If nothing is published, write "not published" and give the
   closest public proxy with its source. Never guess a number.
   Then look for the routes that raise that limit for a vendor who
   qualifies: master contracts, pre-approved vendor pools, cooperative
   purchasing contracts, government schedules, preferred-supplier lists,
   set-asides for certified small businesses. Check the programs built
   for the kind of work the operator sells (IT, construction,
   professional services), not only the general ones. For each route,
   record the ceiling it allows, what a vendor must hold to use it, and
   whether the operator holds that today.
4. The wording that changes the approval route. Look for terms that move
   a purchase into a slower lane in this segment (for example "training"
   versus "advisory", "software" versus "service", "sponsorship" versus
   "advertising"). Report what you find, with the source.
5. The offer in mind, if the operator gave one. Test it against 1 to 4.

THEN WRITE offer/options.md
Two or three options. For each:
  Name: plain words, what it is
  What the buyer gets: one deliverable, stated so the buyer could check
    it was delivered
  Price or ask
  Form of yes: card, purchase order under the threshold, one signature,
    a reply, a booking
  Why these buyers: two or three condition facts from verified.md, with
    the org names
  Price evidence: source URLs from steps 2 and 3, or OPERATOR'S NUMBER
  Approval path: who says yes, and whether anyone else must
  What it is not: one line
  Claims about the operator: each claim the offer makes, listed
  One-sheet: yes or no, with the reason (the test is below)

ONE-SHEET TEST. Yes when any of these is true:
  - the reader must forward the offer to someone else to approve it
  - the offer has more than one part, or does not fit in three sentences
  - the buyer's process expects a document (a capability statement for a
    public buyer, a speaker sheet for an event, a guest sheet for a show)
  No when the reader can say yes in a reply: a name, a meeting, a review
  copy, a booking. Default is no.

Then a recommendation: which option, in two sentences, and the one fact
that would make it the wrong choice.

WRITE A STOP INSTEAD OF OPTIONS when any of these is true:
  - no option fits what the sourced title can approve alone
  - the rows split into groups with different needs and no single offer
    serves them all
  - what the operator can deliver does not meet the shared need
Name which, and what to change: source a different title, split into two
waves (only if each keeps 25 or more rows), or change the condition. Do
not invent an option to avoid a STOP.

RETURN the path to options.md, the number of sources in research.md, and
any STOP, in five lines or fewer.
```

## Step B. The operator picks

In review mode, show the operator `offer/options.md` in full, with the recommendation. Then wait. Nothing downstream starts without a pick.

In hands-off mode (answer 0 of the wave skill's questionnaire), take the recommendation as the pick and record that in `options.md`. Every claim about the operator is then limited to what they wrote in answer 4 of the questionnaire, word for word, so `claims.md` lists nothing to tick. A STOP still stops; it is never overridden in either mode.

The operator may pick one, edit one, combine two into one, or reject all three and ask for another round with a note on why. If they choose their own offer against the evidence, record that in `options.md` and continue. The choice is theirs.

If the agent returned a STOP, show it and go back to the step it names. Do not draft around a STOP.

## Step C. Draft the FORM block and the one-sheet

Continue the same research agent with the pick if your tool allows it. Otherwise spawn a fresh agent and give it `options.md`, `research.md`, and the pick. It writes:

**`offer/FORM.txt`.** Two to four sentences: the offer, the price or the ask, and how the buyer says yes. It names an attached one-page description only if a one-sheet is being made. Plain language, about high school reading level. No hype, no "quick", no promise of what buying will earn them.

**`offer/one-sheet.html`, only if the chosen option's one-sheet test said yes.** One printed page, in this order:

1. Headline: what it is and who it is for, in one line.
2. The situation: the condition, in the buyer's own terms, two sentences.
3. What you get: each deliverable, stated so it can be checked.
4. Price and how to buy: the number, the form of yes, and the approval path when that helps the second reader.
5. What it is not: one line.
6. Who delivers: the one qualification this buyer cares about, true today.
7. Next step: one sentence that matches the chosen option's form of yes. Step 5 writes the email's ASK to match it.
8. Contact: name, title, company, email, phone, and a physical address, exactly as the operator supplied them. Anything not supplied stays as a bracketed placeholder, such as `[PHONE]`. Never look it up.

One-sheet rules: one page when printed on letter or A4. Plain HTML with inline styles, no external fonts or scripts, dark text on white. A logo only when the operator supplies the file. No statistics, testimonials, client names, or logos unless the operator supplied them and confirmed permission. Any web address is shown as the full address in plain text.

**`offer/claims.md`.** Every statement about the operator from `FORM.txt` and the one-sheet, one per line, each with a box: `[ ] Holds an active CPA license in Minnesota`. The operator ticks each one that is true today. Any claim left unticked comes out of both files before step 5.

## Step D. Hand back to the wave skill

Tell the operator, in this order:

1. `FORM.txt` becomes the FORM constant in the staging script.
2. If there is a one-sheet: open `one-sheet.html` in a browser, print it to PDF, check it is one page, give the file a plain name (for example `Offer-One-Sheet.pdf`), upload it once to the Google Drive of the account that will send, and set `PDF_NAME` to that exact file name. If there is no one-sheet, `PDF_NAME` stays `''` and the emails go without an attachment.
3. Every box in `claims.md` is ticked, or the claim is gone.

Then step 5 of the Wave Outreach Skill drafts the emails.

## Without Claude Code

A single chat assistant cannot spawn an agent, and it will produce prices and approval limits that sound right and are not. Run the same steps with one change: the operator does the research, and the assistant writes the options.

1. Give the assistant the inputs, the offer rules, and the options format.
2. Paste in at least three published prices for comparable work and the published approval limit for the buyer's title, each with its URL.
3. The assistant writes options only from what was pasted. Any number it did not get from you is labeled OPERATOR'S NUMBER.
4. The one-sheet test, the pick, `FORM.txt`, and `claims.md` run the same way.

## What this does not do

- It does not send, draft, or stage any email, and it does not contact anyone.
- It does not choose for the operator.
- It does not invent a price, a limit, a credential, a result, or a testimonial. Unknown is written as unknown.
- It does not change the target list. If the offer needs a different list, it returns a STOP and step 3 runs again.
