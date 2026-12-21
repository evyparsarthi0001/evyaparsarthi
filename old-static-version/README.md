# E Vyapar Sarthi website

A one-page website in the trust-blue style, with English text, Hindi taglines and a contact form that opens WhatsApp.

## Files

- `index.html`: all page content (text, services, pricing, FAQ)
- `styles.css`: colours and layout (brand colours are at the top)
- `script.js`: WhatsApp number, mobile menu and the enquiry form

## Placeholders to replace

Search for `[` in `index.html` to find every placeholder.

| What | Where | Placeholder |
|---|---|---|
| WhatsApp number | `script.js`, line 8 | `910000000000` (91 + 10-digit number, digits only) |
| Phone link | `index.html`, Contact section | `tel:+910000000000` and `+91 [XXXXX XXXXX]` |
| Email | `index.html`, Contact section | `[your-email@example.com]` (in 2 places on that line) |
| Address | `index.html`, Contact section | `[Office address, City, State, PIN]` |
| Working hours | `index.html`, Contact section | `[Mon–Sat, 10:00 am – 7:00 pm]` |
| Numbers | `index.html`, numbers band below the hero | `[X]+`, `[XXX]+`, `[X,XXX]+` |
| Plan names | `index.html`, Pricing | `[Starter]`, `[Growth]`, `[Pro]` |
| Plan prices | `index.html`, Pricing | `₹[X,XXX]`, `₹[XX,XXX]` |
| Listing limits | `index.html`, Pricing | `[XX]`, `[XXX]` |
| Setup fee | `index.html`, note under the plans | `₹[X,XXX]` |
| Founder name | `index.html`, About | `[Founder Name]` |
| Founder story | `index.html`, About | the paragraph in `[ ]` |
| Founder photo | `index.html`, About | put `founder.jpg` in this folder and replace `<span>[Photo]</span>` with `<img src="founder.jpg" alt="Your name" />` |
| Social links | `index.html`, footer | the 3 `href="#"` links |

If you rename a plan, also update its option in the form's Plan dropdown and its `data-plan` value.

## Preview locally

```bash
python3 -m http.server 5173 --bind 127.0.0.1
```

Then open http://127.0.0.1:5173.

## Publishing

This is a plain static site with no build step, so any static host can serve it, such as Netlify, Vercel, GitHub Pages, Cloudflare Pages or your domain's hosting.
