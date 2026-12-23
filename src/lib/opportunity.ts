/* Figures and seller stories shown on the blog page. Checked against the linked pages in December 2026.
   Update them when newer figures come out, and keep each number next to its source. */

export const sources = {
  amazon: { name: "Amazon press release, 2026", url: "https://press.aboutamazon.com/in/2026/12/amazon-reaches-27-billion-in-cumulative-ecommerce-exports-from-india-advances-towards-80-billion-target-by-2030" },
  ibef: { name: "IBEF e-commerce industry page, 2026", url: "https://www.ibef.org/industry/ecommerce" },
};

export const marketStats = [
  { value: "₹11.6 → ₹32 lakh crore", label: "India's e-commerce market, 2024 to 2030 (projected)", source: "ibef" },
  { value: "About 29–30 crore", label: "Online shoppers in India in 2025", source: "ibef" },
  { value: "Around 65%", label: "Share of new shoppers from tier-2 and smaller cities", source: "ibef" },
  { value: "2.4 lakh+", label: "Indian exporters registered on Amazon Global Selling", source: "amazon" },
] as const;

/* growth a year over 10 years, Amazon Global Selling exports */
export const categoryGrowth = [
  { name: "Health and personal care", pct: 45 },
  { name: "Grocery", pct: 44 },
  { name: "Beauty", pct: 42 },
  { name: "Toys", pct: 35 },
  { name: "Home", pct: 30 },
  { name: "Furniture", pct: 27 },
  { name: "Apparel", pct: 23 },
];

/* export sales in ₹ crore, January 2025 to Q3 2026. The sources publish US dollars;
   money on this page is converted at about ₹93 to the dollar (23 December 2026). */
export const cityExports = [
  { city: "Erode", state: "Tamil Nadu", crore: 1128 },
  { city: "Moradabad", state: "Uttar Pradesh", crore: 770 },
  { city: "Anand", state: "Gujarat", crore: 641 },
  { city: "Haridwar", state: "Uttarakhand", crore: 520 },
  { city: "Panipat", state: "Haryana", crore: 473 },
  { city: "Kangra", state: "Himachal Pradesh", crore: 371 },
];

export const stories = [
  {
    marketplace: "Amazon",
    name: "Kumar Gowle",
    place: "Srirangapatna, near Mysuru",
    what: "Garden tools",
    start: "8–10 products online",
    now: "200+ products",
    text: "After 10th standard, Kumar began selling garden equipment online as a distributor. Sales grew about 10 times in the first six months, and he went on to set up his own unit making small farm tools.",
    url: "https://sell.amazon.in/seller-success-stories/10th-pass-to-successful-businessman",
  },
  {
    marketplace: "Amazon",
    name: "Ravi Donga",
    place: "Surat",
    what: "Women's ethnic wear",
    start: "1 kurti design",
    now: "1,453 designs",
    text: "At 20, Ravi listed a first kurti made by his sisters Daya and Gulab. Amazon's story reports a manufacturing unit with 35 workers.",
    url: "https://sell.amazon.in/seller-success-stories/20-year-old-shines-as-an-entrepreneur",
  },
  {
    marketplace: "Amazon",
    name: "Yash Hisaria",
    place: "Mumbai",
    what: "Beauty products",
    start: "1 unused sunscreen tube",
    now: "His own brand",
    text: "Yash listed a spare sunscreen at 19, then borrowed from his father to have products made under his brand. Amazon reports about 1.5 lakh items sold and ₹2 crore revenue within seven months.",
    url: "https://sell.amazon.in/seller-success-stories/student-builds-own-brand-on-amazon",
  },
  {
    marketplace: "Flipkart",
    name: "Inderpreet Singh",
    place: "Ludhiana",
    what: "Kids' bicycles",
    start: "1–2 orders some days",
    now: "100+ a day in a sale",
    text: "Inderpreet sells children's cycles under Skyton Bikes. After a slow start in 2025, Flipkart reports more than 100 orders a day throughout his first Big Billion Days sale.",
    url: "https://stories.flipkart.com/from-ludhiana-entrepreneur-pedalling-to-success-with-flipkart",
  },
  {
    marketplace: "Flipkart",
    name: "Ayush Jain",
    place: "Indore",
    what: "Home storage",
    start: "About 700 units in month one",
    now: "1.25 lakh+ orders in 11 months",
    text: "Ayush's Ghar Organizers sells home storage products. Flipkart reports about 500 dispatches on a typical day, up to 2,500 during Big Billion Days, and a team of about 50.",
    url: "https://stories.flipkart.com/built-on-hope-grown-through-hustle-a-gen-z-pivot-to-the-indian-family-business",
  },
  {
    marketplace: "Meesho",
    name: "Sanjaybhai Savaliya",
    place: "Surat",
    what: "Textiles",
    start: "Joined Meesho in 2019",
    now: "1,000+ orders a day",
    text: "A textile manufacturer, Savaliya told Business Today in 2023 that he had reached ₹5–6 crore in annual sales on Meesho through several seller accounts.",
    url: "https://www.businesstoday.in/interactive/longread/can-meesho-deliver-profits-241-24-02-2023",
  },
  {
    marketplace: "Myntra",
    name: "Five Indian brands",
    place: "June 2026 sale",
    what: "Fashion and beauty",
    start: "Usual daily demand",
    now: "Over 70% higher",
    text: "VASTRADO, PLIX The Plant Fix, Mamaearth, The Souled Store and Powerlook averaged this jump in demand during Myntra's End of Reason Sale.",
    url: "https://youthnewsexpress.com/myntras-eors-records-1-3x-growth-in-new-customers-yoy-made-in-india-d2c-brands-record-40-growth-in-demand/",
  },
];

/* The other marketplaces. They publish different kinds of figures, so the periods differ: keep each period visible. */
export const otherMarkets = [
  {
    name: "Flipkart",
    headline: "Sale season reaches beyond the metros",
    period: "Big Billion Days, 11 days from 9 October 2026",
    stats: [
      { value: "20–22%", label: "More orders and buyers than the year before" },
      { value: "About 60%", label: "Buyers from tier-2 and smaller cities" },
      { value: "31%", label: "Of transacting sellers reported at 2x their usual business" },
      { value: "2.15x", label: "Growth for sellers in tier-2 and smaller cities" },
    ],
    chartTitle: "Seller growth by city, compared with usual days",
    bars: [
      { label: "Bhiwadi", value: 2.6, text: "2.6x" },
      { label: "Panipat", value: 2.5, text: "2.5x" },
      { label: "Tiruppur", value: 2.1, text: "2.1x" },
      { label: "Hisar", value: 2, text: "2x" },
    ],
    source: { name: "Flipkart announcement, October 2026", url: "https://stories.flipkart.com/announcement/flipkarts-big-billion-days-brings-in-more-users-across-categories" },
  },
  {
    name: "Myntra",
    headline: "Indian fashion brands are finding new shoppers",
    period: "End of Reason Sale, June 2026",
    stats: [
      { value: "1.3x", label: "First-time shoppers compared with the June 2025 sale" },
      { value: "55%", label: "Of first-time shopper growth from outside the metros" },
      { value: "5,000", label: "Brands taking part in the sale for the first time" },
      { value: "60 lakh+", label: "Styles on offer" },
    ],
    chartTitle: "Growth in demand",
    bars: [
      { label: "Five named brands, over their daily average", value: 70, text: "70%+" },
      { label: "Made-in-India D2C brands, over June 2025 sale", value: 40, text: "40%" },
    ],
    source: { name: "Myntra's sale release, as reported by Youth News Express", url: "https://youthnewsexpress.com/myntras-eors-records-1-3x-growth-in-new-customers-yoy-made-in-india-d2c-brands-record-40-growth-in-demand/" },
  },
  {
    name: "Meesho",
    headline: "A huge, price-conscious Bharat market",
    period: "Financial year 2025–26 (to March 2026)",
    stats: [
      { value: "26.4 crore", label: "Buyers in the year, up 33%" },
      { value: "9.6 lakh", label: "Active sellers, up 87%" },
      { value: "266.8 crore", label: "Orders placed, up 45.5%" },
      { value: "₹41,560 crore", label: "Value of goods sold, up 39%" },
    ],
    chartTitle: "Orders placed each year",
    bars: [
      { label: "2023–24", value: 134.2, text: "134.2 crore" },
      { label: "2024–25", value: 183.4, text: "183.4 crore" },
      { label: "2025–26", value: 266.8, text: "266.8 crore" },
    ],
    source: { name: "Meesho Annual Report 2025–26", url: "https://static-assets.meesho.com/investor-relations/1787564273057/AnnualReportFY2025-26.pdf" },
  },
];
