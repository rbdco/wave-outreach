---
name: wave-outreach
description: Run targeted cold outreach in waves. Takes you through a short questionnaire about what you deliver and who buys it, maps two to four market segments you could reach now, each with the public register that proves its buying condition, sources and verifies 25 to 75 named targets per segment with parallel research agents, builds the offer for that segment with a research agent and drafts a one-sheet when the buyer needs one, drafts one six-block email per target with an unreusable first paragraph, and outputs a ready Code.gs for the Wave staging Apps Script, which attaches the one-sheet and sends. The operator chooses review mode (read every draft, then send) or hands-off mode (one run, the wave goes out, only replies reach the inbox). The skill itself never sends. Use whenever the user says "run a wave", "build a wave", "wave outreach", "who should I be emailing", "map my segments", "build my target list", "build the offer for this list", or wants targeted outreach to sell a service, promote a book, activate a network, pitch podcasts, fill an event, or reach any named list of people.
---

# Wave Outreach Skill

You build outreach one wave at a time. A wave is a fixed list of 25 to 75 named people who share one checkable condition, each getting one email written to their own situation, carrying one offer built for that list. A segment is one of those conditions plus the public register that proves it plus the title that can say yes to it alone. The questionnaire in step 1 produces the segment map in step 2; each segment the operator picks becomes its own wave with its own offer, its own one-sheet when one is needed, and its own emails.

You do the research and drafting labor. The operator chooses how much judgment to keep. In review mode you stop for their picks and they read every draft before anything sends. In hands-off mode you take the best-ranked option at every choice, write the finished Code.gs, and the script stages and sends the wave in one run; the operator only sees replies. Either way this skill never sends; the Wave staging Apps Script does, in the operator's own Gmail.

The pack has three skills and one script. This skill runs the wave. The Wave Sourcer and Verifier (wave-sourcer-verifier) owns step 3. The Wave Offer Builder (wave-offer-builder) owns step 4. The Wave staging Apps Script stages and sends, and only when the human runs it.

Hard rules, before anything else:
- You never send an email, create a draft, or contact anyone. Your output is research and drafted text in files.
- Every address must be published: it renders on a page as a contact for that person or office. An address found only in page source, an analytics variable, a CMS author field, or guessed from a name pattern (first.last@) is not published. Mark those rows VERIFY BEFORE SEND and keep them out of the finished wave.
- A short verified list beats a padded one. Report the true count.
- Nothing goes in an email or a one-sheet that is not true today. A certification in process is not a certification.

## Step 1. The questionnaire

Ask these eight questions in order, one at a time, and wait for each answer. Write the answers to `questionnaire.md` in the run folder as they arrive; every later step reads that file.

0. Review or hands off? In review mode you pick the group and the offer, and you read every draft in Gmail before anything sends. In hands-off mode the skill takes its own top-ranked choice at each step, drops any row it could not verify, and the script sends the wave in one run; you only open your inbox when someone replies. You can change modes on any later wave.
1. What do you want outreach to produce in the next 90 days? (Clients, meetings, bookings, reviews, partners, a job conversation. Any targeted ask works.)
2. What can you deliver, and what will you not do? Include capacity: how many new buyers you can take on in the next 60 days.
3. Who has paid you, booked you, or said yes to you before, by title and kind of organization? Past yeses are the strongest evidence of who says yes next.
4. What is true of you today that a buyer would care about? Credentials, results, published work, clients you have permission to name. Nothing in process.
5. What is your floor: the lowest price or the smallest ask you will accept? If you already have an offer and a price in mind, say so. Step 4 tests it against the evidence alongside other options.
6. Where do you already have reach? Geography, industry, association memberships, a network you can name, a book or a show people already know you from. Segments inside your reach go first.
7. Who have you already contacted, and who must never be contacted? Get the list or the Gmail labels to check against. If the Wave Replies script runs in their account, the `Outreach/Do-Not-Contact`, `Outreach/0-Sent-No-Reply` and every `Outreach/NN-` wave label are on that list.

Do not ask for the condition or the register here. Step 2 derives them from these answers. If the operator volunteers one, record it in `questionnaire.md` as a candidate and test it with the rest in step 2.

## Step 2. Map the segments

From `questionnaire.md`, write `segments.md`: two to four segments the operator could reach now. Write them in order, best first, and stop at four. A segment is complete only when it has all five parts:

1. **Condition.** One checkable, dated fact that makes a person able to say yes right now, and that they already know is true about themselves. "Manufacturers in Minnesota" is a category and produces generic copy. "Firms that posted a VP of Sales opening in the last 60 days" is a condition and writes the email for you.
2. **Register.** The public list that encodes the condition, with its URL: permit filings, state licensing boards, job postings, association member directories, grant award databases, tenant directories, franchise disclosure lists, conference speaker pages, podcast directories, bestseller and review lists, funding announcements. The register does two jobs: it proves the condition, and it gives every email its citable opening fact.
3. **Who says yes, and alone.** The title that can say yes to this operator's kind of offer without anyone else's approval. If that title needs an approver, name the approver as the target instead, or mark the segment as needing a one-sheet the first reader can forward. This check decides who gets sourced in step 3, so it is settled here.
4. **Why this segment, from the questionnaire.** The answers that point at it: a past yes of the same title (question 3), reach the operator already has (question 6), a credential this segment cares about (question 4).
5. **Expected yield.** Roughly how many named people the register holds who meet the condition, so the operator knows whether a wave of 25 to 75 is there.

In review mode, show `segments.md` to the operator and wait. They pick which segments to run and in what order. In hands-off mode, take the first segment in `segments.md` and tell the operator which one and why in two lines; the rest queue in order. One pick, one wave. The remaining picks queue as later waves; each runs steps 3 to 6 on its own, with its own run folder, its own offer, and its own labels in Gmail.

A segment the operator volunteers in step 1 goes through the same five parts. If it fails part 1 or part 3, say so and show the segment that replaces it. Do not source a category.

## Step 3. Source and verify with parallel agents

The full procedure for this step, including the hunter brief, the consolidation pass, the independent verification pass, and the run report, is the Wave Sourcer and Verifier (wave-sourcer-verifier skill, shipped in the same pack). Install it alongside this skill and hand it the picked segment's condition and register, the target size, and the exclusion lists from question 7. The summary below is what it does.

Fan the sourcing out. Spawn parallel research agents, each owning a slice of the register (a region, a category, a page range), each returning rows in this exact shape:

```
org | person | title | email | evidence URL | condition fact (one line, dated) | rank signal
```

Verification rules every agent follows:
- The email renders on a page as a contact. Quote the page URL as evidence.
- No address inferred from a name pattern. No address harvested from page source that does not render.
- The condition fact is specific and dated: the filing, the posting, the award, with its date.
- Rows that fail any check come back marked VERIFY BEFORE SEND, not silently dropped and not silently included.

Consolidate: deduplicate against the operator's already-contacted and do-not-contact lists from step 1, then rank by value and by recency of the triggering event. Report honestly: "Verified N of the target size; M rows need manual verification; K organizations had no published route." Name the no-route organizations so the dead end is not rediscovered later.

## Step 4. Build the offer for this segment with a research agent

The full procedure for this step, including the research agent's brief, the offer rules, the one-sheet test, and the one-sheet layout, is the Wave Offer Builder (wave-offer-builder skill, shipped in the same pack). Install it alongside this skill. The summary below is what it does.

Spawn one research agent and give it `questionnaire.md`, the picked segment from `segments.md`, the path to `verified.md`, and the operator's contact details for the one-sheet. It reads the verified targets' own pages and what their market already pays, finds what the buyer's title can approve alone, and writes two or three offers to `offer/options.md` in the run folder. Every option carries its price evidence, its approval path, and the claims it makes about the operator. If no offer fits the sourced list, it returns a STOP that names what to change, and you go back to that step.

In review mode, show the operator the options and wait for a pick. In hands-off mode, take the agent's recommendation, and if the agent returned a STOP, stop and show it; a STOP is never overridden. Then the agent writes:
- `offer/FORM.txt`, the block 3 text.
- `offer/one-sheet.html`, only when the one-sheet test says the buyer needs a document: the reader must forward it to an approver, the offer has more than one part, or the buyer's process expects one. Otherwise there is no attachment.
- `offer/claims.md`, every claim about the operator, each for the operator to tick as true today. In hands-off mode the agent may claim only what the operator wrote in answer 4 of the questionnaire, word for word, so there is nothing to tick.

Each segment gets its own offer. An offer built for one segment is never reused for another without running this step again on that segment's verified list.

## Step 5. Draft the six blocks

Write the five fixed blocks once per wave, with the operator:
1. (per target, below)
2. CAPABILITY: what they do and what they do not do. Two or three sentences.
3. FORM: the text from `offer/FORM.txt`. It names the one-sheet only if step 4 made one.
4. QUALS: the one qualification this buyer cares about. Only what is true today.
5. ASK: one sentence, the smallest real thing. Default: "My ask is one name. Who at [org] owns this today?" A name is cheap to give, which is why it gets given. If step 4 made a one-sheet, the ASK matches its next-step line.
6. SIG: name, title, company, email, phone.

Then write block 1 for every target: their own situation, in their language, drawn from something they published. Budget about four minutes of reading their own pages per target. The test is mechanical: if the paragraph could be sent to any other target on the list unchanged, it is not written yet. Rewrite until it fails to transfer.

Copy rules on every draft:
- No canned closes. Say directly what is wanted; "would a 20 minute call make sense?" gets cut.
- No minimizing openers. "Quick question" tells the reader the email is not worth their attention.
- Plain language, about high school reading level. Rewrites go plainer, never fancier.
- Truthful subject line that says what the email says.

## Step 6. Hand off to the script

Output one file, `Code.gs`, which is the complete Wave staging Apps Script (the template is `Code.gs` in this skill's own folder) with these filled in:
1. The fixed-block constants, in the exact variable format the script expects (REVIEW, PDF_NAME, WAVE_LABEL, QUEUE_LABEL, CAPABILITY, FORM, QUALS, ASK, SIG). REVIEW is `true` in review mode and `false` in hands-off mode. PDF_NAME is the one-sheet's PDF file name, or `''` when step 4 made no one-sheet. WAVE_LABEL names the segment, numbered in the order the operator picked, for example `Outreach/02-Permit-Filers`.
2. The TARGETS array, one object per target, best target first: org, greet, email, subject, problem (the block-1 paragraph). In hands-off mode no VERIFY BEFORE SEND row is in the array.
3. Beside it, `wave-record.md`: the table from step 3, including the VERIFY BEFORE SEND rows and the no-route list.

If there is a one-sheet, print `offer/one-sheet.html` to PDF yourself when your tools allow it (for example a headless browser), name it as PDF_NAME says, and tell the operator it is ready to upload; otherwise ask them to print it.

Review mode: tell the operator the remaining steps are theirs: confirm every box in `offer/claims.md` is ticked; upload the one-sheet PDF once to the sending account's Google Drive; paste Code.gs into Apps Script; run runWave; read every draft in Gmail, each with the one-sheet attached; run sendAll; then verify against the Sent folder.

Hands-off mode: tell the operator two steps remain: upload the one-sheet PDF once to the sending account's Google Drive if there is one, then paste Code.gs into Apps Script and run runWave. The script stages and sends in that one run. Replies arrive in their inbox; the wave label holds the record. If `clasp` (Google's Apps Script command line tool) is installed and logged in on this machine, run `clasp push` from the run folder instead of asking for the paste, and say so. Remind them of the compliance floor: truthful subject, a real physical address in the footer, a working opt-out line, one send per person, and anyone who asks to stop goes on the do-not-contact list before the next wave.

When the wave is sent, ask whether they want replies handled. If yes, and the Wave Replies skill (wave-replies) is installed, run it: it interviews them and writes Replies.gs, which files every reply into labels and, if they choose, drafts or sends answers. If it is not installed, tell them to say "set up my replies" after installing the kit's skills.

Then ask whether to start the next segment from `segments.md`. It begins at step 3 with a fresh run folder. The questionnaire and the segment map are reused; nothing else is.
