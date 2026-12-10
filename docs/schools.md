# Schools offering: how to run and change it

The `/schools` page sells websites to schools and preschools. It includes a clickable
sample school website, a test-mode fee payment, and a demo enquiry form.

## Where things live

| What | File |
|---|---|
| All copy on `/schools` (headings, problems, features, FAQ, CTA) | `lib/schools/content.js` |
| Package names, prices and what's included | `lib/schools/packages.json` |
| The sample school's data (Little Sprouts) | `lib/schools/sampleSchool.js` |
| Which school this deployment serves | `lib/schools/currentSchool.js` |
| School website template (all sections) | `components/school-template/SchoolSite.js` |
| Search data for a school (JSON-LD, At a glance, llms.txt) | `lib/schools/schoolSeo.js` |
| Payment module (gateway-agnostic) | `lib/payments/` |
| Demo enquiry API (email + Google Sheet) | `app/api/schools/enquiry/route.js` |
| Tests | `tests/payments.test.mjs` |

## Change prices

Edit `lib/schools/packages.json`. Set `startingPrice` to the number you want shown, for
example `"14,999"`. While it's empty (`""`), the card says "Price shared on the free demo
call" instead of showing a blank price. Set `"highlight": true` on the package that should stand out.
The page and its search data both update from this file.

## Edit copy

Edit `lib/schools/content.js`. Notes:

- `timeline` ("2–4 weeks") is used in the hero, How it works and FAQ.
- `whatsappNumber` is used by every WhatsApp button. It defaults to the main site phone in
  `lib/content.js`, so the name, address and phone stay the same everywhere (this matters
  for Google). To use a different WhatsApp number, set it here as digits with the country
  code, for example `"918920497324"`.
- Keep visible copy free of technical words. Owners read this on a phone.

## Clone the template for a new school

1. Copy `lib/schools/sampleSchool.js` to `lib/schools/clients/<school>.js`.
2. Replace every value: name, Hindi name, address, phone, email, domain, programs, fees,
   events, notices, team, FAQs. Set `isSample: false`.
3. Turn sections on or off in `sections` (for example `careers: true`, `team: false`).
4. Leave `testimonials` empty until the school sends real parent reviews, with permission.
   Never invent reviews or ratings. Ratings are not added to the search data at all.
5. Put real coordinates in `geo` and, if wanted, a Google Maps embed link in `mapEmbedUrl`.
   The site's Content Security Policy then needs `frame-src https://www.google.com` in
   `next.config.js`. Without an embed, the template shows an "Open in Google Maps" link.
6. In the school's own project, export the new school from `lib/schools/currentSchool.js`
   and render `SchoolSite` on its home page (`app/page.js`) with `noindex` removed.
   Add `schoolJsonLd(school)` to the page and serve `schoolLlmsTxt(school)` at `/llms.txt`.
7. Use real photos only with parents' written consent (DPDP Act, 2023). Compress them to WebP
   and give each one an alt text.

The sample at `/schools/sample` is marked `noindex`, so search engines ignore the made-up school.

## Payments

### How it works

- `createFeeOrder` takes the fee items **by id** and prices them from the school's fee list
  on the server. The browser never sends amounts. The same `idempotencyKey` returns the same
  order, so a double tap does not create two orders.
- `handleWebhook` checks the gateway signature first. It then processes each event and each
  payment only once, checks that the amount matches the order, records the payment and issues
  a receipt number. A wrong amount puts the order on hold for review. A second payment for an
  order that's already paid is recorded and flagged for a refund.
- Receipts are PDFs (`lib/payments/receipt.js`), with optional GSTIN, SAC and CGST/SGST or
  IGST lines. Most school fees are exempt from GST, so these are off by default. Have the
  school's CA confirm the GSTIN, rates and SAC codes before turning them on.
- Fee rules (`lib/payments/fees.js`) cover late fees (grace days, flat or per day, with a cap),
  partial payments, paid / partial / pending / overdue status, WhatsApp reminder text, and
  CSV exports that are safe to open in a spreadsheet.
- Card data never touches our servers. Parents pay on the gateway's hosted checkout, and the
  gateway handles PCI DSS.

### Switch gateway keys

Set these in Vercel → Project → Settings → Environment Variables:

| Variable | Value |
|---|---|
| `PAYMENT_GATEWAY` | `mock` (default, test mode), `razorpay` or `cashfree` |
| `PAYMENT_TOKEN_SECRET` | **required in production**, 32+ random characters (`openssl rand -hex 32`). Without it the test payment on /schools shows "switched off". |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | from the Razorpay dashboard |
| `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV` | from Cashfree; `CASHFREE_ENV=sandbox` or `production` |
| `ADMIN_TOKEN` | enables the CSV report at `/api/payments/report` (send `Authorization: Bearer <token>`) |

Webhook URL to set in the gateway dashboard: `https://<school-domain>/api/payments/webhook`.
For Razorpay, subscribe to `order.paid` and `payment.failed`.

To add PhonePe PG or another gateway, add a file in `lib/payments/gateways/` that exports
`name`, `createOrder`, `createPaymentLink`, `verifyWebhook` and `parseWebhook`. Then register
it in `lib/payments/index.js`.

The sample school (`isSample: true`) always uses test mode, whatever the variables say. Its
webhook endpoint returns 404, so the marketing site can never take a real payment.

### Before a school goes live (not built yet)

- **Database.** `lib/payments/store.js` keeps orders and payments in memory, which is fine
  for test mode and tests. On Vercel each server instance has its own memory, and it's wiped
  on every deploy. Before real money moves, replace it with a database (for example Postgres
  or Supabase), keeping the same function names. Make the payment id and event id
  **unique constraints**.
- **Receipt delivery.** Sending the receipt on WhatsApp or email after a payment needs a
  WhatsApp Business API provider. The hook point is marked in `handleWebhook`.
- **Admin panel, enquiry inbox, document uploads and parent login** are described on the page
  but not built. They need a database, file storage and a login system. Choose those first,
  then build these on top.

## Bot protection (optional, recommended)

Both public forms (call booking and school demo) support Cloudflare Turnstile, a free bot
check. In Cloudflare → Turnstile, add a widget for `stellarsolution.in`, then set in Vercel:
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`, and redeploy. The check and its
security-policy entries switch on automatically. Without the keys the forms work as before.

## Demo enquiries → email and Google Sheet

The `/schools` form posts to `/api/schools/enquiry`. The enquiry is emailed to `BOOKING_TO`
using the existing `RESEND_API_KEY` and `RESEND_FROM`. If `SCHOOL_LEADS_WEBHOOK_URL` is set,
it's also added to a Google Sheet. The request succeeds if at least one of the two worked.

Google Sheet setup:

1. Create a sheet with a tab named `Leads`.
2. Open Extensions → Apps Script and paste:

   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     if (d.token !== PropertiesService.getScriptProperties().getProperty("TOKEN")) return ContentService.createTextOutput("forbidden");
     const safe = (v) => (/^[=+\-@]/.test(String(v ?? "")) ? "'" + v : v ?? "");
     SpreadsheetApp.getActive().getSheetByName("Leads").appendRow(
       [d.receivedAt, d.school, d.town, d.contact, d.phone, d.students, d.needs, d.message, d.source].map(safe));
     return ContentService.createTextOutput("ok");
   }
   ```

3. In Project Settings → Script Properties, add `TOKEN` with a long random value.
4. Deploy → New deployment → Web app, execute as yourself, with access for anyone. Copy the URL.
5. In Vercel, set `SCHOOL_LEADS_WEBHOOK_URL` to that URL and `SCHOOL_LEADS_WEBHOOK_TOKEN` to the
   same token. Redeploy.

## Run tests

```
npm test
```

There are 16 tests covering:
- money formatting and GST
- late fees and partial payments
- the fee register
- CSV safety and signed tokens
- idempotent orders
- webhook signatures (test mode, Razorpay and Cashfree)
- duplicate and wrong-amount payments
- the receipt PDF
- the school's search data
- WhatsApp links

They need Node 20 or newer and no extra packages.
