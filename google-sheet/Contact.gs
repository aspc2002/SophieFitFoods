/**
 * Sophie FitFoods contact form: emails website messages to Sophie.
 * Its own project at script.google.com, separate from the waitlist script.
 * Deploy > New deployment > Web app, "Execute as: Me", "Who has access: Anyone".
 */
const SEND_TO = 'sophiefitfoods@outlook.com';
const MAX_PER_TEN_MINUTES = 15;
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i;

function doGet() {
  return ContentService.createTextOutput('The Sophie FitFoods contact form is ready.');
}

function doPost(e) {
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    if (!raw || raw.length > 20000) return fail('Something went wrong. Please refresh the page and try again.');
    const body = JSON.parse(raw);

    // Bots fill in the hidden field or send the form instantly.
    if (!body || body.website || !(body.elapsed >= 1500)) return fail('Please wait a moment and try again.');

    const name = line(body.name), email = line(body.email), subject = line(body.subject);
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const errors = {};
    if (!name || name.length > 100) errors.name = 'Please enter your name.';
    if (email.length > 254 || !EMAIL.test(email)) errors.email = 'Please check your email address. It should look like name@example.com.';
    if (!subject || subject.length > 150) errors.subject = 'Please add a subject.';
    if (message.length < 10 || message.length > 4000) errors.message = 'Please write a message of 10 to 4,000 characters.';
    if (Object.keys(errors).length) return json({ errors: errors });
    if (tooMany()) return fail('We’re getting lots of messages right now. Please try again in ten minutes.');

    MailApp.sendEmail({
      to: SEND_TO,
      replyTo: email,
      name: 'Sophie FitFoods website',
      subject: 'Website message: ' + subject,
      body: 'From: ' + name + '\nEmail: ' + email + '\nSubject: ' + subject + '\n\n' + message +
        '\n\n--\nSent from the contact form on sophiefitfoods.com. Press Reply to answer ' + email + '.',
    });
    return json({ status: 'sent' });
  } catch (err) {
    console.error(err);
    return fail('Something went wrong, so your message has not been sent. Please email ' + SEND_TO + ' instead.');
  }
}

function tooMany() {
  const cache = CacheService.getScriptCache();
  const key = 'n' + Math.floor(Date.now() / 600000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 1200);
  return count > MAX_PER_TEN_MINUTES;
}

/** One line of text, with no line breaks that could alter the email's headings. */
function line(value) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '';
}

function fail(message) { return json({ message: message }); }

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
