# Outreach pack

Everything in this folder is for finding new clients by email, phone and in person. None of it goes on the website: Cloudflare only publishes `public/`.

| File | What it's for |
|---|---|
| `index.html` | **Start here.** Open it in Chrome on your Mac. Pick who you're writing to, type their name, business and suburb, and copy a finished email in the MyQuest style. There are 13 audiences, each with an email, a follow up and a phone script. |
| `targets.md` | Who to contact and where to find them, by audience and by suburb, across all 34 suburbs on the site. |
| `emails.md` | The same emails as plain text, handy for reading on GitHub or your phone. |
| `outreach-sheet-template.csv` | The columns for your outreach sheet. Import it into Google Sheets once (File, Import). |
| `dva/` | A referral letter and a flyer for RSL sub branches, OTs and care providers, ready to print (PDF) or edit (HTML). |

---

## ⚠️ Log every single contact

You don't keep track of who you've emailed yet, and that has to change before the first email goes out. Without a list you'll email the same agency twice, forget to follow up, and risk emailing someone who already said no. That last one is against the law.

**Set up once:**

1. In Google Sheets, create a sheet called **MyQuest outreach** and import `outreach-sheet-template.csv`.
2. Add a second tab called **Do not contact**.

**Every time you send:**

1. After you copy an email, `index.html` pops up a **Copy row for my outreach sheet** button. Paste that row into the sheet straight away, before you send the next one. It fills in the date, business, name, audience, suburb, where you got the email, who sent it, and a follow up date six days out.
2. **They reply interested, or book:** add them to **ServiceM8** as a client (business name, contact name, email, phone), put a note on the client card saying "From outreach, [date], [audience]", and change their status in the sheet to `Replied` or `Booked`.
3. **They say no thanks, or ask not to be contacted:** move them to the **Do not contact** tab that day. The law gives you 5 working days at most. Never email them again, even from a different template.
4. **No reply after six days:** send the follow up from `index.html` (the Follow up tab) once, then set their status to `Followed up`. If there's still nothing after that, set it to `No reply` and leave them alone for at least three months.

**Before emailing anyone,** search the sheet and the Do not contact tab for the business. If they're already in either, don't send.

**Never commit contact lists to this repo.** Harry's GitHub repo is public, so anyone can read it. Names and emails stay in Google Sheets and ServiceM8 only. `.gitignore` blocks the usual file names, but don't rely on that.

---

## The rules (Australian Spam Act, in plain words)

You can email a business when one of these is true:

- **You spoke first and they said "send me something".** This is the best option. The phone scripts in `index.html` are made for it, so call first wherever you can.
- **They gave you their email or got in touch with you first.**
- **Their work email is published on their own website, for their role, and the email is about their work.** Examples are a property manager's email on the agency's "Our team" page, or a practice manager's email on a clinic's contact page. If the page says something like "no unsolicited emails", don't email that address.

Every email must:

- say clearly that it's from MyQuest, with real contact details (the templates already do this)
- include an easy way to opt out (the last line of every template does this, so don't delete it)
- be honoured within 5 working days when someone opts out

Never:

- use any scraping tool, "email finder" or "lead list" software, or buy a list. These are banned outright under the Spam Act, and the fines are large.
- email private individuals cold. That includes veterans, NDIS participants and their families. For them, go through the people who support them (see `targets.md` and `dva/`).
- BCC a group or send the same email to lots of people at once. One person, one email, with their name in it.

In the **Where did you get their email?** box in `index.html`, choose the true answer. It changes the opt out line and goes into your log row, so you have a record if anyone ever asks.

---

## How to send

1. Open `index.html` in Chrome. Type your name once and it's remembered.
2. Pick the audience and fill in their first name, business, suburb and email.
3. Add **one personal line**, for example "Saw your new listing on Hedges Avenue". It takes 30 seconds, and it's the difference between being read and being deleted.
4. **Branded email:** click Copy branded email, then paste into a new Gmail message (Cmd+V). The logo, tiles and button come across.
   **Plain email:** for a very first contact, plain text often lands in the inbox more reliably than a designed email. Try both and keep using whichever gets more replies.
5. Copy the subject, add their email address, and send from hello@myquest.au.
6. Paste the log row into your sheet.

**Pace:** 5 a day, or 20 to 25 a week, works far better than 100 in one afternoon. Gmail flags sudden bursts, and a flagged hello@myquest.au means quotes and invoices land in junk too. At 20 a week, that's around 250 businesses over three months, all logged and followed up properly.

## A weekly routine

| Day | What |
|---|---|
| Monday | Pick this week's area from `targets.md`. Find 20 to 25 businesses and add them to the sheet with status `To contact`. |
| Monday to Thursday | Call first where there's a number. Send 5 emails a day. Log each one. |
| Friday | Send follow ups to anyone whose follow up date has passed. Move any no thanks replies to Do not contact. Put anyone interested into ServiceM8. |

## For DVA and NDIS

Don't email veterans or participants directly. Go through the people they already trust: RSL sub branch welfare officers and advocates, OTs, support coordinators and home care providers. Drop the printed letter and flyers from `dva/` in person wherever you can. A face at the front desk works far better than an email for this group.

The website never states NDIS registration or DVA approval status, and nothing in this pack does either. Keep it that way in anything you add.

## Changing the emails

The emails live in the `T` list near the bottom of `index.html`. Edit the wording there and save. Keep the house style: no hyphens or dashes in the copy, and link back to the website's guides where you can.
