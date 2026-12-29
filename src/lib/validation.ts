/** Validation rules shared by the browser and the server. */

export type Errors<T> = Partial<Record<keyof T, string>>;

export interface NewsletterInput { firstName: string; email: string; consent: boolean }
export interface ContactInput { name: string; email: string; subject: string; message: string }

const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
/** Single-line fields: no line breaks or control characters. */
const line = (v: unknown) => str(v).replace(/[\u0000-\u001f\u007f]+/g, " ");

function checkEmail(email: string) {
  if (!email) return "Please enter your email address.";
  if (email.length > 254 || !EMAIL.test(email)) return "Please check your email address. It should look like name@example.com.";
}

export function validateNewsletter(raw: Record<string, unknown>) {
  const data: NewsletterInput = { firstName: line(raw.firstName), email: line(raw.email).toLowerCase(), consent: raw.consent === true };
  const errors: Errors<NewsletterInput> = {};
  if (!data.firstName) errors.firstName = "Please enter your first name.";
  else if (data.firstName.length > 60) errors.firstName = "Please use 60 characters or fewer.";
  else if (/https?:|www\.|[<>]/i.test(data.firstName)) errors.firstName = "Please enter just your first name.";
  const email = checkEmail(data.email);
  if (email) errors.email = email;
  if (!data.consent) errors.consent = "Please tick the box so we have your permission to email you.";
  return { data, errors };
}

export function validateContact(raw: Record<string, unknown>) {
  const data: ContactInput = { name: line(raw.name), email: line(raw.email), subject: line(raw.subject), message: str(raw.message) };
  const errors: Errors<ContactInput> = {};
  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > 100) errors.name = "Please use 100 characters or fewer.";
  const email = checkEmail(data.email);
  if (email) errors.email = email;
  if (!data.subject) errors.subject = "Please add a subject.";
  else if (data.subject.length > 150) errors.subject = "Please use 150 characters or fewer.";
  if (data.message.length < 10) errors.message = "Please write a message of at least 10 characters.";
  else if (data.message.length > 4000) errors.message = "Please keep your message under 4,000 characters.";
  return { data, errors };
}
