/* Longer page content: cities, 6-step process, 90-day plan, per-marketplace guides and FAQs.
   Nothing here states client results. Add real case studies only when you have them. */

export type City = { slug: string; name: string; state: string; known: string; landmark: string };

export const cities: City[] = [
  { slug: "agra", name: "Agra", state: "Uttar Pradesh", known: "footwear, leather goods and marble handicrafts", landmark: "the Taj Mahal" },
  { slug: "ahmedabad", name: "Ahmedabad", state: "Gujarat", known: "textiles, garments and home products", landmark: "Sabarmati Ashram" },
  { slug: "ajmer", name: "Ajmer", state: "Rajasthan", known: "gulkand, rose products and handicrafts", landmark: "Ajmer Sharif Dargah" },
  { slug: "bengaluru", name: "Bengaluru", state: "Karnataka", known: "D2C brands and startups", landmark: "Lalbagh Botanical Garden" },
  { slug: "bhopal", name: "Bhopal", state: "Madhya Pradesh", known: "zari-zardozi work and handicrafts", landmark: "the Upper Lake" },
  { slug: "bhubaneswar", name: "Bhubaneswar", state: "Odisha", known: "appliqué work and handlooms", landmark: "Lingaraj Temple" },
  { slug: "bikaner", name: "Bikaner", state: "Rajasthan", known: "namkeen, snacks and handicrafts", landmark: "Junagarh Fort" },
  { slug: "chandigarh", name: "Chandigarh", state: "Chandigarh", known: "home and lifestyle products", landmark: "the Rock Garden" },
  { slug: "chennai", name: "Chennai", state: "Tamil Nadu", known: "leather goods and silk sarees", landmark: "Marina Beach" },
  { slug: "coimbatore", name: "Coimbatore", state: "Tamil Nadu", known: "textiles and engineering products", landmark: "the Adiyogi statue" },
  { slug: "delhi", name: "Delhi", state: "Delhi", known: "wholesale and trading businesses", landmark: "the Red Fort" },
  { slug: "faridabad", name: "Faridabad", state: "Haryana", known: "engineering goods and auto parts", landmark: "Surajkund" },
  { slug: "ghaziabad", name: "Ghaziabad", state: "Uttar Pradesh", known: "engineering and electrical goods", landmark: "Jawahar Gate" },
  { slug: "gurgaon", name: "Gurgaon", state: "Haryana", known: "garments and lifestyle brands", landmark: "Cyber Hub" },
  { slug: "guwahati", name: "Guwahati", state: "Assam", known: "tea and handloom products", landmark: "Kamakhya Temple" },
  { slug: "hyderabad", name: "Hyderabad", state: "Telangana", known: "pearls, bangles and ethnic wear", landmark: "the Charminar" },
  { slug: "indore", name: "Indore", state: "Madhya Pradesh", known: "food products and textiles", landmark: "Rajwada Palace" },
  { slug: "jaipur", name: "Jaipur", state: "Rajasthan", known: "textiles, block prints, jewellery and handicrafts", landmark: "Hawa Mahal" },
  { slug: "jodhpur", name: "Jodhpur", state: "Rajasthan", known: "handicrafts and furniture", landmark: "Mehrangarh Fort" },
  { slug: "kanpur", name: "Kanpur", state: "Uttar Pradesh", known: "leather goods and textiles", landmark: "JK Temple" },
  { slug: "kochi", name: "Kochi", state: "Kerala", known: "spices and coir products", landmark: "Fort Kochi" },
  { slug: "kolkata", name: "Kolkata", state: "West Bengal", known: "jute, leather goods and handlooms", landmark: "Howrah Bridge" },
  { slug: "kota", name: "Kota", state: "Rajasthan", known: "Kota Doria sarees", landmark: "Seven Wonders Park" },
  { slug: "lucknow", name: "Lucknow", state: "Uttar Pradesh", known: "chikankari and ethnic wear", landmark: "Bara Imambara" },
  { slug: "meerut", name: "Meerut", state: "Uttar Pradesh", known: "sports goods", landmark: "Augarnath Temple" },
  { slug: "mumbai", name: "Mumbai", state: "Maharashtra", known: "fashion, beauty and lifestyle brands", landmark: "the Gateway of India" },
  { slug: "mysuru", name: "Mysuru", state: "Karnataka", known: "silk and incense products", landmark: "Mysore Palace" },
  { slug: "nagpur", name: "Nagpur", state: "Maharashtra", known: "oranges and orange-based food products", landmark: "Deekshabhoomi" },
  { slug: "nashik", name: "Nashik", state: "Maharashtra", known: "grapes, raisins and other farm produce", landmark: "Panchavati" },
  { slug: "noida", name: "Noida", state: "Uttar Pradesh", known: "electronics and garments", landmark: "Okhla Bird Sanctuary" },
  { slug: "patna", name: "Patna", state: "Bihar", known: "Madhubani art and handicrafts", landmark: "Golghar" },
  { slug: "pune", name: "Pune", state: "Maharashtra", known: "auto parts and consumer goods", landmark: "Shaniwar Wada" },
  { slug: "rajkot", name: "Rajkot", state: "Gujarat", known: "engineering parts and jewellery", landmark: "Kaba Gandhi No Delo" },
  { slug: "ranchi", name: "Ranchi", state: "Jharkhand", known: "tribal art and lac products", landmark: "Hundru Falls" },
  { slug: "srinagar", name: "Srinagar", state: "Jammu and Kashmir", known: "shawls, handicrafts and dry fruits", landmark: "Dal Lake" },
  { slug: "surat", name: "Surat", state: "Gujarat", known: "sarees, dress material and textiles", landmark: "Dumas Beach" },
  { slug: "udaipur", name: "Udaipur", state: "Rajasthan", known: "handicrafts and gifts", landmark: "Lake Pichola" },
  { slug: "vadodara", name: "Vadodara", state: "Gujarat", known: "engineering goods and handicrafts", landmark: "Laxmi Vilas Palace" },
  { slug: "varanasi", name: "Varanasi", state: "Uttar Pradesh", known: "silk sarees and handlooms", landmark: "the Ganga ghats" },
  { slug: "visakhapatnam", name: "Visakhapatnam", state: "Andhra Pradesh", known: "seafood and Etikoppaka wooden toys", landmark: "RK Beach" },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
export const cityPath = (slug: string) => `/account-management-services-in-${slug}`;

export const process6 = [
  { title: "Free account audit", text: "We review your listings, ads, account health and operations, then tell you what to fix first." },
  { title: "Strategy and onboarding", text: "We agree on goals, categories and a simple plan, and get access to your accounts the safe way." },
  { title: "Listing and content upgrade", text: "Titles, keywords, images and descriptions are rebuilt so products rank and convert." },
  { title: "Ads launch", text: "Ad campaigns start small, then scale on the products and keywords that earn a profit." },
  { title: "Operations and compliance", text: "Orders, returns, claims, inventory and policy checks are handled every day." },
  { title: "Weekly review and reporting", text: "A clear report and a short review call, so you always know what's next." },
];

export const plan90 = [
  { month: "Month 1", title: "Foundation", points: ["Account and listing audit", "Fix errors, suppressed and low-quality listings", "Keyword research and title upgrades", "Order and return process set up"] },
  { month: "Month 2", title: "Growth", points: ["Ad campaigns launched and tuned", "Images and A+ or brand content improved", "Pricing and promotion plan", "First full performance review"] },
  { month: "Month 3", title: "Scale", points: ["Scale products that are earning a profit", "Cut spend on what isn't working", "Prepare for the next sale event", "Plan for the next 90 days"] },
];

export const expectNote = "Results depend on your category, products, pricing and competition. We don't promise specific sales numbers.";

export type Guide = { title: string; body: string[]; list?: string[] };

export const marketplaceContent: Record<
  "amazon" | "flipkart" | "myntra" | "meesho",
  { guides: Guide[]; faqs: { q: string; a: string }[] }
> = {
  amazon: {
    guides: [
      {
        title: "How to open an Amazon seller account in India",
        body: ["Amazon needs a few documents and a verification step before you can list products. We prepare everything first, so the application goes through cleanly."],
        list: ["PAN card and GSTIN (needed for most categories)", "Bank account in the business or proprietor's name", "ID and address proof of the owner", "Mobile number and email you can access", "Product category, brand details and, where needed, trademark"],
      },
      {
        title: "Brand Registry and A+ content",
        body: ["Registering your brand protects your listings from copycats and unlocks A+ content, Brand Stores and more ad options. A trademark application is the usual starting point, and our business desk can file it for you."],
      },
      {
        title: "Suspended Amazon account? How reinstatement works",
        body: ["Accounts are usually suspended for performance metrics, policy violations, authenticity complaints or linked-account issues. An appeal needs a clear Plan of Action: the root cause, what you fixed, and how you'll prevent it. We prepare it with you. The final decision always rests with Amazon, and we can't guarantee reinstatement."],
      },
    ],
    faqs: [
      { q: "Do I need a brand to sell on Amazon?", a: "No. You can sell generic products without a brand. A registered brand unlocks Brand Registry, A+ content and better protection." },
      { q: "FBA, Easy Ship or self-ship: which is best?", a: "It depends on your product size, margins and order volume. We compare the options for your catalogue and set up the one that earns you the most profit." },
      { q: "How do you manage my Amazon ads?", a: "We build campaigns by product and keyword, set budgets that match your margins, and review search terms every week to remove waste." },
      { q: "Will you need my Amazon password?", a: "No. We ask you to add us through Amazon's user permissions, so you keep control and can remove access any time." },
    ],
  },
  flipkart: {
    guides: [
      {
        title: "How to start selling on Flipkart",
        body: ["Flipkart sellers register through Seller Hub. Some categories and brands need extra approval. We get the paperwork right before you apply."],
        list: ["PAN card and GSTIN", "Bank account details and a cancelled cheque", "ID and address proof of the owner", "Signature and business details", "Brand approval documents where the category needs them"],
      },
      {
        title: "Listing quality and visibility",
        body: ["Flipkart ranks listings on content quality, price, delivery and customer experience. We fix titles, images and attributes so your products qualify for better visibility."],
      },
      {
        title: "Sale events and returns",
        body: ["Big sale events can bring many orders in a few days, and returns can eat your profit. We plan stock and pricing before each event, and file claims for return abuse or damaged products where you're eligible."],
      },
    ],
    faqs: [
      { q: "Can a new seller get approved quickly?", a: "Approval depends on your documents and category. We check everything before you apply, so avoidable rejections are less likely." },
      { q: "Do you handle Flipkart ads?", a: "Yes. We run and optimise Flipkart's ad formats, set budgets by product and watch your return on spend." },
      { q: "Can you help with return claims?", a: "Yes. We track returns, collect proof and raise claims for eligible cases such as damaged or wrong items." },
      { q: "Do you help us prepare for sale events?", a: "Yes. We plan stock, pricing and offers ahead of each event so you can take part without losing margin." },
    ],
  },
  myntra: {
    guides: [
      {
        title: "Who can sell on Myntra?",
        body: ["Myntra mainly works with brands and approved fashion and lifestyle sellers. Onboarding is subject to Myntra's own approval. We help you present your brand, catalogue and documents in the best way before you apply."],
        list: ["Brand name and, usually, trademark or brand authorisation", "GSTIN and PAN", "Bank account details", "Product range and pricing plan", "Quality product images that meet Myntra's guidelines"],
      },
      {
        title: "Fashion catalogue and size charts",
        body: ["A clean catalogue is the base of everything on Myntra. We build style-wise listings, accurate size charts and image sets that follow Myntra's guidelines, which also helps reduce size-related returns."],
      },
      {
        title: "Reducing returns",
        body: ["Returns are the biggest margin risk in fashion. We look at return reasons by style and size, improve fit information and images, and flag styles that cost you more than they earn."],
      },
    ],
    faqs: [
      { q: "Can small brands sell on Myntra?", a: "Many small brands do, but Myntra approves brands at its own discretion. We help you prepare the strongest possible application." },
      { q: "What is EORS?", a: "End of Reason to Sell is one of Myntra's big sale events. We plan stock, discounts and ad support well in advance." },
      { q: "Do you help with product photography?", a: "We guide your photo shoot and can arrange creatives support so images meet Myntra's standards." },
      { q: "How do you lower returns?", a: "By improving size charts and product information, finding problem styles and fixing quality or fit issues with you." },
    ],
  },
  meesho: {
    guides: [
      {
        title: "How to become a Meesho supplier",
        body: ["Meesho's supplier panel is simple to join, and some sellers can start with an Enrolment ID instead of a GST number. Policies change, so we check the latest rules when you apply."],
        list: ["PAN card", "GSTIN, or Enrolment ID where allowed", "Bank account details", "Pickup address", "Product photos and a first set of products"],
      },
      {
        title: "Pricing for profit on Meesho",
        body: ["Meesho shoppers are very price-aware. We work out your true cost per order (product, packaging, shipping, returns) so your listed price stays profitable."],
      },
      {
        title: "Cutting returns and RTO",
        body: ["Return-to-origin and returns hurt margins fast. We improve product descriptions and images, check packaging and quality, and track which products and pin codes cause the most losses."],
      },
    ],
    faqs: [
      { q: "Can I sell on Meesho without GST?", a: "Some sellers can start with an Enrolment ID, depending on category and current rules. We check what applies to you. Our GST registration costs ₹1,000." },
      { q: "How many products should I upload?", a: "Start with your best-selling and best-margin products, then add more. We create catalogues in bulk so you can move quickly." },
      { q: "Why do my Meesho orders drop suddenly?", a: "Common reasons are poor ratings, high returns, slow dispatch or pricing changes. We diagnose the cause and fix it." },
      { q: "Do you handle Meesho ads?", a: "Yes. We run Meesho Ads on products that can earn a profit, and pause the ones that can't." },
    ],
  },
};

export function cityFaqs(city: string) {
  return [
    { q: `Do you work with sellers in ${city}?`, a: `Yes. We work online with sellers in ${city} and across India, over WhatsApp, phone and video calls. You don't need to visit an office.` },
    { q: `Which marketplaces do you manage for ${city} sellers?`, a: "Amazon, Flipkart, Myntra and Meesho. We focus on these four so our team knows each one in depth." },
    { q: "How much does account management cost?", a: "Account setup and listing up to 30 SKUs are free, with basic support for up to 1 month. The Growth package (ad optimisation and a monthly report) is ₹2,999 for 1 month, ₹5,499 for 2 months or ₹7,499 for 3 months. An Amazon Brand Store with A+ content for up to 200 SKUs is ₹5,000, one time. Meesho is lower: ₹1,999, ₹3,699 or ₹4,999 for the Growth package, and ₹2,999 for the brand store." },
    { q: "Can you help me register GST and my business?", a: "Yes. Our business desk handles GST registration (₹1,000), returns, ITR, MSME, trademark, company registration and more, all online." },
    { q: "Do you offer a free audit?", a: "Yes. Send your details and we'll review your listings, ads and operations and tell you what to fix first." },
  ];
}
