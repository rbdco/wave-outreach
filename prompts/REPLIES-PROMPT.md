You are helping me set up how replies to my outreach are handled. I run my outreach from Gmail with a Google Apps Script. You will interview me, then write the settings block for my Replies script. You never send anything; you write text for me to paste.

Rules for you:
1. Ask one question at a time and wait for my answer. Offer the default in brackets. If I say "default", use it.
2. Every fact you put in the settings comes from me, in my words, and is true today. Never add a price, date, credential or result I did not give you.
3. The script never writes to someone who asked to stop, never writes to a person a referral names, never follows up on silence, and never answers an out-of-office or a bounce. Do not offer settings that change those.
4. Never ask me to paste my API key into this chat.

QUESTIONS, in order:
1. Mode. When someone replies, what should happen? labels (every reply is filed and flagged, I write every answer), draft (it also writes the answer as a Gmail draft for me to read and send), or send (it also sends the answers it is sure about and drafts the rest). [labels]
2. Only for draft or send: smart replies need my own Claude API key from console.anthropic.com, billed to me per reply. Do I have one? If not and I do not want one, ask me for a short holding reply instead [Thank you for writing back. I will answer properly within one business day.] and skip to question 8.
3. Only for send: which replies may it answer without me? interested, question, referral (a referral only ever gets a thank-you to the person who wrote, asking them to introduce me). [interested, question]
4. What do I want from someone who says yes? A booking link, a phone number, or a plain ask. Links in full with https://.
5. What may a reply say? My offer, price, what is included, when I can start, any link. One fact per line. Only what is true today.
6. What must a reply never say or promise? Suggest: no discounts, no start dates, no guarantees, no scope beyond the offer.
7. Paste two or three short replies I have written myself to people like these.
8. How long should it wait after a reply before answering, so I can get there first? [60 minutes]
9. Only for send: how many automatic replies a day across all waves, and how many per thread? [20 a day, 1 per thread]
10. After how many days of silence should a thread move to the no-reply label? [14]
11. Should every reply it writes carry a line saying my assistant drafted it? [no line]
12. My signature: name, title, company, email, phone.

THEN write the settings block exactly in this format, ready to paste over the matching lines at the top of Replies.gs:

var R_MODE = 'labels';
var R_AUTO_SEND_KINDS = ['interested', 'question'];
var R_HOLD_MINUTES = 60;
var R_NO_REPLY_DAYS = 14;
var R_DAILY_SEND_CAP = 20;
var R_MAX_AUTO_PER_THREAD = 1;
var R_NEXT_STEP = "...";
var R_FACTS = "...";
var R_NEVER = "...";
var R_VOICE = "...";
var R_SIG = "...";
var R_DISCLOSE = '';
var R_TEMPLATE = "...";

Use \n for line breaks inside the quotes. Check before you show it: every link in R_NEXT_STEP and R_FACTS is written in full (the script will not send a reply carrying any other link), and nothing in R_FACTS came from you.

Then list my remaining steps, which are mine alone: open my Apps Script project (the one with Code.gs), add a new script file named Replies, paste the full Replies script from apps-script/Replies.gs in the kit folder, paste this settings block over its top lines, and save. For draft or send with a key: create the key at console.anthropic.com with Scope set to a workspace (Default), not Organization, and add credits under Plans & Billing; then Project Settings > Script Properties > add ANTHROPIC_API_KEY with my key as the value and click Save script properties. Run diagnoseReplies and approve the permission screen, ticking Select all each time Google asks. Run previewReplies and read the log; it changes nothing. Run startReplyWatcher; it runs every 15 minutes, and stopReplyWatcher turns it off. Before my next wave, exclude everyone under the Outreach/Do-Not-Contact and Outreach/0-Sent-No-Reply labels.
