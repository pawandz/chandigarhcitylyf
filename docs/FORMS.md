# Forms

There are five forms: the campaign inquiry (`/for-businesses/#inquiry`), the advertising inquiry (`/advertise-with-us/`), plus business, creator and partner forms on `/contact/`.

All of them have:
- Accessible labels, inline errors and focus moving to the first invalid field.
- A required privacy-consent checkbox.
- A live-region status message.

## Spam and abuse protection (`js/forms.js`)

| Guard | What happens |
| --- | --- |
| Hidden honeypot (`_gotcha`) | If it's filled in, the visitor sees a neutral "Thank you." and nothing is sent. |
| Time trap | A form submitted less than 3 s after the page loaded is treated as a bot (same silent handling). |
| FormSubmit `_honey` | Sent empty, so FormSubmit's own honeypot is active on its side too. |
| Link limit | Free-text fields allow at most 2 links. HTML or `[url]` markup is refused. |
| Phrase blocklist | Common spam phrases (`BLOCKLIST` in `js/forms.js`) are refused with a message. |
| One request at a time | The button is disabled while sending, so double-clicks and repeated Enter presses send once. |
| Cooldown and daily cap | Per browser: one submission per form per minute, at most 5 per form per day. |
| Duplicate check | An identical message isn't sent again within 24 hours. |
| 20 s timeout | A hung request ends with an error and the phone/email fallback. |
| Past dates | Start/launch date fields can't be set before today. |

These stop bots that drive the page, but a static site can't stop someone posting to FormSubmit's URL directly. The step that matters most for that is replacing the email address in the endpoint with FormSubmit's random string (see activation step 4).

Tested in headless Chrome on 2026-12-12 with FormSubmit mocked: all five forms (empty submit, bot-speed submit, single send on double click, payload, reset, cooldown) plus each guard above.

## Delivery: FormSubmit → two inboxes

Submissions are sent with `fetch` (JSON) to [FormSubmit](https://formsubmit.co/), which emails them. There's no server and no account. The settings live in `js/config.js`:

```js
forms: {
  business: 'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
  creator:  'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
  partner:  'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
},
formCc: ['vikas1999chd@gmail.com'],
```

Each email goes to **pawan1985chd@gmail.com** with a copy (`_cc`) to **vikas1999chd@gmail.com**. Each submission also includes:
- `_subject`: "Chandigarhcitylyf — new business inquiry", or the creator/partner equivalent.
- `_replyto`: the visitor's email, so you can reply directly.
- `_template: table`: a readable table layout.
- `inquiryType`, `page`, and every field from the form.

### One-time activation (required)

FormSubmit holds submissions until the inbox owner confirms it:

1. Submit any form once, on the live site or locally.
2. **pawan1985chd@gmail.com** receives an "Activate Form" email from FormSubmit. Click the link. Check the spam folder too.
3. Submit again. Both inboxes should now receive it.
4. FormSubmit then emails a **random string**. Replace the email address in the three URLs above with it (`https://formsubmit.co/ajax/<random-string>`), so the address isn't sitting in the site's code. Rebuild and deploy.

Until activation, FormSubmit answers `{"success":"false"}`. The site treats that as a failure and shows "Sorry, your message couldn't be sent", along with your phone and email. It never shows a false success.

### Notes

- The visitor's browser talks to FormSubmit directly. Their privacy terms apply, and the Privacy Policy names them.
- If spam becomes a problem, consider FormSubmit's captcha (`_captcha`), or move to a provider with stronger spam filtering (Formspree, Web3Forms, or a Cloudflare Worker). The site accepts any endpoint that takes JSON and returns 2xx.
- Automated tests must mock `formsubmit.co`. Real test submissions send real emails.
