/* ============================================================
   E Vyapar Sarthi — all business details in one place.
   Anything in [square brackets] is a PLACEHOLDER: replace it.
   ============================================================ */

export const site = {
  name: "E Vyapar Sarthi",
  tagline: "आपके ऑनलाइन व्यापार का सारथी",
  url: "https://evyaparsarthi.vercel.app", // change this when you buy your own domain
  // WhatsApp: country code + number, digits only
  whatsapp: "918986943353",
  phoneDisplay: "+91 89869 43353",
  phoneHref: "tel:+918986943353",
  email: "evyaparsarthi@gmail.com", // temporary: switch to a domain email once the domain is bought
  hours: "Mon–Sat, 10 AM – 5 PM IST",
  address: "4th Floor, J&Sons Residence, Bargain Road, near Ganga Hospital, Bargain Village, Ranchi, Jharkhand 834009",
  legalName: "EVYAPAR SARTHI",
  social: {
    instagram: "https://www.instagram.com/evyaparsarthi",
    facebook: "https://www.facebook.com/share/1JEUwHxfRJ/",
    youtube: "", // add when you have a channel
    whatsappChannel: "https://whatsapp.com/channel/0029VbEc5bHEFeXtcdd6JE45",
  },
};

export function waLink(message = "Hello E Vyapar Sarthi, I need help with my seller account.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { group: "Core services", label: "All seller services", href: "/services" },
      { group: "Core services", label: "Listings and cataloguing", href: "/services#listing" },
      { group: "Core services", label: "Ads and PPC", href: "/services#ads" },
      { group: "Core services", label: "Creatives and brand stores", href: "/services#creative" },
      { group: "Core services", label: "GST, registrations and tax", href: "/business-registration-services" },
      { group: "Core services", label: "Launch offers", href: "/offers" },
      { group: "Core services", label: "Free profit calculators", href: "/calculators" },
      { group: "Core services", label: "Free seller tools", href: "/tools" },
      { group: "Marketplaces", label: "Amazon account management", href: "/marketplaces/amazon" },
      { group: "Marketplaces", label: "Flipkart account management", href: "/marketplaces/flipkart" },
      { group: "Marketplaces", label: "Myntra account management", href: "/marketplaces/myntra" },
      { group: "Marketplaces", label: "Meesho account management", href: "/marketplaces/meesho" },
    ],
  },
  { label: "Registrations", href: "/business-registration-services" },
  { label: "Learn", href: "/learn" },
  { label: "Seller Tools", href: "/tools" },
  { label: "Cities", href: "/city" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export type Marketplace = {
  slug: "amazon" | "flipkart" | "myntra" | "meesho";
  name: string;
  short: string;
  color: string; // accent used on cards
  bg: string;
  best: string;
  intro: string;
  services: string[];
};

export const marketplaces: Marketplace[] = [
  {
    slug: "amazon",
    name: "Amazon",
    short: "Seller Central, Brand Registry, A+ and Sponsored Ads",
    color: "#E47911",
    bg: "#FFF4E8",
    best: "Brands and sellers who want reach across India with FBA, Easy Ship or self-ship.",
    intro:
      "Amazon rewards accounts that follow its rules closely and keep listings sharp. We run your Seller Central day to day: listings, A+ content, ads, account health and reimbursements.",
    services: [
      "Seller Central registration and verification",
      "Brand Registry with trademark support",
      "Listing creation, keywords and A+ content",
      "Sponsored Products, Brands and Display ads",
      "FBA, Easy Ship and self-ship setup",
      "Account health, policy issues and appeals",
      "SAFE-T claims and FBA reimbursements",
      "Buy Box, pricing and coupon strategy",
    ],
  },
  {
    slug: "flipkart",
    name: "Flipkart",
    short: "Seller Hub, listing quality, Flipkart Ads and sale events",
    color: "#2874F0",
    bg: "#EAF2FF",
    best: "Sellers who want strong volume during Big Billion Days and other sale events.",
    intro:
      "Flipkart growth depends on listing quality, the right sale events and controlled ad spend. We manage Seller Hub end to end so your products stay visible and profitable.",
    services: [
      "Seller Hub registration and onboarding",
      "Brand approval and category approvals",
      "Bulk listing and listing-quality fixes",
      "Flipkart Ads (PLA and PCA) management",
      "Big Billion Days and sale-event planning",
      "Flipkart Assured and fulfilment setup",
      "Returns, SPF claims and dispute handling",
      "Payment and commission reconciliation",
    ],
  },
  {
    slug: "myntra",
    name: "Myntra",
    short: "Fashion catalogue, size charts, styling and returns control",
    color: "#FF3F6C",
    bg: "#FFEDF1",
    best: "Fashion, footwear, accessories and beauty brands that want a premium audience.",
    intro:
      "Myntra is strict about fashion catalogue standards. We prepare your catalogue, images and size charts the way Myntra expects, then manage ads and returns to protect your margins.",
    services: [
      "Myntra partner onboarding and brand approval",
      "Fashion catalogue and style-code setup",
      "Size charts and image guideline compliance",
      "Myntra ads and visibility campaigns",
      "End of Reason to Sell (EORS) sale planning",
      "Returns and RTO reduction",
      "Inventory and SJIT / PPMP model support",
      "Payment reconciliation",
    ],
  },
  {
    slug: "meesho",
    name: "Meesho",
    short: "Zero-commission onboarding, bulk catalogues and pricing",
    color: "#9F2089",
    bg: "#F8EAF6",
    best: "New and value-focused sellers who want orders fast with low upfront cost.",
    intro:
      "Meesho brings high order volume for value products. We set up your supplier panel, upload catalogues in bulk, price for profit and keep returns under control.",
    services: [
      "Meesho supplier registration (GST and non-GST)",
      "Bulk catalogue creation and upload",
      "Profit-based pricing strategy",
      "Meesho Ads management",
      "Order processing and dispatch tracking",
      "Return and RTO reduction",
      "Quality and rating improvement",
      "Payment and penalty reconciliation",
    ],
  },
];

export const coreServices = [
  {
    icon: "Settings2",
    title: "Account management",
    text: "Daily handling of orders, inventory, returns and account health on every marketplace you sell on.",
  },
  {
    icon: "ListChecks",
    title: "Cataloguing and listing",
    text: "Keyword-rich titles, bullet points and descriptions, uploaded in bulk and kept error-free.",
  },
  {
    icon: "Megaphone",
    title: "Advertising and PPC",
    text: "Sponsored ads planned around your margins, with ACoS kept in check and budgets used wisely.",
  },
  {
    icon: "Camera",
    title: "Product photos and creatives",
    text: "Marketplace-ready product photos, infographics and lifestyle images that help shoppers buy.",
  },
  {
    icon: "Store",
    title: "Brand store setup",
    text: "A branded storefront and A+ content that make your products look premium and trustworthy.",
  },
  {
    icon: "BarChart3",
    title: "Analytics and reporting",
    text: "Clear weekly and monthly reports on sales, ads and payments, with next steps you can follow.",
  },
] as const;

export const expertise = [
  {
    icon: "ShieldCheck",
    title: "Account and operations management",
    text: "Keep your seller accounts stable, compliant and running smoothly every single day.",
    tags: ["Keyword research", "Order and return handling", "Inventory management", "Policy compliance"],
    href: "/services#operations",
  },
  {
    icon: "TrendingUp",
    title: "Performance marketing and PPC",
    text: "Get seen by the right buyers with ad campaigns measured against real profit, not just clicks.",
    tags: ["Sponsored ad campaigns", "ACoS and budget control", "Festival sale strategy", "Outside traffic to listings"],
    href: "/services#ads",
  },
  {
    icon: "Palette",
    title: "Creative and brand building",
    text: "Turn product pages into a brand experience that shoppers remember and return to.",
    tags: ["Product photography", "A+ content", "Brand store design", "Infographics and videos"],
    href: "/services#creative",
  },
] as const;

/* Business desk: prices as provided by the business owner. */
export type RegService = {
  name: string;
  category: "GST and tax" | "Registration" | "Licences and IP" | "Loan reports";
  price: string;
  time?: string;
  popular?: boolean;
  text: string;
};

export const registrationServices: RegService[] = [
  { name: "GST registration", category: "GST and tax", price: "₹1,000", time: "2 days", popular: true, text: "A new GSTIN for proprietors, partnerships, LLPs and companies. We check documents, file the application and follow up until your certificate arrives." },
  { name: "GST return filing", category: "GST and tax", price: "₹500", time: "2 days", text: "GSTR-1 and GSTR-3B filed on time, with marketplace TCS from Amazon, Flipkart, Myntra and Meesho matched correctly." },
  { name: "Income tax return (ITR)", category: "GST and tax", price: "₹500", time: "1 day", popular: true, text: "ITR filing for online sellers, traders, freelancers and salaried people, with every eligible deduction checked." },
  { name: "Balance sheet preparation", category: "GST and tax", price: "₹500 / year", time: "Per year", text: "Yearly balance sheet and profit and loss statement for your ITR, bank loans and credit limits." },
  { name: "MSME / Udyam registration", category: "Registration", price: "₹500", time: "1 day", text: "Your Udyam certificate, so you can access MSME loans, subsidies and lower trademark fees." },
  { name: "Partnership firm registration", category: "Registration", price: "₹5,000", time: "2 days", text: "Partnership deed drafting, firm PAN and registration to start a business with partners." },
  { name: "Private limited company", category: "Registration", price: "₹9,500 + govt. fees", time: "10 days", popular: true, text: "Full Pvt Ltd incorporation: name approval, DIN, MOA and AOA, incorporation certificate, PAN and TAN." },
  { name: "LLP registration", category: "Registration", price: "₹9,000", time: "10 days", text: "Limited liability partnership setup with name reservation, LLP agreement, LLPIN, PAN and TAN." },
  { name: "Startup India registration", category: "Registration", price: "₹6,000", time: "2 days", text: "DPIIT Startup India recognition for eligible companies and LLPs, for tax benefits and scheme access." },
  { name: "Food licence (FSSAI)", category: "Licences and IP", price: "₹550", time: "2 days", text: "FSSAI basic registration for food brands, home kitchens and food sellers on online marketplaces." },
  { name: "Trademark registration", category: "Licences and IP", price: "₹7,500", time: "2 days", popular: true, text: "Trademark search, class selection and filing, so you can use ™ and apply for Amazon Brand Registry." },
  { name: "Import export code (IEC)", category: "Licences and IP", price: "₹2,000", time: "2 days", text: "DGFT IEC registration to import goods or export your products, including through global selling programmes." },
  { name: "ISO certification", category: "Licences and IP", price: "₹2,500", time: "2 days", text: "ISO 9001 and other ISO certification support to build trust with B2B buyers and tenders." },
  { name: "Digital signature (DSC)", category: "Licences and IP", price: "₹1,500", text: "Class 3 digital signature for GST, MCA, income tax, e-tender and DGFT filings, verified online." },
  { name: "Project report", category: "Loan reports", price: "₹1,100", text: "A bank-ready project report for business loans, Mudra and PMEGP, with cost and profit projections." },
  { name: "CMA data report", category: "Loan reports", price: "₹1,000", text: "Credit Monitoring Arrangement data for business loans and working-capital limits." },
];

/* Pricing, agreed with the owner. Edit the numbers here. */
export const pricing = {
  free: {
    title: "Included free",
    note: "On Amazon, Flipkart, Myntra and Meesho. Starts once you share your documents and approvals.",
    items: [
      "Free account audit and call, then account setup and launch",
      "Listing and cataloguing for up to 30 SKUs",
      "Basic marketplace support for up to 1 month",
      "A basic account manager for up to 1 month",
    ],
  },
  package: {
    title: "Growth package",
    note: "Everything in the free part, plus ad optimisation and a monthly report. Your free items continue during the package.",
    items: [
      "Account manager for your account",
      "Ad optimisation and campaign checks",
      "Monthly report with clear next steps",
      "Listing and account support",
    ],
    options: [
      { months: 1, total: 2999 },
      { months: 2, total: 5499 },
      { months: 3, total: 7499 },
    ],
  },
  /* Meesho is priced lower than the other marketplaces. */
  meesho: {
    options: [
      { months: 1, total: 1999 },
      { months: 2, total: 3699 },
      { months: 3, total: 4999 },
    ],
    brandStorePrice: 2999,
  },
  brandStore: {
    title: "Amazon Brand Store and A+ content",
    price: 5000,
    note: "One-time price for up to 200 SKUs, for Amazon sellers with a registered brand.",
    items: [
      "Brand store design and set-up",
      "A+ content for up to 200 SKUs",
      "Photos and video: you supply them, or we enhance some for you",
      "Standard templates and one round of changes",
    ],
  },
};

export const faqs = [
  {
    q: "What does an ecommerce account management service do?",
    a: "We run the day-to-day work of your seller accounts: listings, pricing, ads, orders, returns, claims, account health and payment checks. You focus on products and stock; we handle the marketplace side.",
  },
  {
    q: "How much does account management cost?",
    a: "Account setup, listing up to 30 SKUs, basic support and a basic account manager for up to 1 month are free. The Growth package adds ad optimisation and a monthly report: ₹2,999 for 1 month, ₹5,499 for 2 months or ₹7,499 for 3 months. An Amazon Brand Store with A+ content for up to 200 SKUs is ₹5,000, one time. Meesho is lower: ₹1,999, ₹3,699 or ₹4,999 for the Growth package, and ₹2,999 for the brand store.",
  },
  {
    q: "Which marketplaces do you manage?",
    a: "We focus only on Amazon, Flipkart, Myntra and Meesho. Working on four platforms lets our team know each one in depth.",
  },
  {
    q: "How soon will I see results?",
    a: "Listing and account fixes often show impact within a few weeks. Ads and ranking improvements usually build over one to three months, depending on your category and competition.",
  },
  {
    q: "Can you help with a suspended or blocked seller account?",
    a: "Yes. We review the reason for suspension, prepare a plan of action and help you file an appeal with the marketplace. Results depend on the case and the marketplace's decision.",
  },
  {
    q: "Do you offer a free account audit?",
    a: "Yes. Share your details and we'll review your listings, ads and operations, then tell you what to fix first, free of charge.",
  },
  {
    q: "Can I sell online without GST?",
    a: "Meesho allows some non-GST sellers through Enrolment ID. Amazon, Flipkart and Myntra require GST for most categories. We can get your GST registered for ₹1,000.",
  },
  {
    q: "Will I still own my seller account?",
    a: "Always. Your accounts stay in your name and under your control. We work as your service team and you can change our access at any time.",
  },
];

/* [PLACEHOLDER] Replace with your real numbers. */
export const stats = [
  { value: "4", label: "Marketplaces, deeply managed" },
  { value: "16", label: "Registration and tax services" },
  { value: "Mon–Sat", label: "Support, 10 AM – 5 PM" },
  { value: "Pan-India", label: "Online help for sellers everywhere" },
];

/* [PLACEHOLDER] Replace with real reviews from your clients (with their permission). */
export const testimonials = [
  { quote: "[A real review from one of your clients goes here: what changed after working with you.]", name: "[Client name]", role: "[Amazon seller, category]", platform: "Amazon" },
  { quote: "[A real review from one of your clients goes here: what changed after working with you.]", name: "[Client name]", role: "[Flipkart seller, category]", platform: "Flipkart" },
  { quote: "[A real review from one of your clients goes here: what changed after working with you.]", name: "[Client name]", role: "[Myntra seller, category]", platform: "Myntra" },
  { quote: "[A real review from one of your clients goes here: what changed after working with you.]", name: "[Client name]", role: "[Meesho seller, category]", platform: "Meesho" },
];
