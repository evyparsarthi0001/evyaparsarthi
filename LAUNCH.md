# E Vyapar Sarthi: launch checklist

Last reviewed after the contact details, founders, refund policy and learning hub were added.
`[x]` = done. `[ ]` = still to do.

## 1. Business details

- [x] WhatsApp and phone: +91 89869 43353
- [x] Email: evyaparsarthi@gmail.com (temporary, see section 6)
- [x] Hours, address and business name (EVYAPAR SARTHI)
- [x] Instagram and Facebook links
- [x] Founders: Shane Waris and Mohit Raj only (About page, nothing on the home page)
- [x] No claims about registration, GST number, awards or "partner" status
- [x] Reviews hidden until you have real ones
- [x] Refund policy: option B on the terms page
- [ ] **Domain:** buy it, then set `site.url` in `src/lib/site.ts` (now the free `evyaparsarthi.vercel.app` address). The sitemap, robots file, canonical links and social cards use it.
- [ ] **Domain email:** replace the Gmail address in `site.email` and in `src/app/layout.tsx` (`orgJsonLd`).
- [ ] **YouTube** link in `site.social.youtube`, when you have a channel (the button stays hidden until then).
- [ ] **Real stats:** when you have real numbers (sellers served, listings created), replace the 4 items in `stats` in `src/lib/site.ts`.
- [ ] **Real reviews:** when you have them (with permission), add them to `testimonials` in `src/lib/site.ts`, then bring the reviews section back on the home page and `/testimonials`.

## 2. Check these claims are true for you

These were written as sensible defaults. Please confirm each one, or tell me to change it.

- [x] **Pricing** (`pricing` in `src/lib/site.ts`): free setup and 30-SKU listing; Growth package ₹2,999 / ₹5,499 / ₹7,499 for 1, 2 or 3 months; brand store and A+ bundle ₹5,000 for up to 200 SKUs; Meesho is lower at ₹1,999 / ₹3,699 / ₹4,999 and ₹2,999. Confirm you can deliver every line at these prices.
- [x] Home page hero: "Free audit", "Dedicated account manager", "Hindi and English support" (confirmed)
- [ ] **"Dedicated account manager"** on the home page: with a small team, confirm this is accurate
- [ ] **Registration prices** (GST ₹1,000, MSME ₹500 and so on): confirm you will honour each price
- [ ] **Launch offers** (`/offers`): they say "Ask for today's offer". Add real prices when you decide them.
- [ ] **Blog and learning hub:** read all 7 articles and 6 learning tracks once. They are general guides; add your own experience. Have a tax professional check the GST article and the GST track.

## 3. Legal

- [x] Refund and cancellation text added
- [ ] **Lawyer or legal template check** of the privacy policy and terms. All legal text is a draft.
- [ ] If you add analytics or ads cookies later, update the privacy policy and add a cookie notice

## 4. Test before going live

```bash
npm run lint
npm run build
npm run start
```

- [ ] Click every menu link on desktop and on a real phone
- [ ] Submit each form once and confirm WhatsApp opens with the right message and number
- [ ] Try the calculators, the 5 seller tools and one learning track
- [ ] Try one real shipping label per marketplace in the label cropper

## 5. Put it online (Vercel)

1. Make a free account at vercel.com and a GitHub account.
2. Put the project on GitHub (a private repository is fine). Do not upload `node_modules`.
3. In Vercel: **Add New → Project**, pick the repository, keep the defaults, and press **Deploy**.
4. Open the free `*.vercel.app` address and repeat the tests in section 4.

## 6. Connect your domain

- [ ] Buy the domain
- [ ] In Vercel: **Project → Settings → Domains → Add**
- [ ] Add the DNS records Vercel shows at your registrar, then wait for the padlock (HTTPS)
- [ ] Set `site.url` to match exactly (with or without `www`) and redeploy
- [ ] Set up a domain email (for example `hello@yourdomain`) and update it on the site

## 7. Get found on Google

- [ ] Add the domain to Google Search Console and submit `/sitemap.xml`
- [ ] Check `/robots.txt` and `/sitemap.xml` open correctly
- [ ] Create a Google Business Profile (you have an office in Ranchi)
- [ ] Share the link on WhatsApp and check the preview card
- [ ] Add 1 or 2 blog articles a month
- [ ] The 40 city pages are similar. Add real local details to the cities that matter most.

## 8. Analytics (optional)

- [ ] Google Analytics 4 or Vercel Analytics. If you track visitors, add a cookie notice and update the privacy policy.

## 9. After launch

- [ ] Answer every WhatsApp enquiry within a few hours
- [ ] Keep a sheet of enquiries: date, name, marketplace, status
- [ ] Re-check marketplace rules and fees every few months (the calculators use example fees)
- [ ] Keep the project on GitHub as your backup

## 10. Clean up before launch

- [ ] Delete `old-static-version/` (the first plain-HTML draft)
- [ ] Delete `docs/reference-site-analysis.md` if you don't want competitor notes in the project
- [ ] Delete the unused demo files in `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`)
- [ ] Keep `public/team/` (founder photos)

---

## Go online for free (Vercel), step by step

1. Create a free account at github.com and at vercel.com (sign in to Vercel with GitHub).
2. On GitHub, create a new **private** repository named `evyapar-sarthi`.
3. In a terminal, from this project folder, run:
   - `git init`
   - `git add .`
   - `git commit -m "First version"`
   - `git branch -M main`
   - `git remote add origin <your repository address>`
   - `git push -u origin main`
4. In Vercel choose **Add New → Project**, pick the repository and press **Deploy**. Keep the default settings.
5. In a few minutes you get a free address like `evyapar-sarthi.vercel.app`. Open it on your phone and test every form.
6. When you buy a domain, add it in Vercel under **Settings → Domains**, then set `site.url` in `src/lib/site.ts` to the same address and redeploy.
