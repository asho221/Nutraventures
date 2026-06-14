# Nutra Ventures — website

A fast, multi-page static site. No build step, no frameworks — just HTML, one
stylesheet and one small script. That's deliberate: it deploys to Vercel with
zero configuration and you can edit any page by opening it and changing the text.

## Files

```
index.html          Home
about.html          About
capabilities.html   Capabilities (process, formats, services)
products.html       Product categories + botanicals
certifications.html Certifications & quality (COA)
contact.html        Request-a-quote form + contact details
styles.css          All styling (edit colours/type here, once)
script.js           Mobile menu, scroll reveal, contact form
```

---

## 1. Edit these before you publish

Open each file and replace every placeholder wrapped in `[[ ... ]]`, plus the
form key. Tip: use your editor's "Find in all files" for the text in **bold**.

| Find | Replace with | Where |
|------|--------------|-------|
| **`[[hello@nutraventures.com]]`** | your real email | footer of every page + contact |
| **`[[+91 00000 00000]]`** | phone, nicely spaced (display) | footer + contact |
| **`[[+910000000000]]`** | phone, no spaces (the `tel:` link) | footer + contact |
| **`[[910000000000]]`** | WhatsApp number: country code + number, no `+`, no spaces | contact (the `wa.me` link) |
| **`[[City, India]]`** | your city | footer + about + contact |
| **`[[Year]]`** | year founded | about |
| **`YOUR_WEB3FORMS_ACCESS_KEY`** | your Web3Forms key (step 2) | contact.html |

Two more, only if they apply:

- **Company name** — if your public brand isn't literally "Nutra Ventures", find/replace `Nutra Ventures`.
- **Certifications** — the site lists WHO-GMP, FSSAI, AYUSH GMP, USFDA registered, ISO 22000 and Halal. **Show only the ones you actually hold.** Edit the cards in `certifications.html` and the short "COA strips" near the top of pages (`index.html`, `certifications.html`) and the tag rows in `about.html`.

## 2. Make the contact form work (free, ~2 minutes)

The form uses **Web3Forms** — no account dashboard, you just get a key by email.

1. Go to **web3forms.com**, enter the email where you want enquiries delivered, and submit.
2. Check that inbox for your **Access Key** (a long code).
3. In `contact.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and paste your key in its place.

Until you do this, the form shows a friendly message telling people to email you
directly — so the page is never broken, just not yet wired up.

## 3. Put it on GitHub

Easiest route — no command line needed:

1. On **github.com**, click **New** to create a repository (e.g. `nutra-ventures-site`). Keep it Public or Private, your call. Don't add a README (you already have one).
2. On the new repo's page, click **uploading an existing file**.
3. Drag in **the files themselves** — `index.html`, `styles.css`, etc. — **not** the folder.
   > Important: `index.html` must sit at the **top level** of the repo, not inside a sub-folder. If you upload a folder by mistake, Vercel won't find the homepage.
4. Click **Commit changes**.

## 4. Deploy on Vercel

1. On **vercel.com**, click **Add New → Project**.
2. **Import** the GitHub repo you just created (authorise GitHub if asked).
3. Framework Preset will read as **Other** — that's correct for a static site. Leave Build & Output settings empty.
4. Click **Deploy**.

A minute later you'll have a live URL like `nutra-ventures-site.vercel.app`.
Every time you commit a change to the GitHub repo, Vercel redeploys it automatically.

## 5. Use your own domain (optional)

1. In Vercel: open the project → **Settings → Domains**.
2. Add your domain (e.g. `nutraventures.com`) and follow the DNS records it shows you.
3. Add them at wherever you bought the domain. Vercel handles HTTPS automatically.

---

## Editing later

- **Text**: open the relevant `.html` file, change the words, commit. Done.
- **Colours / fonts**: everything lives in `styles.css` under `:root` at the top — change a value once and it updates across all six pages.
- **Add a page**: copy an existing page, change the content, and add a link to it in the nav and footer of every page.
