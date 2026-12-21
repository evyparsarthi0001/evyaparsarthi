/* Starter articles. All original and general. Edit freely, and add your own real
   experience and examples: that is what makes a blog rank and convert.
   Policies and fees on marketplaces change, so each article tells readers to check the latest rules. */

export type Block = { h: string; p?: string[]; ul?: string[] };
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Amazon" | "Flipkart" | "Myntra" | "Meesho" | "GST and registration" | "Ads and growth";
  date: string; // YYYY-MM-DD
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-to-sell-on-amazon-india-step-by-step",
    title: "How to sell on Amazon India: a step-by-step guide for new sellers",
    excerpt: "From documents and registration to your first listing and first order, here is the path new Amazon sellers follow.",
    category: "Amazon",
    date: "2026-12-18",
    blocks: [
      { h: "Before you register", p: ["Decide what you'll sell, work out your real cost per unit, and check whether your category needs approval. Many sellers skip this step and discover later that their margin disappears after fees, shipping and returns."] },
      { h: "Documents you'll usually need", ul: ["PAN card and GSTIN (needed for most categories)", "Bank account in the business or proprietor's name", "ID and address proof of the owner", "A mobile number and email you can access for verification"] },
      { h: "The main steps", ul: ["Create your seller account and complete verification", "Choose how to ship: Amazon fulfilment (FBA), Easy Ship or self-ship", "Create your first listings with clear titles, bullet points and images", "Set a price that covers fees, shipping, returns and your profit", "Start with a small ad budget once the listing is live"] },
      { h: "Mistakes to avoid", p: ["New sellers often copy competitor titles, use poor images, or price too low to survive returns. Spend your time on the product page first. A strong listing makes every rupee of advertising work harder."] },
      { h: "A note on rules", p: ["Amazon updates its fees and policies often. Always check the latest rules in Seller Central before you decide."] },
    ],
  },
  {
    slug: "flipkart-seller-registration-documents-and-steps",
    title: "Flipkart seller registration: documents and steps",
    excerpt: "What you need to register as a Flipkart seller, and how to avoid the mistakes that cause delays.",
    category: "Flipkart",
    date: "2026-12-15",
    blocks: [
      { h: "How registration works", p: ["Flipkart sellers register and manage their business in Seller Hub. You enter business details, upload documents, add bank information and then list your products. Some categories and brands need extra approval."] },
      { h: "Documents checklist", ul: ["PAN card and GSTIN", "Bank account details and a cancelled cheque", "ID and address proof of the owner", "Signature and business information", "Brand authorisation or trademark papers, if your category needs them"] },
      { h: "Why applications get delayed", ul: ["Names that don't match across PAN, GST and bank records", "Blurry or incomplete document uploads", "Selecting the wrong category", "Missing brand approval for branded products"] },
      { h: "After you're approved", p: ["Focus on listing quality first: clean titles, accurate attributes and good images. Then plan for sale events, because the right stock and pricing before an event often decides how well you do."] },
    ],
  },
  {
    slug: "how-to-reduce-returns-on-myntra",
    title: "How to reduce returns on Myntra: a practical guide for fashion sellers",
    excerpt: "Returns are the biggest margin leak in fashion. Here are the fixes that help most.",
    category: "Myntra",
    date: "2026-12-12",
    blocks: [
      { h: "Why fashion returns are high", p: ["Shoppers can't try on clothes online, so size and fit worries lead to returns. Colour differences between photos and the real product add to it."] },
      { h: "Fixes that work", ul: ["Give accurate size charts, including body and garment measurements", "Show the product on models of different sizes where you can", "Take photos in good light so the colour looks true", "Describe the fabric, stretch and fit clearly", "Check packaging so items arrive clean and undamaged"] },
      { h: "Study your own data", p: ["Look at return reasons by style and size. A few styles often cause most of the returns. Fix their size information or quality, or stop selling them."] },
      { h: "Protect your margin", p: ["Include expected returns in your pricing from the start. A style that looks profitable before returns can lose money after them."] },
    ],
  },
  {
    slug: "meesho-pricing-and-rto-reduction-guide",
    title: "Meesho pricing and RTO: how to protect your profit",
    excerpt: "Meesho shoppers are price-aware. Learn to price for profit and cut return-to-origin losses.",
    category: "Meesho",
    date: "2026-12-09",
    blocks: [
      { h: "Know your true cost", p: ["Add up the product cost, packaging, shipping, returns and any marketplace charges. Your price must cover all of these and still leave a profit. Rules and charges change, so recheck them regularly."] },
      { h: "What is RTO?", p: ["RTO means return to origin: an order that never reaches the customer and comes back to you. You pay the shipping both ways and may lose the product. It is one of the fastest ways to lose profit."] },
      { h: "Ways to cut RTO and returns", ul: ["Describe the product honestly, with real photos", "Pack well so the item arrives in good condition", "Find the pin codes or products with the most losses", "Keep ratings healthy by solving problems fast", "Remove products that keep returning"] },
      { h: "Start small", p: ["Begin with your best-margin products, learn what works, and then widen the catalogue."] },
    ],
  },
  {
    slug: "do-online-sellers-need-gst",
    title: "Do online sellers need GST? What to know before you start",
    excerpt: "A plain-language look at GST for marketplace sellers, and when to talk to a tax professional.",
    category: "GST and registration",
    date: "2026-12-06",
    blocks: [
      { h: "Why GST comes up so quickly", p: ["Most major marketplaces ask for a GST number during registration for many categories. Some, like Meesho, may allow certain sellers to start with an Enrolment ID. Rules differ by marketplace, category and where you sell."] },
      { h: "Other things you may need", ul: ["PAN and a business bank account", "MSME / Udyam registration for loans and schemes", "FSSAI licence for food products", "Trademark if you want brand protection and Brand Registry"] },
      { h: "Filing is part of the job", p: ["Once registered, you must file returns on time. Marketplace sales also involve tax collected at source, so your records need to match. Late or wrong filings can lead to penalties."] },
      { h: "Get advice for your case", p: ["Tax rules depend on your situation. This article is general information, not tax advice. Our business desk can register your GST and file returns, and you should confirm details with a qualified professional."] },
    ],
  },
  {
    slug: "amazon-ppc-basics-for-new-sellers",
    title: "Amazon PPC basics: how to start ads without wasting money",
    excerpt: "ACoS, keywords and budgets explained simply, so your first ad campaigns don't burn cash.",
    category: "Ads and growth",
    date: "2026-12-03",
    blocks: [
      { h: "What PPC is", p: ["Pay-per-click ads put your product in front of shoppers searching for related words. You pay only when someone clicks. The goal is to earn more profit from sales than you spend on clicks."] },
      { h: "Understand ACoS", p: ["ACoS is your ad spend divided by the sales those ads bring. Work out your break-even ACoS from your margin first. If your margin is 30%, an ACoS above 30% means the ad loses money on that sale."] },
      { h: "A safe way to start", ul: ["Fix your listing first: images, title and price", "Start with a few of your best products", "Use a mix of automatic and manual campaigns", "Set a small daily budget and watch it for a week", "Review search terms weekly: add winners, block the wasters"] },
      { h: "When to get help", p: ["If ads are eating your profit or you don't have time to review them each week, a managed ad service can pay for itself. We'll audit your account for free first."] },
    ],
  },
  {
    slug: "amazon-seller-account-suspended-what-to-do-first",
    title: "Amazon seller account suspended? What to do first",
    excerpt: "Stay calm, read the notice, find the root cause and prepare a clear plan of action.",
    category: "Amazon",
    date: "2026-11-30",
    blocks: [
      { h: "Read the notice carefully", p: ["The suspension message usually says why. Note the policy named, the ASINs affected and any deadline. Don't rush to reply."] },
      { h: "Common reasons", ul: ["Poor performance metrics, such as high order defects or late shipping", "Policy violations", "Authenticity or intellectual property complaints", "Links to another account that was suspended"] },
      { h: "Build a plan of action", p: ["A good appeal explains the root cause, the steps you've taken to fix it, and what you'll do to stop it happening again. Keep it factual and specific, with supporting documents such as invoices where needed."] },
      { h: "What not to do", ul: ["Don't open new accounts to get around the suspension", "Don't send the same appeal over and over", "Don't blame customers or Amazon"] },
      { h: "Honest expectations", p: ["Reinstatement is Amazon's decision. A strong, well-prepared appeal gives you the best chance, but no one can guarantee the result."] },
    ],
  },
];

export const categories = ["All", "Amazon", "Flipkart", "Myntra", "Meesho", "GST and registration", "Ads and growth"] as const;

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export function readMinutes(p: Post) {
  const words = p.blocks.reduce((n, b) => n + b.h.split(" ").length + (b.p ?? []).join(" ").split(" ").length + (b.ul ?? []).join(" ").split(" ").length, 0);
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
