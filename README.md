# E Vyapar Sarthi website (Next.js)

Account management for Amazon, Flipkart, Myntra and Meesho, plus GST, registrations and tax filing.

## Run it

```bash
npm run dev
```

Then open http://localhost:3000.

## Where to change things

- **All business details, prices, FAQs, plans and reviews:** `src/lib/site.ts`
- **Colours:** top of `src/app/globals.css`
- **Pages:** `src/app/` (one folder per page)

## Placeholders to replace

Search the project for `[` and `[PLACEHOLDER]`. The main ones:

- `src/lib/site.ts`: WhatsApp number, phone, email, address, working hours, legal name, domain, social links, stats, testimonials
- `src/app/about-us/page.tsx`: founder name, photo, story and GSTIN
- `src/components/Header.tsx`: "[Registered business in India]" trust line
- `src/app/privacy-policy` and `src/app/terms-and-conditions`: draft text for a legal professional to review

## Pages

`/`, `/services`, `/marketplaces/amazon`, `/marketplaces/flipkart`, `/marketplaces/myntra`, `/marketplaces/meesho`, `/business-registration-services`, `/testimonials`, `/about-us`, `/contact-us`, `/privacy-policy`, `/terms-and-conditions`

The earlier plain-HTML version is kept in `old-static-version/` and can be deleted.
