/**
 * Sophie FitFoods waitlist: saves website sign-ups to this Google Sheet.
 *
 * Paste this into Extensions > Apps Script in the sheet, then
 * Deploy > New deployment > Web app, with "Execute as: Me" and "Who has access: Anyone".
 * "Anyone" lets the website send a sign-up. It does not let anyone see the sheet.
 *
 * @OnlyCurrentDoc  (the script may only touch this one spreadsheet)
 */

// Must match `consent` in src/content/site.ts. If that wording changes, update it here and
// choose Deploy > Manage deployments > Edit > New version.
const CONSENT_VERSION = '2026-12-v1';
const CONSENT_TEXT = 'Yes, please email me news about Sophie’s Diet Planner, plus recipes and healthy eating ideas from Sophie FitFoods. I can unsubscribe at any time.';

const TAB = 'Waitlist';
const HEADINGS = ['Joined at', 'First name', 'Email', 'Consent wording', 'Consent version', 'Page'];
const MAX_PER_MINUTE = 200;
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/;

function doGet() {
  return ContentService.createTextOutput('The Sophie FitFoods waitlist is ready.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    if (!raw || raw.length > 5000) return fail('Something went wrong. Please refresh the page and try again.');
    const body = JSON.parse(raw);

    // Bots fill in the hidden field or send the form instantly.
    if (!body || body.website || !(body.elapsed >= 1500)) return fail('Please wait a moment and try again.');
    if (body.consentVersion !== CONSENT_VERSION) return fail('This page has been updated. Please refresh it and try again.');

    const firstName = clean(body.firstName);
    const email = clean(body.email).toLowerCase();
    const errors = {};
    if (!firstName || firstName.length > 60 || /https?:|www\.|[<>]/i.test(firstName)) errors.firstName = 'Please enter just your first name.';
    if (email.length > 254 || !EMAIL.test(email)) errors.email = 'Please check your email address. It should look like name@example.com.';
    if (body.consent !== true) errors.consent = 'Please tick the box so we have your permission to email you.';
    if (Object.keys(errors).length) return json({ errors: errors });

    lock.waitLock(20000);
    if (tooMany()) return fail('Lots of people are joining right now. Please try again in a minute.');

    const sheet = getTab();
    const last = sheet.getLastRow();
    const known = last > 1 ? sheet.getRange(2, 3, last - 1, 1).getDisplayValues() : [];
    // Someone already on the list gets the same answer, so the form never reveals who has joined.
    if (!known.some(function (row) { return row[0].toLowerCase() === email; })) {
      sheet.appendRow([new Date(), safe(firstName), safe(email), CONSENT_TEXT, CONSENT_VERSION, safe(clean(body.page).slice(0, 200))]);
      SpreadsheetApp.flush();
    }
    return json({ status: 'subscribed' });
  } catch (err) {
    console.error(err);
    return fail('Something went wrong, so your details have not been saved. Please try again in a few minutes.');
  } finally {
    lock.releaseLock();
  }
}

function getTab() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADINGS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADINGS.length).setFontWeight('bold');
  }
  return sheet;
}

function tooMany() {
  const cache = CacheService.getScriptCache();
  const key = 'n' + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count > MAX_PER_MINUTE;
}

function clean(value) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '';
}

/** Stops a spreadsheet treating what someone typed as a formula. */
function safe(value) {
  return /^[=+\-@']/.test(value) ? "'" + value : value;
}

function fail(message) { return json({ message: message }); }

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
