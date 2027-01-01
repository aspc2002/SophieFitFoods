# Sophie FitFoods

The website for Sophie FitFoods: eating well after 40, built around the four-colour plate.
Made with Next.js, TypeScript and Tailwind CSS.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Then open http://localhost:3000. To try the forms without any accounts, set `NEWSLETTER_PROVIDER=file`
and `CONTACT_PROVIDER=file` in `.env.local`. Entries are saved in the `.data` folder.

## Change the content

| What | Where |
| --- | --- |
| Social links, business details, signup consent wording | `src/content/site.ts` |
| Homepage and About text, nutrition disclaimer | `src/content/pages.ts` |
| The four colours | `src/content/colours.ts` |
| Recipes | `src/content/recipes.ts` |
| Photos | `photos/`, then run `npm run images` |

**Add a recipe:** copy a block in `recipes.ts`, change it, and give it the highest `order` number.
**Swap a photo:** put a new `.jpg` in `photos/` with the same name, run `npm run images`, and update
`src/content/photo-credits.json`. **Sophie's portrait** is `photos/sophie.jpg` and needs no credit.

## Publish it

The site can be published in two ways.

### Option 1: full site, with working forms (recommended for launch)

The forms need a server, so use a host that runs Next.js, such as Vercel:

1. Import this repository at vercel.com.
2. Add the environment variables below, including `NEXT_PUBLIC_SITE_URL`.
3. Deploy, then connect your domain.

### Option 2: GitHub Pages

GitHub Pages is free but only serves files. It can't process forms, so they tell visitors honestly that
nothing was saved. In **Settings > Pages**, set **Source** to **GitHub Actions**. Every push then publishes the site.

To make the forms work from GitHub Pages, publish Option 1 too, then:

- on the full site, set `ALLOWED_ORIGINS` to the Pages address, for example `https://yourname.github.io`
- in GitHub, add a repository variable `API_BASE_URL` with the full site's address, and publish again

## Switch on the waitlist

Without these settings the form tells people that the list isn't open and that nothing was saved.

### Google Sheet (works on GitHub Pages, no server needed)

1. Create a Google Sheet and open **Extensions > Apps Script**.
2. Replace everything there with `google-sheet/Code.gs` and save.
3. **Deploy > New deployment > Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
4. Put the link ending in `/exec` in `waitlistSheetUrl` in `src/content/site.ts`.
5. Join the list yourself and check that a row appears.

Keep the sheet private. After changing the script, use **Deploy > Manage deployments > Edit > New version**.
Send the emails through a mailing service with an unsubscribe link, not from an ordinary inbox.

### Brevo

1. Create a contact list and note its number.
2. In **Contacts > Settings > Contact attributes**, add these **text** attributes:
   `CONSENT_AT`, `CONSENT_VERSION`, `CONSENT_TEXT`, `SIGNUP_SOURCE`. Without them, proof of consent may not be kept.
3. Create an API key.
4. Set `NEWSLETTER_PROVIDER=brevo`, `BREVO_API_KEY` and `BREVO_LIST_ID`.
5. Recommended: create a double opt-in template and set `BREVO_DOI_TEMPLATE_ID` and `BREVO_DOI_REDIRECT_URL`.
   People then confirm by email before joining, which is stronger proof of consent.

### Mailchimp

1. In your audience, add **text** merge fields with the tags `CONSENTAT`, `CONSENTVER` and `SOURCE`.
2. Set `NEWSLETTER_PROVIDER=mailchimp`, `MAILCHIMP_API_KEY` and `MAILCHIMP_AUDIENCE_ID`.

Mailchimp signups always confirm by email.

## Switch on the contact form

Set `CONTACT_PROVIDER=brevo`, `BREVO_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`
(a sender address you have verified in Brevo).

Test both forms yourself after switching them on. `.env.example` explains every setting.

### Contact form by email (works on GitHub Pages)

Create a project at script.google.com, paste `google-sheet/Contact.gs`, deploy it as a web app (**Me** / **Anyone**)
and put the `/exec` link in `contactFormUrl` in `src/content/site.ts`. Keep it separate from the waitlist script.

## Spam protection

Both forms use a hidden trap field, a minimum fill time, an origin check and a limit on attempts per visitor.
The limit is counted in memory by each server, so add your host's firewall or a CAPTCHA if you get heavy abuse.

## Before you launch

- [ ] Before selling anything, add the owner, address and NIF to `legal` in `src/content/site.ts`
- [ ] Add social links
- [ ] Connect the forms and send yourself a test
- [ ] Have the privacy policy and legal notice checked by someone qualified
- [ ] Ideally, replace the borrowed photos with your own

## Photos

The photos are licensed under Creative Commons Attribution 2.0. Keep the `/photo-credits` page for as long as you use them.
The licence details come from the Open Images dataset and Flickr.

## Troubleshooting: the live site shows plain text

If GitHub Pages shows an unstyled page of notes (this README) instead of the website, **Settings > Pages > Source**
is set to "Deploy from a branch". GitHub then runs its own "pages build and deployment" job, which overwrites the site.
Set **Source** to **GitHub Actions**, then re-run "Publish to GitHub Pages" in the Actions tab.
