---
name: wave-sourcer-verifier
description: Source and verify the email recipients for one outreach wave using a swarm of parallel research agents, then an independent verification pass. Owns step 3 of the Wave Outreach Skill. Use whenever the user says "source the wave", "build the target list", "find the addresses", "verify the list", "run the sourcer", or has picked a register and needs 25 to 75 named people with published addresses. Never sends anything and never creates a draft.
---

# Wave Sourcer and Verifier

This is the part of a wave that most tools sell you as a database. Here it is done by research agents working in parallel, reading public pages, and writing down only what they can prove. You run it once per wave, after the operator has picked a register (step 2 of the Wave Outreach Skill) and before the offer is built (step 4) or any email is drafted (step 5).

Install: save this file as `~/.claude/skills/wave-sourcer-verifier/SKILL.md`. The Wave Outreach Skill calls it at step 3. It also runs on its own: say "source the wave" and give it the four inputs below.

## What it produces

One run folder with these files:

1. `hunters/<letter>.md`, one per hunter agent, written one row at a time as each row is found.
2. `verified.md`, the consolidated table after the verification pass, best row first.
3. `holds.md`, every row that failed a check, marked VERIFY BEFORE SEND with the reason.
4. `no-route.md`, every organization that was checked and had no published way in, so nobody rediscovers the dead end.
5. `run-report.md`, the true counts and what ground produced yield, in the format at the end of this file.

The `verified.md` rows are what the Wave Offer Builder reads in step 4, and they feed the TARGETS array in step 6 of the Wave Outreach Skill. The offer builder writes its files to an `offer/` folder inside this same run folder. Nothing in `holds.md` or `no-route.md` ever reaches the offer research or the array.

## Four inputs, before any agent starts

Get these from the operator, or from the wave skill's step 1 and step 2 output:

1. The condition. One checkable, dated fact that makes a person able to say yes right now.
2. The register. The public list the operator picked, with its URL and how it is sliced (by region, letter, category, page range, date).
3. The target size. 25 to 75 people. Set the cap, and stop at it.
4. The exclusion lists. Everyone already contacted, and everyone who must never be contacted. Get names and domains, not a description.

If any of the four is missing, ask for it. Do not start hunting on a category ("consultants in Texas"). A category produces a padded list of people who cannot say yes.

## The verification bar

Every rule below outranks speed, count, and the cap.

- An address counts only where it renders on a page as a contact for that person or that office. The agent opened the page, read the address off the rendered text, and can quote the line it sat in.
- An address does not count when it was found only in page source, a mailto that does not render, an analytics or CMS field, a PDF metadata field, a WHOIS record, or a third-party directory. Those are leads, and a lead means "go find the page where it renders."
- No address is ever built from a name pattern. Not first.last@, not initial-last@, not "the company uses first@ so this person is probably first@." One address that someone else at the company published proves nothing about this person.
- A person on a role inbox (info@, hello@, contact@, rfp@) is a separate class, PUBLISHED_ROLE_INBOX. It is a real route, it is counted separately, and the email to it opens by naming the person you want it to reach.
- A dead or parked domain is NO_ROUTE, not "verify later." If the site does not load or the domain is for sale, the row is closed with phone or form as the only route noted.
- A pattern from a paid verification tool is a second signal, never a substitute for a rendered page. If the operator has such a tool, its result goes in the notes column and the route class does not change.

## The row shape

Every hunter writes rows in exactly this shape, one row per person, best evidence first:

```
org | person | title | email | route | evidence URL | evidence quote | condition fact, dated | rank signal | notes
```

- route: one of PUBLISHED_PERSONAL, PUBLISHED_ROLE_INBOX, FORM, NO_ROUTE.
- evidence URL: the page where the address renders. Not the homepage unless the address renders on the homepage.
- evidence quote: the rendered line the address sat in, copied exactly. This is what the verifier re-checks.
- condition fact, dated: the filing, the posting, the award, the listing, with its date. This is what block 1 of the email cites.
- rank signal: why this row should go early or late. Recency of the triggering event first, then size of the yes they can give alone.
- notes: anything a later reader needs. A location that could not be confirmed, a domain that redirected, a second address seen elsewhere.

## Phase 1. The hunt, in parallel

Spawn one hunter agent per slice of the register. Four to six hunters is the working range. Each hunter owns one slice and one surface, and never reads another hunter's file.

Give every hunter the same brief:

1. Your slice: the exact part of the register you own (letters A to F, the Midwest page, listings dated after June 1, page range 1 to 10).
2. Your cap: the target size divided by the number of hunters, plus three. Stop at the cap.
3. The condition and the exclusion lists, verbatim.
4. The verification bar and the row shape, verbatim.
5. Your output file: `hunters/<letter>.md`. Write the header first, then append each row the moment it clears the bar. Never hold rows in memory for a final write. An agent that dies with rows unwritten produces nothing.
6. Record every source you tried that refused you: the URL, the HTTP code, and the byte count of what came back. A run that reports no blocked sources is a run that did not fetch.
7. Report your true count at the end: rows written, rows that failed the bar, organizations with no route.

What a hunter does with each candidate, in order:

1. Confirm the person is on the register and the condition fact is dated. No fact, no row.
2. Check the exclusion lists. A match is dropped on sight and noted as excluded, not written as a row.
3. Go to the person's own domain, or the office's own domain. Open the contact page, the team page, the about page, the footer. Read for a rendered address.
4. If nothing renders, try the surfaces that actually publish addresses: staff directories at public bodies and associations, podcast guest pages that link the guest's own site, member spotlights that link the member's own domain, contributor bios at trade publications, sales and partnerships pages, press pages that name a person for inquiries.
5. Skip the surfaces that never publish a personal address, so no time goes there: conference speaker bios and agendas, press releases that quote an executive, university advisory boards, corporate leadership pages, speaker bureaus. These prove a name and a title. They do not give a route.
6. If a directory renders only in a browser (the fetch returns an empty shell or a few hundred bytes of script), say so in the blocked list and use a browser tool if one is available. Do not read the address out of the script.
7. Write the row with its route class. PUBLISHED_PERSONAL when the person's own address renders. PUBLISHED_ROLE_INBOX when only the office address renders. FORM when the only route is a contact form. NO_ROUTE when nothing renders and the domain is dead, parked, or contact-free.

A hunter that hits a wall stays on its own slice and reports the wall. It does not wander into another hunter's slice to make its number.

## Phase 2. Consolidate

When every hunter has reported, one consolidator agent merges the hunter files:

1. Deduplicate by email, then by person plus organization. Two hunters finding the same person is normal. Keep the row with the better evidence URL and note the duplicate.
2. Run the exclusion lists again against the merged table, by name and by domain. The hunters checked; the consolidator checks again.
3. Strike any row whose evidence URL is a third-party directory, a search result, or a cached page. Move it to `holds.md` with the reason "evidence not on the person's own page."
4. Rank: most recent triggering event first, then the largest yes the person can give alone, then the strength of the route (personal before role inbox before form).
5. Cut at the cap. Rows that cleared the bar but fell below the cap go in `run-report.md` under "verified, not banked," with their evidence, so the next wave starts from them.

## Phase 3. Verify, independently

Every row in the consolidated table gets re-checked by an agent that did not source it. Split the table across two or three verifier agents. Each verifier, for each row:

1. Opens the evidence URL fresh. Not a cache, not the hunter's notes.
2. Confirms the evidence quote renders on that page today. Strips the page to text and searches for the address string.
3. Confirms the domain of the address is live: the site loads and is the organization the row names.
4. Confirms the person still holds the title on the same page or another page on the same domain. A person who left is a hold, with the note "title not confirmed."
5. Confirms the condition fact at its own source. The posting is still up, the filing is on the register, the award is on the list.
6. Marks the row VERIFIED, or moves it to `holds.md` as VERIFY BEFORE SEND with the check that failed, one line, specific.

A verifier never repairs a row. If the address on the page differs from the address in the row, the row goes to holds with both addresses noted. The operator decides.

Sample the verifiers too. The consolidator opens three verified rows at random and repeats the check. If any of the three fails, the whole verification pass runs again with fresh agents.

## Phase 4. Report the truth

`run-report.md` carries these sections, in this order, with counts recomputed from the files, not from memory:

```
Wave: <name>          Date: <date>          Register: <URL>
Condition: <one line>
Target size: N        Cap: N

Rows verified:            N   (PUBLISHED_PERSONAL n, PUBLISHED_ROLE_INBOX n, FORM n)
Rows on hold:             N   (in holds.md, each with its failed check)
Organizations, no route:  N   (in no-route.md)
Excluded on sight:        N   (already contacted n, do-not-contact n)
Verified, not banked:     N   (below the cap; carried to the next wave)

Ground that produced yield: <which surfaces, with the count each gave>
Ground that produced nothing: <which surfaces, with the HTTP code or the reason>
Blocked sources: <URL, HTTP code, bytes returned>
Location or title unconfirmed, deliberately excluded: <names>
```

Then two sentences the operator needs before drafting:

- The reachability of this segment, as measured: "n of N organizations published a personal address." If the rate is under one in five, say so, and say that more agents will not raise it. Reachability is a property of the segment. When the real buyers gate themselves behind forms and schedulers, the honest routes are a warm list, a form-channel wave, or the operator by hand on LinkedIn, and the report says which.
- The short list beats the padded one. A 31-row verified wave is a wave. A 60-row wave with 29 holds is 31 rows and a to-do list.

## Without Claude Code

A single chat assistant cannot spawn agents, and it will invent addresses that look right. Run the same routine by hand with one change: the operator is the hunter, and the assistant is the consolidator and the report writer.

1. Give the assistant the four inputs and the row shape.
2. Bring it candidates from the register one at a time, and paste the rendered contact line and its URL. It writes the row. It never proposes an address; it may propose a page to check.
3. When the table reaches the cap, the operator re-opens every evidence URL once more and marks each row VERIFIED or hold.
4. The assistant writes the run report from the table.

Slower, and the addresses are real.

## What this does not do

- It does not send, draft, or stage anything. The operator's own script does that, after the operator reads every draft.
- It does not buy data or call a verification API on its own. If the operator has one, its output is a note on the row.
- It does not fill a target size the segment cannot fill. It reports the ceiling and stops.
- It does not touch anyone on the exclusion lists, at any phase, for any reason.
