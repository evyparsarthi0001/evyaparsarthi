# Reference site analysis: ecomsarthi.com

Analysed on 2026-12-21. Purpose: plan a ~70% structural replica for E Vyapar Sarthi (4 marketplaces only).
Rule we follow: copy layout, section order and feel. Write all text, images and branding ourselves.

## 1. Tech and design system

| Item | Reference site | Notes |
|---|---|---|
| Stack | Static PHP-style pages, Tailwind (CDN + `tailwind.min.css`), vanilla JS (`app.bundle.min.js`), Font Awesome 6 | We use Next.js + Tailwind + Framer Motion |
| Fonts | Inter (400–700) and Poppins (700) from Google Fonts. Body falls back to Segoe UI/Roboto | Inter + Poppins is a close match |
| Primary | navy `#1F3B73`, darker hero navy `#0A2647` | |
| Accent | orange `#F28C28` (buttons, form), yellow `#FFC300` (hero highlights, CTA glow) | |
| Backgrounds | white, slate-50 `#F8FAFC`, grey-blue `#ECF0F3`, footer `#0F172A` | Sections alternate white and grey |
| Body text | `#1E293B` / `#1A1A1A`, 16px | |
| Headings | H1 36px bold (mobile; larger on desktop), H2 36px bold navy, H3 20px bold navy | |
| Buttons | Pill (`border-radius: 9999px`), 12px 32px padding, 18px bold, yellow glow shadow `0 4px 15px rgba(255,195,0,.35)` | Primary = yellow/orange fill, secondary = outline |
| Cards | White, soft shadow `0 8px 25px rgba(0,0,0,.05)`, light tile backgrounds `#EAF2FF` | |
| Hero background | Diagonal gradient navy → light, with floating blurred blobs (`floating-bg.js/css`) | |
| Animations | `fadeUp`, `floatY`, `pulse`, `blobFloatA/B`, `driftA/B`, `bannerGlow`, `whatsappGlow` | Mostly gentle; no heavy motion |
| Icons | Font Awesome; marketplace logos are Google favicons | We should use our own simple logo tiles instead |

## 2. Global elements (on every page)

1. **WhatsApp channel banner** (green strip under header, dismissible).
2. **Header**: logo + nav: Home, SellerCoach.in, Seller Tools, Seller 10X, Services (dropdown), Cities (dropdown), Testimonials, Blog, About Us, Contact. Fixed position.
3. **Services dropdown** (mega menu) with three groups: *Core Services*, *Marketplaces* (Flipkart, Amazon, Meesho, Myntra, Ajio, TataCliq, Snapdeal, JioMart), *More and Quick Commerce* (Nykaa, Purplle, Noon, BigBasket, Alibaba, Etsy, Blinkit, Zepto, Instamart).
4. **Trust banner**: "registered company… SPN partner" strip, plus a "Profit Calculator" link strip.
5. **Floating lead widget** (right, bottom): "Free Seller Account Audit" with name, mobile, marketplace select, orange button, WhatsApp button. Closable.
6. **Offer card** popup: "Free Amazon Account Launch ₹0", "Myntra Onboarding in 10 days", etc.
7. **Floating WhatsApp buttons**: left "Free Seller Training", right "Free Guidance and Help".
8. **Footer** (dark): About, quick links, managed services, support, WhatsApp channel, legal name, copyright.
9. **Hidden SEO keywords block** (Hinglish phrases). We should NOT copy this; it's a spam-style tactic that Google can penalise.

## 3. Page inventory (about 90 URLs)

| Group | URLs | Count |
|---|---|---|
| Core | `/`, `/services`, `/about-us`, `/contact-us`, `/testimonials`, `/blog`, `/offers`, `/privacy-policy`, `/terms-and-conditions` | 9 |
| Free training | `/seller` (SellerCoach.in learning hub) | 1 |
| Free tools | `/seller-tools/` + 30 tool pages, `/calculators`, `calculator.html` | ~35 |
| Marketplace pages | amazon, flipkart, meesho, myntra, ajio, tatacliq, snapdeal, jiomart, nykaa, purplle, noon, alibaba, etsy, bigbasket | 14 |
| Onboarding pages | per-marketplace "seller-onboarding-services" | several |
| Quick commerce | `/quick-commerce`, blinkit, zepto, instamart, dunzo | 5 |
| City pages | `/city` + 40 city pages (`account-management-services-in-<city>`) | 41 |
| Business desk | `/business-registration-services` (16 services, anchored) | 1 |
| Blog | listing + ~40 articles | ~40 |
| Admin | `/admin/login` | 1 |

## 4. Page-by-page structure

### Home (`/`), 12 sections
1. Hero (gradient + blobs): yellow kicker, H1, subtext, two pill buttons, image.
2. Promo slider (1600×720 banners, 4–6 slides).
3. Intro line + 4 stat cards.
4. Quick-facts strip (4 tiles) + 3 "why us" cards.
5. Core services, 6 cards.
6. Marketplaces (logo chips) + Quick-commerce chips.
7. Free audit + WhatsApp mini cards.
8. CTA banner (navy gradient).
9. "AI-friendly business overview" (3 cards).
10. FAQ, 2 columns, 6 questions.
11. Expertise: 3 large panels with 4 tags each.
12. Business desk banner (dark gradient, 8 price tiles).
13. Pricing: 3 plans (Growth highlighted).
14. Testimonials slider (4 reviews).
15. "Trusted by sellers" stats.
16. "The Difference": 4 steps + timeline.
17. Contact (form + details), then footer.

### Services (`/services`)
H1 + quick answer box → "Marketplace Management Services" (14 marketplace cards) → "Marketplace Seller Onboarding Services" (23 cards) → CTA, lead form, FAQ.

### Marketplace page (e.g. Amazon, Myntra)
Hero + quick answer → 8 service cards → 6-step process → "What you get in 90 days" (result stats) → long SEO guide (several H2/H3 sections: why it matters, how to register, fees, suspension/reinstatement, agency vs in-house) → testimonials → FAQ → free tools links → "by city" links → CTA. Myntra adds: size charts, EORS events, returns control, seller panel/app guides, "Myntra vs Amazon vs Flipkart".

### City page (e.g. Jaipur)
H1 → local services list → lead form → "why [city] sellers need specialists" → audit checklist → 6 services → 6-step process → 90-day case study → testimonials → FAQ → marketplace links → disclosure. Same template × 40 cities.

### Business desk (`/business-registration-services`)
Hero + callback form → 4 highlights → filter tabs (All, GST and Tax, Registration, Licences and IP, Loan Reports) → 16 service cards (price, days, "Enquire now"). **We built this already.**

### About (`/about-us`)
Story → 6 "why us" cards → team (5 people with photos) → founders' message → marketplaces → office and contact → CTA.

### Testimonials
Hero → 6 detailed case studies (marketplace + result) → client reviews → CTA.

### Blog
Hero with search/filter → featured post → ~40 article cards → article pages (SEO long-form).

### Contact
Hero → audit form → direct contact → "From the blog" → About/Privacy/Terms cards.

### Offers
Five launch-offer cards (free account launch for Amazon/Meesho/Flipkart, Myntra onboarding in 10 days, other marketplaces) with claim form.

### Calculators
Marketplace fee and profit calculators (Amazon, Flipkart, Meesho, Myntra) and quick-commerce calculators, plus a "fees eating your margin?" CTA.

### Seller Tools (30 free tools)
- **Label crop** (8 marketplaces; we need Amazon, Flipkart, Meesho, Myntra)
- **Image tools** (9): Amazon/Flipkart image checkers, Meesho shipping reducer, background remover, resizer, compressor, bulk tool, format converter, SEO file renamer, listing image generator
- **PDF tools** (12): merge, split, remove/extract pages, rotate, page numbers, watermark, protect, unlock, image↔PDF, Word→PDF
- **Keyword research** (3: Amazon, Flipkart, Meesho)
- **FNSKU barcode generator**, plus a Chrome "Seller Assistant" extension download.
These run in the browser (mostly client-side JS). This is a big build and a strong traffic driver.

### SellerCoach.in (`/seller`)
A free learning hub written in Hinglish: marketplace guides, Amazon/Flipkart/Meesho/quick-commerce masterclasses (suspension appeals, fees, shadowban, RTO), plus a lead form.

### Privacy and Terms
Standard legal pages (8 sections in Terms, 5 in Privacy).

## 5. Gap: what we have vs the reference

| Reference feature | Our build now | Suggested |
|---|---|---|
| Hero, slider, stats, services, plans, FAQ, expertise, business desk, difference, contact | ✅ Done | Polish visuals toward their look |
| Floating lead widget + offer card popup | ❌ | **Add** |
| WhatsApp channel banner (dismissible) | ✅ similar bar | Fine |
| Services mega-menu | ✅ simple dropdown | Upgrade to 2-group mega menu |
| Hero background blobs / floating animation | Partial | **Add** |
| Marketplace pages (long SEO content) | ✅ short version | **Expand** with process, 90-day results, FAQ, guide |
| City pages (40) | ❌ | **Add** as one template + data list |
| Blog | ❌ | **Add** (listing + article template, our own articles) |
| Offers page | ❌ | **Add** |
| Calculators (fees/profit) | ❌ | **Add** (4 marketplaces) |
| Seller Tools (30) | ❌ | **Phase 2**: start with label crop, image resize/compress, PDF merge/split |
| SellerCoach learning hub | ❌ | **Phase 2** |
| Case studies | ❌ | Only with real clients |
| Team page | Placeholder | Needs your real team |
| Quick commerce / 10 extra marketplaces | N/A | **Removed on purpose** |
| Admin login | ❌ | Skip for now |

## 6. Things I will NOT copy (and why)

- Their text, case studies, reviews, numbers, team names/photos, logo and images (copyright, and false claims about your business).
- "Govt registered / Amazon SPN partner" claims, unless true for you.
- The hidden SEO keyword block (spam tactic).
- Third-party logos taken from Google favicons. We'll make neutral name tiles.

## 7. Suggested build order

1. **Visual polish** to match their style (navy/yellow/orange, pill buttons, hero blobs, floating widget and offer popup, mega menu).
2. **Deeper marketplace pages** (Amazon, Flipkart, Myntra, Meesho) with the 6-step process, 90-day results and FAQs.
3. **City pages** (40 cities from one template) and **Offers** page.
4. **Blog** system with a few starter articles.
5. **Calculators** for the 4 marketplaces.
6. **Seller tools** (phase 2) and **learning hub** (phase 2).
