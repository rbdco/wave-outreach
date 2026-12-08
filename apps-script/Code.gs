/**
 * WAVE STAGING SCRIPT. One paste, one run, per wave.
 * Two ways to run it. Your rule.
 *   REVIEW = true:  run runWave, read every draft in Gmail, then run sendAll yourself.
 *   REVIEW = false: run runWave once. It stages every draft with the one-sheet and sends them. Hands off.
 * Step by step is still here: diagnose -> previewAll -> stageAll -> previewSend -> sendAll.
 * Nothing here sends except sendAll (or runWave with REVIEW = false), and only to addresses in TARGETS.
 * PDF_NAME is optional. Set it when the wave has a one-sheet; leave it '' when it does not.
 */

var REVIEW      = true;  // true = you read the drafts before anything sends. false = runWave sends them.
var PDF_NAME    = '';   // the one-sheet PDF in this account's Drive, one copy. '' = no attachment.
var WAVE_LABEL  = 'Outreach/01-Wave-Name';
var QUEUE_LABEL = 'Outreach/0-Queued';

// ---- The fixed blocks. Change once, every draft changes. --------------------

var CAPABILITY = "What you do, and what you do not do. Two or three sentences.";

// Paste offer/FORM.txt here. Say a one-page description "is attached" only when PDF_NAME is set.
var FORM = "The offer, the price or the ask, and how the buyer is able to pay or say yes. " +
           "Name what makes it easy to say yes.";

var QUALS = "The qualification the buyer cares about. Only what is true today.";

function ASK(org) {  // the smallest real thing: a name, a booking, a yes to a review copy
  return "My ask is one name. Who at " + org + " owns this today?";
}

var SIG = "Your Name\nTitle\nCompany\nemail | phone";

// ---- Targets. `problem` is written per target and must not be swappable. ----

var TARGETS = [
  { org: 'Example Org', greet: 'First', email: 'first.last@example.com',
    subject: 'Subject written to their situation',
    problem: "Their own situation, in their language, from something they published. " +
             "Test: this paragraph could not be sent unchanged to anyone else on the list."
  }
  // ... one object per target, in rank order, best first.
];

// ---- Plumbing. Rarely edited. ----------------------------------------------

function buildBody(t) {
  return [t.greet ? t.greet + ',' : '', t.problem, CAPABILITY, FORM, QUALS, ASK(t.org), SIG]
    .filter(String).join('\n\n');
}

function draftAddr_(d) {
  return String(d.getMessage().getTo() || '').toLowerCase()
    .replace(/^.*</, '').replace(/>.*$/, '').trim();
}

function getPdf_(name) {
  var files = DriveApp.getFilesByName(name);
  if (!files.hasNext()) {
    throw new Error('STOP: "' + name + '" is not in this account\'s Drive. Nothing was created.');
  }
  return files.next().getBlob().setName(name);
}

function checkFormVsPdf_() {
  // FORM must not promise an attachment the wave does not carry.
  if (!PDF_NAME && /attach/i.test(FORM)) {
    return 'FORM mentions an attachment but PDF_NAME is empty. Fix FORM or set PDF_NAME.';
  }
  return '';
}

function diagnose() {
  var out = ['Account: ' + Session.getActiveUser().getEmail()];
  if (PDF_NAME) {
    var it = DriveApp.getFilesByName(PDF_NAME), c = 0;
    while (it.hasNext()) { c++; it.next(); }
    out.push((c ? 'FOUND (' + c + ')' : 'MISSING') + '  ' + PDF_NAME);
    if (c > 1) { out.push('WARNING: ' + c + ' copies. The script attaches the FIRST match. Delete the stale ones.'); }
  } else {
    out.push('No attachment by design (PDF_NAME is empty).');
  }
  var formCheck = checkFormVsPdf_();
  if (formCheck) { out.push('WARNING: ' + formCheck); }
  var allow = allowlist_(), staged = 0;
  GmailApp.getDrafts().forEach(function (d) { if (allow[draftAddr_(d)]) { staged++; } });
  out.push('Drafts in mailbox: ' + GmailApp.getDrafts().length);
  out.push('Drafts matching this wave: ' + staged + ' (expect ' + TARGETS.length + ' after stageAll)');
  Logger.log(out.join('\n'));
  return out.join('\n');
}

function upsertDraft_(email, subject, body, opts) {
  // Delete and recreate, never update. Draft handles go stale as soon as a human
  // opens the draft, and update() then throws "Not found".
  GmailApp.getDrafts().forEach(function (d) {
    var addr = ''; try { addr = draftAddr_(d); } catch (e) { return; }
    if (addr !== email.toLowerCase()) { return; }
    try { d.deleteDraft(); } catch (e) { try { d.getMessage().moveToTrash(); } catch (e2) {} }
  });
  var d2 = GmailApp.createDraft(email, subject, body, opts);
  var thread = d2.getMessage().getThread();
  [WAVE_LABEL, QUEUE_LABEL].forEach(function (n) {
    (GmailApp.getUserLabelByName(n) || GmailApp.createLabel(n)).addToThread(thread);
  });
}

function runWave() {
  // One step. Stages every draft, then sends them when REVIEW is false.
  var formCheck = checkFormVsPdf_();
  if (formCheck) { throw new Error('STOP: ' + formCheck + ' Nothing was created.'); }
  var staged = stageAll();
  if (REVIEW) {
    Logger.log('REVIEW MODE. Staged ' + staged + ' drafts under ' + WAVE_LABEL + '. Read them in Gmail, then run sendAll.');
    return staged;
  }
  var sent = sendAll();
  Logger.log('HANDS-OFF MODE. Staged ' + staged + ', sent ' + sent + '. Replies arrive in your inbox; ' + WAVE_LABEL + ' holds the record.');
  return sent;
}

function previewAll() { return run_(false); }
function stageAll()   { return run_(true);  }

function run_(write) {
  if (!write) {
    TARGETS.forEach(function (t) { Logger.log('WOULD STAGE: ' + t.email + '  ' + t.subject); });
    Logger.log('Preview only. ' + TARGETS.length + ' drafts would be created. Nothing written.');
    return TARGETS.length;
  }
  var formCheck = checkFormVsPdf_();
  if (formCheck) { throw new Error('STOP: ' + formCheck + ' Nothing was created.'); }
  var opts = {};
  if (PDF_NAME) { opts.attachments = [getPdf_(PDF_NAME)]; }   // throws before anything is created
  // Reverse rank order, so the best target ends up at the top of the Drafts list.
  TARGETS.slice().reverse().forEach(function (t) {
    upsertDraft_(t.email, t.subject, buildBody(t), opts);
  });
  Logger.log('DONE. ' + TARGETS.length + ' drafts created or replaced.');
  return TARGETS.length;
}

function allowlist_() {
  var a = {};
  TARGETS.forEach(function (t) { a[t.email.toLowerCase()] = true; });
  return a;
}

function previewSend() { return runSend_(false); }
function sendAll()     { return runSend_(true);  }

function runSend_(write) {
  var allow = allowlist_(), byEmail = {};
  GmailApp.getDrafts().forEach(function (d) {
    var addr = ''; try { addr = draftAddr_(d); } catch (e) { return; }
    if (!allow[addr]) { return; }
    var prev = byEmail[addr];
    if (!prev || d.getMessage().getDate() > prev.getMessage().getDate()) { byEmail[addr] = d; }
  });

  var queued = GmailApp.getUserLabelByName(QUEUE_LABEL);
  var sent = 0, would = 0, missing = [], noAttach = [];

  Object.keys(allow).forEach(function (e) {
    var d = byEmail[e];
    if (!d) { missing.push(e); return; }
    if (PDF_NAME && d.getMessage().getAttachments().length === 0) { noAttach.push(e); return; }
    if (write) {
      var msg = d.send();
      sent++;
      // Gmail drops a draft's labels when it sends, so the wave label goes on the sent thread here.
      var thread = msg.getThread();
      (GmailApp.getUserLabelByName(WAVE_LABEL) || GmailApp.createLabel(WAVE_LABEL)).addToThread(thread);
      if (queued) { queued.removeFromThread(thread); }
      Logger.log('SENT: ' + e);
      Utilities.sleep(400);
    } else {
      would++;
      Logger.log('WOULD SEND: ' + e + (PDF_NAME ? '  (attachment present)' : '  (no attachment by design)'));
    }
  });

  var lines = [write ? ('DONE. Sent ' + sent + ' of ' + TARGETS.length + '.')
                     : ('Preview: would send ' + would + ' of ' + TARGETS.length + '. Nothing sent.')];
  if (missing.length)  { lines.push('NO DRAFT (run stageAll first): ' + missing.join(', ')); }
  if (noAttach.length) { lines.push('SKIPPED, NO ATTACHMENT: ' + noAttach.join(', ')); }
  if (write) { lines.push('Now verify against the Sent folder before changing any status.'); }
  Logger.log(lines.join('\n'));
  return write ? sent : would;
}
