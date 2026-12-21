export type Lesson = { title: string; body: string; tip?: string };
export type Track = {
  slug: string;
  title: string;
  level: "Beginner" | "Beginner to intermediate" | "Intermediate";
  color: string;
  bg: string;
  short: string;
  intro: string;
  lessons: Lesson[];
};

/* General guidance only. Marketplace rules change often, so each track tells learners to confirm current rules in their seller panel. */
export const tracks: Track[] = [
  {
    slug: "amazon-basics",
    title: "Amazon seller basics",
    level: "Beginner",
    color: "#e47911",
    bg: "#fdf0e0",
    short: "From registration to your first sale on Amazon India.",
    intro: "A step-by-step path for new Amazon sellers. Each lesson takes about five minutes to read.",
    lessons: [
      { title: "What you need before you register", body: "Keep your PAN, GSTIN (needed for most categories), a bank account in the business or owner's name, ID and address proof, and a mobile number and email you can access. Having everything ready makes verification smoother.", tip: "Documents ek folder mein rakhiye. Naam aur address har jagah same hona chahiye." },
      { title: "Choosing a category and product", body: "Some categories need approval and some need extra papers. Choose products you can source reliably, with enough margin after marketplace fees, shipping and returns. Check your category rules in Seller Central before you buy stock." },
      { title: "Writing a listing that ranks", body: "Use a clear title with your main keyword, five benefit-led bullet points, a simple description and sharp images. Search for what buyers type, not what you call the product.", tip: "Title mein brand, product, size aur use likhiye. Keyword stuffing se bachiye." },
      { title: "Choosing how to ship", body: "You can ship yourself or use the marketplace's fulfilment services. Compare cost, speed and effort for your product size and volume. Fast, reliable delivery helps both conversion and account health." },
      { title: "Keeping your account healthy", body: "Watch your performance dashboard: late dispatch, order defects and policy notices. Reply to notices quickly and keep proof of your sourcing. A healthy account is easier to grow than a damaged one to repair." },
      { title: "Your first ads, simply", body: "Start with a small daily budget on a few relevant keywords. Check results after a week. Pause what spends without selling, and put more money behind what sells. Do not chase clicks. Chase profitable orders." },
    ],
  },
  {
    slug: "flipkart-basics",
    title: "Flipkart seller basics",
    level: "Beginner",
    color: "#2874f0",
    bg: "#e4eefe",
    short: "Register, list and start selling on Flipkart.",
    intro: "A beginner path for Flipkart Seller Hub, from onboarding to your first orders.",
    lessons: [
      { title: "Getting onboarded on Seller Hub", body: "Register with your business details, GSTIN, bank account and pickup address. Complete verification and check which categories you are allowed to sell in. Approvals can take time, so apply early.", tip: "Pickup address sahi daaliye. Galat address se shipping rukti hai." },
      { title: "Creating your first listings", body: "Pick the exact category and fill every required attribute. Good titles, clear photos and correct sizes reduce returns and improve visibility. Upload a few products first, then scale." },
      { title: "Pricing with fees in mind", body: "Work out your profit per order before you set a price: product cost, packaging, commission, shipping, GST on fees and expected returns. Our free calculator on this site can help you try numbers." },
      { title: "Understanding sale events", body: "Marketplaces run big sale events. Joining a sale can bring orders, but discounts reduce margin. Join only when the numbers still work, and keep enough stock ready." },
      { title: "Dispatch, returns and ratings", body: "Dispatch on time, pack carefully and use clear product photos so buyers know what to expect. Fewer returns and better ratings help your listings in search." },
    ],
  },
  {
    slug: "myntra-basics",
    title: "Myntra brand basics",
    level: "Beginner to intermediate",
    color: "#e5358b",
    bg: "#fde7f2",
    short: "How brands get ready for Myntra and what to expect.",
    intro: "Myntra mainly works with brands and has its own approval process. This track helps you prepare.",
    lessons: [
      { title: "Is your brand ready?", body: "Myntra looks at brand quality, design, pricing and consistency. Before applying, make sure you have a clear brand name, a product range with good photos and a steady supply plan. Timelines depend on Myntra's approval." },
      { title: "Documents and brand papers", body: "You will usually need business and GST papers, bank details and brand proof such as a trademark or authorisation where it applies. Keep your documents clear and matching." },
      { title: "Photos and size charts", body: "Fashion shoppers decide on photos and fit. Use clean, high-quality images, show details, and add a correct size chart. Wrong sizing is one of the biggest causes of returns.", tip: "Size chart mein asli naap likhiye, andaza nahi." },
      { title: "Catalogue quality", body: "Fill in fabric, fit, pattern, occasion and care instructions. Complete, accurate details help shoppers find you through filters." },
      { title: "Handling returns in fashion", body: "Returns are common in fashion. Track the reasons, fix size and photo issues, and pack well. Lower returns protect your profit more than one extra sale." },
    ],
  },
  {
    slug: "meesho-basics",
    title: "Meesho supplier basics",
    level: "Beginner",
    color: "#9b2fae",
    bg: "#f6e8f9",
    short: "Start selling on Meesho and keep your profit safe.",
    intro: "Meesho is price-sensitive, so small cost details matter. This track covers the essentials.",
    lessons: [
      { title: "Registering as a supplier", body: "You will usually register with your GST number, or an Enrolment ID where allowed, plus bank details and a pickup address. Check the current requirements in the supplier panel for your category." },
      { title: "Uploading your catalogue", body: "Upload products in bulk where you can, with clear photos on a plain background and honest descriptions. Variants and sizes should match exactly what you ship." },
      { title: "Pricing for profit", body: "Buyers compare prices closely. Work out your real cost: product, packaging, shipping, returns and any fees. A low price with a loss on every order only grows your losses.", tip: "Price rakhne se pehle total kharcha jod lijiye." },
      { title: "Shipping weight and disputes", body: "Wrong weights can change your shipping charge. Enter accurate product weights, pack consistently and keep photos of packed parcels in case of a dispute." },
      { title: "Cutting returns", body: "Returns and failed deliveries hurt profit. Use accurate photos and sizes, confirm details with buyers where possible and pack securely." },
    ],
  },
  {
    slug: "gst-for-sellers",
    title: "GST and registrations for sellers",
    level: "Beginner",
    color: "#1f3b73",
    bg: "#e8eefa",
    short: "The paperwork online sellers commonly need, in plain words.",
    intro: "A plain-language introduction to the registrations and filings sellers commonly deal with. This is general information, not tax advice.",
    lessons: [
      { title: "Why GST comes up so quickly", body: "Most marketplaces ask for a GST number during registration for many categories. Rules differ by marketplace, category and where you sell, so check what applies to you." },
      { title: "Other registrations you may need", body: "Depending on your business you may need MSME or Udyam registration, an FSSAI licence for food, an import-export code, or a trademark for brand protection. Each solves a different problem." },
      { title: "Filing on time", body: "GST returns have due dates. Late or wrong filings can lead to penalties, and marketplace sales involve tax collected at source, so your records must match.", tip: "Har mahine ki date calendar mein daal dijiye." },
      { title: "Keeping simple books", body: "Keep invoices, expense bills and payment records in one place. Clean records make filing faster and help you see your real profit." },
      { title: "When to talk to a professional", body: "Tax rules depend on your situation. Use this track to understand the basics, and confirm details with a qualified professional. Our business desk handles registrations and filing and works with qualified professionals." },
    ],
  },
  {
    slug: "ads-and-growth",
    title: "Ads and growth for marketplace sellers",
    level: "Intermediate",
    color: "#0c8f6a",
    bg: "#e1f6ee",
    short: "Spend ad money wisely and read the numbers that matter.",
    intro: "For sellers who have a few sales and want to grow without wasting budget.",
    lessons: [
      { title: "ACoS and ROAS in simple words", body: "ACoS is ad spend divided by ad sales. ROAS is ad sales divided by ad spend. Compare your ACoS with your profit margin. If ads cost more than your margin, you lose money on ad orders. Try our free ACoS calculator." },
      { title: "Choosing keywords", body: "Start with keywords closely related to your product. Add new ones from search term reports and block those that bring clicks but no sales." },
      { title: "Setting a daily budget", body: "Begin small, review weekly and increase budget only on campaigns that sell profitably. Avoid changing everything every day, because you need time to see results." },
      { title: "Improving the listing first", body: "Ads send shoppers to your listing. If photos, price or reviews are weak, ads will not convert. Fix the listing, then spend on traffic.", tip: "Pehle listing theek kijiye, phir ad chalaiye." },
      { title: "Reading reports weekly", body: "Check orders, returns, ad spend and profit once a week. Small, regular reviews catch problems early and show what to repeat." },
    ],
  },
];

export const trackBySlug = (slug: string) => tracks.find((t) => t.slug === slug);
