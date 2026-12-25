// Builds the "road" brochure from the website's own details: node brochure/make.mjs
// Then print brochure.html to PDF. Prices and contact details come from src/lib/site.ts.
import { writeFileSync } from "node:fs";
import { site, waLink, coreServices, pricing, registrationServices } from "../src/lib/site.ts";

const WEB = "https://evyaparsarthi.vercel.app"; // change when you have your own domain
const web = WEB.replace("https://", "");
const inr = (n) => "₹" + n.toLocaleString("en-IN");
let T;
const wa = (t) => waLink(`${T.hello} ${t}`);
const a = (href, inner, attr = "") => `<a href="${href.replace(/&/g, "&amp;")}" ${attr}>${inner}</a>`;
const abs = (l, t, w, inner, extra = "") => `<div class="abs" style="left:${l}px;top:${t}px;width:${w}px;${extra}">${inner}</div>`;
const li = (x) => `<ul>${x.map((i) => `<li>${i.replace(/(\d+) (month|SKUs)/g, "$1&nbsp;$2")}</li>`).join("")}</ul>`;
const line = (d) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  phone: line('<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6A19.790 19.790 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.127.960.361 1.903.700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.907.339 1.850.573 2.810.700A2 2 0 0 1 22 16.920z"/>'),
  wa: '<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.3-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.7 2.300.8 3.200.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z"/></svg>',
  ig: line('<rect x="2.500" y="2.500" width="19" height="19" rx="5.500"/><circle cx="12" cy="12" r="4.200"/><path d="M17.300 6.700h.01"/>'),
  fb: '<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M14 22v-8.500h2.900l.5-3.500H14V7.800c0-1 .4-1.800 1.900-1.800h1.700V2.900C17.200 2.800 16.200 2.700 15 2.700c-2.700 0-4.500 1.600-4.500 4.600V10H7.500v3.500h3V22z"/></svg>',
  mail: line('<rect x="2" y="4" width="20" height="16" rx="2.500"/><path d="m3 7 9 6 9-6"/>'),
  web: line('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3 4 6.500 4 10s-1 7-4 10c-3-3-4-6.500-4-10s1-7 4-10z"/>'),
};
const brand = a(WEB, `<img src="../public/brand/logo-mark.svg" alt=""><span><b>E Vyapar <i>Sarthi</i></b><small>${site.tagline}</small></span>`, 'class="brand"');
// Myntra uses a sharp PNG copy: its SVG file turns blurry when printed to PDF
const art = (n, x) => (n === "myntra" ? `./assets/${n}.png` : `../public/logos/${n}.${x}`);
const logos = `<div class="mks">${[["amazon", "svg"], ["flipkart", "svg"], ["myntra", "svg"], ["meesho", "png"]].map(([m, x]) => a(`${WEB}/marketplaces/${m}`, `<img class="${m}" src="${art(m, x)}" alt="${m}">`, 'class="mk"')).join("")}</div>`;
const dot = (x, y, n) => `<div class="abs dot" style="left:${x - 27}px;top:${y - 27}px">${n}</div>`;
const call = a(site.phoneHref, `${I.phone}${site.phoneDisplay}`, 'class="btn call"');
const chat = (t, label = T.whats) => a(wa(t), `${I.wa}${label}`, 'class="btn wa"');
const foot = (n) => `<div class="foot"><span>${a(site.phoneHref, site.phoneDisplay)} &nbsp;·&nbsp; ${a(`mailto:${site.email}`, site.email)} &nbsp;·&nbsp; ${a(WEB, web)}</span><span>${n}</span></div>`;

/* wording in both languages */
const EN = {
  lang: "en", file: "brochure", hello: "Hello, I saw your brochure.", whats: "WhatsApp us", hours: site.hours, more: "See more", choose: "Choose",
  mon: (n) => `${n} ${n === 1 ? "month" : "months"}`,
  h1: "You make the product.<br>We drive the sales.", h1b: "सामान आपका, मेहनत हमारी।",
  intro: "One team to manage your Amazon, Flipkart, Myntra and Meesho seller accounts, step by step.",
  steps: [["Free audit", "We find what is holding back your sales."], ["Better listings", "Titles, photos and keywords that sell."], ["Smart ads", "Budgets planned around your profit."], ["Steady growth", "Clear reports and a next step every week."]],
  manage: "We manage your store on", audit: "Get a free seller audit", auditMsg: "I want a free seller audit.",
  p2: ["What we do for you", "We work only on four marketplaces, so our team knows each one in depth.", ""],
  services: coreServices.map((s) => [s.title, s.text]),
  start: ["Not sure where to start?", "Send us your store link. We will tell you what to fix first.", "Send store link", "Here is my store link. Please tell me what to fix first:"],
  p3: ["Start free. Grow when ready.", "Prices are for each marketplace separately.", "पहले मुफ़्त शुरू करें, फिर आगे बढ़ें।"],
  free: "Free plan", freeFor: "On all four marketplaces", freeItems: pricing.free.items,
  three: "Amazon, Flipkart and Myntra", threeNote: "Price for each one, the same on all three", meesho: "Meesho", meeshoNote: "Special discounted price",
  growth: "Growth package", store: "Brand store", once: "One time", off: (p) => `${p}% off`,
  growMsg: (m, n) => `I want the Growth package for ${n} on ${m}.`, storeMsg: (m) => `I want a brand store and A+ content on ${m}.`, my: "(Amazon / Flipkart / Myntra):",
  growInc: "Growth package includes", growItems: pricing.package.items, storeInc: "Brand store includes", storeItems: ["Brand store design and set-up", "A+ content for up to 200 SKUs", "Your photos and video, some enhanced by us", "One round of changes"],
  fine: "Brand store is for sellers with a registered brand. Flipkart calls A+ content \"Rich Product Description\". Marketplace fees and ad spend are paid by the seller.",
  custom: ["Need a custom plan?", "Many products or more than one marketplace? Ask us.", "Ask for a price", "I need a custom plan."],
  p4: ["GST and registrations", "Tap any service to ask about it. We confirm government fees before we start.", "कागज़ी काम हम पर छोड़िए।"],
  cats: { "GST and tax": "GST and tax", Registration: "Registration", "Licences and IP": "Licences and IP", "Loan reports": "Loan reports" },
  reg: (n) => n, price: (p) => p, regMsg: (n) => `I need help with: ${n}.`,
  people: [["Shane Waris", "Co-founder, Client Relations and Compliance"], ["Mohit Raj", "Co-founder, Listings and Creative"]],
  talk: "Talk to us", talkb: "हिंदी या English, जैसे आपको आसान लगे", moreMsg: "I want to know more about your services.",
  btns: [["Call", site.phoneDisplay], ["WhatsApp", "Start a chat"], ["WhatsApp channel", "Free seller updates"], ["Instagram", "@evyaparsarthi"], ["Facebook", "Follow our page"], ["Email", site.email]],
  legal: `Amazon, Flipkart, Myntra and Meesho are trademarks of their owners. ${site.name} is independent and not affiliated with or endorsed by them. Office:`,
};
const REG = { "GST registration": "GST रजिस्ट्रेशन", "GST return filing": "GST रिटर्न फाइलिंग", "Income tax return (ITR)": "इनकम टैक्स रिटर्न (ITR)", "Balance sheet preparation": "बैलेंस शीट बनवाना", "MSME / Udyam registration": "MSME / उद्यम रजिस्ट्रेशन", "Partnership firm registration": "पार्टनरशिप फर्म रजिस्ट्रेशन", "Private limited company": "प्राइवेट लिमिटेड कंपनी", "LLP registration": "LLP रजिस्ट्रेशन", "Startup India registration": "स्टार्टअप इंडिया रजिस्ट्रेशन", "Food licence (FSSAI)": "फूड लाइसेंस (FSSAI)", "Trademark registration": "ट्रेडमार्क रजिस्ट्रेशन", "Import export code (IEC)": "इम्पोर्ट एक्सपोर्ट कोड (IEC)", "ISO certification": "ISO सर्टिफिकेट", "Digital signature (DSC)": "डिजिटल सिग्नेचर (DSC)", "Project report": "प्रोजेक्ट रिपोर्ट", "CMA data report": "CMA डेटा रिपोर्ट" };
const HI = {
  lang: "hi", file: "brochure-hindi", hello: "नमस्ते, मैंने आपका ब्रोशर देखा।", whats: "WhatsApp करें", hours: "सोम–शनि, सुबह 10 से शाम 5 बजे तक", more: "और देखें", choose: "चुनें",
  mon: (n) => `${n} ${n === 1 ? "महीना" : "महीने"}`,
  h1: "सामान आपका,<br>मेहनत हमारी।", h1b: "",
  intro: "आपके Amazon, Flipkart, Myntra और Meesho सेलर अकाउंट संभालने के लिए एक ही टीम, हर कदम पर आपके साथ।",
  steps: [["मुफ़्त ऑडिट", "हम देखते हैं कि बिक्री कहाँ रुक रही है।"], ["बेहतर लिस्टिंग", "सही टाइटल, फोटो और कीवर्ड।"], ["समझदारी से विज्ञापन", "बजट आपके मुनाफ़े के हिसाब से।"], ["लगातार बढ़त", "साफ़ रिपोर्ट और हर हफ़्ते अगला कदम।"]],
  manage: "हम यहाँ आपका स्टोर संभालते हैं", audit: "मुफ़्त सेलर ऑडिट पाएँ", auditMsg: "मुझे मुफ़्त सेलर ऑडिट चाहिए।",
  p2: ["हम आपके लिए क्या करते हैं", "हम सिर्फ़ चार मार्केटप्लेस पर काम करते हैं, इसलिए हर एक को गहराई से जानते हैं।", ""],
  services: [["अकाउंट मैनेजमेंट", "ऑर्डर, स्टॉक, रिटर्न और अकाउंट हेल्थ की रोज़ देखभाल, हर मार्केटप्लेस पर।"], ["कैटलॉग और लिस्टिंग", "सही कीवर्ड वाले टाइटल, पॉइंट और विवरण, एक साथ अपलोड और बिना गलती के।"], ["विज्ञापन और PPC", "आपके मार्जिन के हिसाब से विज्ञापन, ताकि खर्च काबू में रहे।"], ["प्रोडक्ट फोटो और क्रिएटिव", "मार्केटप्लेस के लिए तैयार फोटो और इन्फोग्राफिक, जो ग्राहक को खरीदने में मदद करें।"], ["ब्रांड स्टोर सेटअप", "ब्रांडेड स्टोर और A+ कंटेंट, जिससे आपके प्रोडक्ट भरोसेमंद और प्रीमियम दिखें।"], ["रिपोर्ट और विश्लेषण", "बिक्री, विज्ञापन और पेमेंट की साफ़ रिपोर्ट, हर हफ़्ते और हर महीने।"]],
  start: ["समझ नहीं आ रहा कहाँ से शुरू करें?", "अपने स्टोर का लिंक भेजें। हम बताएँगे कि पहले क्या ठीक करना है।", "लिंक भेजें", "यह मेरे स्टोर का लिंक है। कृपया बताएँ कि पहले क्या ठीक करना है:"],
  p3: ["मुफ़्त शुरू करें, फिर आगे बढ़ें", "हर मार्केटप्लेस की कीमत अलग से है।", ""],
  free: "मुफ़्त प्लान", freeFor: "चारों मार्केटप्लेस पर", freeItems: ["मुफ़्त अकाउंट ऑडिट और कॉल, फिर अकाउंट सेटअप", "30 SKU तक लिस्टिंग और कैटलॉग", "1 महीने तक बेसिक सपोर्ट", "1 महीने तक बेसिक अकाउंट मैनेजर"],
  three: "Amazon, Flipkart और Myntra", threeNote: "हर एक की कीमत, तीनों पर एक जैसी", meesho: "Meesho", meeshoNote: "ख़ास छूट वाली कीमत",
  growth: "ग्रोथ पैकेज", store: "ब्रांड स्टोर", once: "एक बार", off: (p) => `${p}% की छूट`,
  growMsg: (m, n) => `मुझे ${m} के लिए ${n} का ग्रोथ पैकेज चाहिए।`, storeMsg: (m) => `मुझे ${m} के लिए ब्रांड स्टोर और A+ कंटेंट चाहिए।`, my: "(Amazon / Flipkart / Myntra)",
  growInc: "ग्रोथ पैकेज में क्या मिलेगा", growItems: ["आपके अकाउंट के लिए अकाउंट मैनेजर", "विज्ञापन में सुधार और जाँच", "अगले कदम के साथ मासिक रिपोर्ट", "लिस्टिंग और अकाउंट सपोर्ट"], storeInc: "ब्रांड स्टोर में क्या मिलेगा", storeItems: ["ब्रांड स्टोर का डिज़ाइन और सेटअप", "200 SKU तक A+ कंटेंट", "फोटो और वीडियो आपके, कुछ हम बेहतर करेंगे", "एक बार बदलाव की सुविधा"],
  fine: "ब्रांड स्टोर रजिस्टर्ड ब्रांड वाले सेलर के लिए है। Flipkart पर A+ कंटेंट को \"Rich Product Description\" कहते हैं। मार्केटप्लेस की फीस और विज्ञापन का खर्च सेलर देता है।",
  custom: ["अपने हिसाब का प्लान चाहिए?", "ज़्यादा प्रोडक्ट या एक से ज़्यादा मार्केटप्लेस? हमसे पूछें।", "कीमत पूछें", "मुझे अपने हिसाब का प्लान चाहिए।"],
  p4: ["GST और रजिस्ट्रेशन", "किसी भी सर्विस पर टैप करके पूछें। सरकारी फीस हम काम शुरू करने से पहले बताते हैं।", ""],
  cats: { "GST and tax": "GST और टैक्स", Registration: "रजिस्ट्रेशन", "Licences and IP": "लाइसेंस और ट्रेडमार्क", "Loan reports": "लोन रिपोर्ट" },
  reg: (n) => { if (!REG[n]) throw new Error(`No Hindi name for ${n}`); return REG[n]; }, price: (p) => p.replace("/ year", "/ साल").replace("govt. fees", "सरकारी फीस"), regMsg: (n) => `मुझे इसमें मदद चाहिए: ${n}`,
  people: [["शेन वारिस", "सह-संस्थापक, क्लाइंट रिलेशन और कंप्लायंस"], ["मोहित राज", "सह-संस्थापक, लिस्टिंग और क्रिएटिव"]],
  talk: "हमसे बात करें", talkb: "", moreMsg: "मुझे आपकी सेवाओं के बारे में जानना है।",
  btns: [["कॉल करें", site.phoneDisplay], ["WhatsApp", "चैट शुरू करें"], ["WhatsApp चैनल", "मुफ़्त सेलर अपडेट"], ["Instagram", "@evyaparsarthi"], ["Facebook", "हमारा पेज देखें"], ["ईमेल", site.email]],
  legal: `Amazon, Flipkart, Myntra और Meesho अपने-अपने मालिकों के ट्रेडमार्क हैं। ${site.name} स्वतंत्र है और इनसे जुड़ा या इनके द्वारा समर्थित नहीं है। Office:`,
};

function build(lang) {
T = lang;
const hiLine = (t, y, x = 52, size = 23) => t ? `<p class="abs hi" style="left:${x}px;top:${y}px;font-size:${size}px;white-space:nowrap">${t}</p>` : "";

/* page 1: cover */
const R = "M-40 440H600C790 440 790 632 600 632H200C10 632 10 824 200 824H520";
const step = (x, y, n, href, t, d) => `${a(href, n, `class="abs dot" style="left:${x - 27}px;top:${y - 27}px"`)}${a(href, `<h3>${t}</h3><p>${d}</p>`, `class="abs step" style="left:${x - 25}px;top:${y + 44}px"`)}`;
const cover = `${abs(52, 44, 420, brand)}
<h1 class="abs" style="left:52px;top:146px">${T.h1}</h1>${hiLine(T.h1b, 288)}
${abs(52, T.h1b ? 332 : 312, 610, T.intro, "font-size:18px;line-height:1.45;color:#4d4a6b")}
<svg class="abs road" width="794" height="1123"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="400" x2="0" y2="850"><stop stop-color="#7A45F5"/><stop offset=".5" stop-color="#2B84F6"/><stop offset="1" stop-color="#0DB3A6"/></linearGradient></defs>
<path d="${R}" transform="translate(0 8)" stroke="#E4DDDF" stroke-width="46" fill="none"/><path d="${R}" fill="none" stroke="url(#g)" stroke-width="46"/>
${[["#C25500", "translate(-3 7)"], ["#FF9A24", ""]].map(([c, t]) => `<g transform="${t}" fill="${c}" stroke="${c}"><path d="M500 824H655" stroke-width="46" stroke-linecap="round"/><path d="M650 776L738 824L650 872z" stroke-width="12" stroke-linejoin="round"/></g>`).join("")}</svg>
${step(80, 440, 1, wa(T.auditMsg), ...T.steps[0])}${step(400, 440, 2, `${WEB}/services#listing`, ...T.steps[1])}${step(250, 632, 3, `${WEB}/services#ads`, ...T.steps[2])}${step(510, 824, 4, `${WEB}/services`, ...T.steps[3])}
${abs(52, 878, 400, `<p style="font-size:14px;color:#4d4a6b;margin-bottom:9px">${T.manage}</p>${logos}`)}
<div class="abs bar" style="top:986px"><div><h3>${T.audit}</h3><p>${T.hours}</p></div><div class="btns">${call}${chat(T.auditMsg)}</div></div>`;

/* page 2: services along the road */
const links = ["/services", "/services#listing", "/services#ads", "/services#creative", "/services#creative", "/services"];
const vroad = (id, y1, y2, stops) => `<svg class="abs road" width="794" height="1123"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs><path d="M85 ${y1}V${y2}" stroke="#E4DDDF" stroke-width="46" transform="translate(5 0)"/><path d="M85 ${y1}V${y2}" stroke="url(#${id})" stroke-width="46"/></svg>`;
const services = `<h2 class="abs" style="left:52px;top:52px">${T.p2[0]}</h2><p class="abs sub" style="top:112px">${T.p2[1]}</p>
${vroad("v2", 205, 1140, ["#FF9A24", "#F2557A", "#7A45F5", "#2B84F6"])}
${T.services.map(([t, d], i) => { const y = 205 + i * 121; return dot(85, y, i + 1) + a(WEB + links[i], `<h3>${t}</h3><p>${d}</p><u>${T.more}</u>`, `class="abs svc" style="left:146px;top:${y - 32}px"`); }).join("")}
<div class="abs bar" style="left:146px;top:918px"><div><h3>${T.start[0]}</h3><p>${T.start[1]}</p></div><div class="btns">${chat(T.start[3], T.start[2])}</div></div>${foot(2)}`;

/* page 3: prices, one block for Amazon, Flipkart and Myntra and one for Meesho */
const o = pricing.package.options, m = pricing.meesho;
const img = (n, x = "svg") => `<span class="lg"><img class="${n}" src="${art(n, x)}" alt="${n}"></span>`;
const card = (top, label, p, was, msg, tone) => a(wa(msg), `<small>${top}</small><em>${label}</em>${was ? `<s>${inr(was)}</s>` : ""}<b>${inr(p)}</b>${was ? `<i>${T.off(Math.round((1 - p / was) * 100))}</i>` : ""}<u>${T.choose}</u>`, `class="plan ${tone}"`);
const row = (tone, opts, store, was, wasStore, name) => `<div class="plans">${opts.map((x, i) => card(T.growth, T.mon(x.months), x.total, was && was[i].total, T.growMsg(name, T.mon(x.months)), tone)).join("")}${card(T.store, T.once, store, wasStore, T.storeMsg(name), `${tone} st`)}</div>`;
const prices = `<h2 class="abs" style="left:52px;top:44px">${T.p3[0]}</h2>${T.p3[2] ? hiLine(T.p3[2], 98) : `<p class="abs sub" style="top:100px">${T.p3[1]}</p>`}
${vroad("v3", 183, 1140, ["#2B84F6", "#0DB3A6", "#7A45F5", "#A3278F"])}
${dot(85, 183, 1)}${abs(146, 160, 596, `<div class="hd"><h3 class="big">${T.free} <span style="color:#067D74">₹0</span></h3><span>${T.freeFor}</span></div><div class="two">${li(T.freeItems)}</div>`)}
${dot(85, 334, 2)}${abs(146, 311, 596, `<div class="hd"><h3 class="big">${T.three}</h3></div><div class="lgs">${img("amazon")}${img("flipkart")}${img("myntra")}<span class="nt">${T.threeNote}</span></div>${row("", o, pricing.brandStore.price, null, 0, T.my)}`)}
${dot(85, 568, 3)}${abs(146, 540, 596, `<div class="msh"><div class="hd"><h3 class="big">${T.meesho}</h3>${img("meesho", "png")}<span class="nt">${T.meeshoNote}</span></div>${row("me", m.options, m.brandStorePrice, o, pricing.brandStore.price, "Meesho")}</div>`)}
${abs(146, 792, 596, `<div class="inc"><div><h3>${T.growInc}</h3>${li(T.growItems)}</div><div><h3>${T.storeInc}</h3>${li(T.storeItems)}</div></div><p class="tiny">${T.p3[1]} ${T.fine}</p>`)}
<div class="abs bar" style="left:146px;top:984px;padding:13px 20px"><div><h3>${T.custom[0]}</h3><p>${T.custom[1]}</p></div><div class="btns">${chat(T.custom[3], T.custom[2])}</div></div>${foot(3)}`;

/* page 4: registrations, founders, contact */
const cats = [["GST and tax", "#1B63D8"], ["Registration", "#067D74"], ["Licences and IP", "#C2410C"], ["Loan reports", "#5A2BE8"]];
const cat = ([c, col]) => `<div class="cat"><h3 style="background:${col}">${T.cats[c]}</h3>${registrationServices.filter((r) => r.category === c).map((r) => a(wa(T.regMsg(T.reg(r.name))), `<span>${T.reg(r.name)}</span><b>${T.price(r.price)}</b>`)).join("")}</div>`;
const founders = [["shane-waris.jpg", ...T.people[0], "50% 15%"], ["mohit-raj-laptop.jpg", ...T.people[1], "50% 70%"]];
const btn = (href, ic, bg, t, d) => a(href, `<span class="bi" style="background:${bg}">${ic}</span><span><b>${t}</b><small>${d}</small></span>`, 'class="lk"');
const contact = `<h2 class="abs" style="left:52px;top:52px">${T.p4[0]}</h2>${hiLine(T.p4[2], 74, 552, 17.5)}<p class="abs sub" style="top:112px">${T.p4[1]}</p>
<div class="abs cats" style="left:52px;top:156px;width:690px"><div>${cat(cats[0])}${cat(cats[2])}</div><div>${cat(cats[1])}${cat(cats[3])}</div></div>
<div class="abs fs" style="left:52px;top:596px;width:690px">${founders.map(([f, n, r, pos]) => a(`${WEB}/about-us`, `<img src="../public/team/${f}" alt="" style="object-position:${pos}"><span><b>${n}</b><small>${r}</small></span>`)).join("")}</div>
<svg class="abs road" width="794" height="1123"><defs><linearGradient id="h" x1="0" x2="1"><stop stop-color="#7A45F5"/><stop offset=".55" stop-color="#2B84F6"/><stop offset="1" stop-color="#0DB3A6"/></linearGradient></defs><path d="M-10 758H330V796H-10z" fill="#E4DDDF"/><path d="M-10 751H330V789H-10z" fill="url(#h)"/><g fill="#C25500" stroke="#C25500" transform="translate(-3 6)"><path d="M330 770H385" stroke-width="38" stroke-linecap="round"/><path d="M382 732L450 770L382 808z" stroke-width="10" stroke-linejoin="round"/></g><g fill="#FF9A24" stroke="#FF9A24"><path d="M330 770H385" stroke-width="38" stroke-linecap="round"/><path d="M382 732L450 770L382 808z" stroke-width="10" stroke-linejoin="round"/></g></svg>
<h2 class="abs" style="left:484px;top:${T.talkb ? 732 : 744}px;white-space:nowrap">${T.talk}</h2>${T.talkb ? `<p class="abs hi sm" style="left:486px;top:786px">${T.talkb}</p>` : ""}
<div class="abs links" style="left:52px;top:836px;width:690px">${[
  btn(site.phoneHref, I.phone, "#5A2BE8", ...T.btns[0]),
  btn(wa(T.moreMsg), I.wa, "#128C4B", ...T.btns[1]),
  btn(site.social.whatsappChannel, I.wa, "#067D74", ...T.btns[2]),
  btn(site.social.instagram, I.ig, "#C92A6B", ...T.btns[3]),
  btn(site.social.facebook, I.fb, "#1B63D8", ...T.btns[4]),
  btn(`mailto:${site.email}`, I.mail, "#C2410C", ...T.btns[5]),
].join("")}</div>
${abs(52, 1006, 690, `${a(WEB, `<b>${web}</b>`)} &nbsp;·&nbsp; ${T.hours}`, "font-size:15px;text-align:center")}
${abs(52, 1040, 690, `${T.legal} ${a(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`, site.address)}`, "font-size:11px;line-height:1.5;color:#5b5870;text-align:center")}`;

const css = `@page{size:794px 1123px;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:"Avenir Next","Kohinoor Devanagari",sans-serif;color:#1E1548;width:794px}a{color:inherit;text-decoration:none}
.pg{width:794px;height:1123px;position:relative;overflow:hidden;background:#FFFBF3;break-after:page}.pg:last-child{break-after:auto}.abs{position:absolute}.road{left:0;top:0;pointer-events:none}
h1{font-size:62px;letter-spacing:-.025em;line-height:1.08}h2{font-size:46px;letter-spacing:-.025em;line-height:1.1}h3{font-size:21px;letter-spacing:-.015em;line-height:1.2}.sub{left:52px;font-size:16.500px;color:#4d4a6b}
.brand{display:flex;align-items:center;gap:12px}.brand img{width:68px}.brand b{font-size:27px;letter-spacing:-.02em;display:block;line-height:1.1}.brand i{font-style:normal;color:#5A2BE8}.brand small{font-size:13.500px;color:#5b6678}
.dot{width:54px;height:54px;border-radius:50%;background:#fff;border:3px solid #1E1548;display:grid;place-items:center;font-size:23px;font-weight:700}
.step{width:252px}.step p,.svc p{font-size:15px;line-height:1.4;color:#4d4a6b;margin-top:3px}.svc{width:596px;display:block}.svc u,.plan u{font-size:14px;font-weight:600;color:#5A2BE8;text-underline-offset:3px}
.mks{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.mk{height:58px;background:#fff;border:1px solid #EAE3D6;border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden}.mk img{max-width:74%;max-height:62%}.mk img.flipkart{width:92%;height:100%;max-width:none;max-height:none;object-fit:cover}
.bar{left:52px;right:52px;background:#1E1548;color:#fff;border-radius:18px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;gap:16px}.bar p{font-size:14.500px;line-height:1.4;color:#D5D0F0;margin-top:3px}.btns{display:flex;gap:10px;flex:none}
.btn{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 17px;border-radius:12px;font-size:16px;font-weight:700;white-space:nowrap}.ic{width:20px;height:20px;flex:none}.call{background:#FFC53D;color:#1E1548}.wa{background:#25D366;color:#0B2B18}
ul{list-style:none}li{font-size:15px;line-height:1.35;padding:4px 0 4px 22px;position:relative;break-inside:avoid}li:before{content:"";position:absolute;left:3px;top:9px;width:9px;height:5px;border-left:2.500px solid;border-bottom:2.500px solid;transform:rotate(-45deg)}
.big{font-size:29px}.two{margin-top:10px}.two ul{columns:2;column-gap:20px}.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}.plan{background:#fff;border:1.500px solid #DAD3EE;border-radius:14px;padding:12px 15px;display:block}.plan b{font-size:27px;display:block;letter-spacing:-.02em;line-height:1.25}.plan small{font-size:14px;color:#4d4a6b}.plan i{font-style:normal;font-size:14px;color:#8A1C7C;font-weight:600;display:block;margin-bottom:3px}.tiny{font-size:13px;color:#5b5870;margin-top:10px}
.cats{display:grid;grid-template-columns:1fr 1fr;gap:18px}.cats>div{display:grid;gap:16px;align-content:start}.cat{background:#fff;border:1px solid #EAE3D6;border-radius:14px;overflow:hidden}.cat h3{color:#fff;font-size:17px;padding:8px 15px}.cat a{display:flex;justify-content:space-between;font-size:14.500px;padding:6px 15px;border-top:1px solid #EFEAE0}
.fs{display:grid;grid-template-columns:1fr 1fr;gap:18px}.fs a{display:flex;align-items:center;gap:15px}.fs img{width:96px;height:104px;object-fit:cover;border-radius:14px}.fs b{font-size:19px;display:block}.fs small{font-size:14px;line-height:1.35;color:#4d4a6b;display:block}
.links{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.lk{display:flex;align-items:center;gap:11px;background:#fff;border:1px solid #EAE3D6;border-radius:14px;padding:11px 12px;min-width:0}.lk b{font-size:15.500px;white-space:nowrap;letter-spacing:-.01em;display:block;line-height:1.25}.lk small{font-size:12px;color:#4d4a6b;display:block;white-space:nowrap}.bi{width:42px;height:42px;border-radius:11px;color:#fff;display:grid;place-items:center;flex:none}
.foot{position:absolute;left:146px;right:52px;bottom:34px;display:flex;justify-content:space-between;font-size:13px;color:#4d4a6b}`;
const extra = `.hi{font-size:23px;font-weight:600;color:#5A2BE8}.hi.sm{font-size:15px}
.hd{display:flex;align-items:center;gap:12px}.hd>span:last-child{font-size:14.500px;color:#4d4a6b}.lgs{display:flex;gap:8px;align-items:center;margin-top:8px}.lg{height:38px;width:100px;background:#fff;border:1px solid #EAE3D6;border-radius:9px;display:flex;align-items:center;justify-content:center;overflow:hidden}.lg img{max-width:78%;max-height:68%}.lg img.flipkart{width:92%;height:100%;max-width:none;max-height:none;object-fit:cover}.lg img.meesho{max-height:92%}.nt{font-size:14.500px;color:#4d4a6b;margin-left:4px}
.plans{grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}.plan{padding:10px 12px}.plan small{font-size:13px;display:block}.plan em{font-style:normal;font-weight:700;font-size:15px;display:block}.plan s{font-size:14px;color:#6b6880}.plan b{font-size:25px}.plan i{font-size:13px;margin:0 0 1px}.plan.st{background:#FFF3D0;border-color:#EBCB6B}
.msh{background:#F9E9F5;border:1.500px solid #DDA9D3;border-radius:18px;padding:12px 14px 14px;margin:0 -14px 0 -4px}.msh .big{color:#7A1670}.plan.me b{color:#7A1670}.plan.me s{margin-right:4px}
.two{margin-top:6px}.inc{display:grid;grid-template-columns:1fr 1fr;gap:20px}.inc h3{font-size:17px;margin-bottom:3px}.inc li{font-size:14px;padding:3px 0 3px 22px}.inc li:before{top:8px}.tiny{font-size:12px;line-height:1.4;margin-top:8px}
[lang=hi] h1,[lang=hi] h2,[lang=hi] h3{letter-spacing:0;line-height:1.3}[lang=hi] h1{font-size:64px;line-height:1.25;margin-top:-14px}[lang=hi] h2{font-size:40px;margin-top:-4px}[lang=hi] .big{font-size:26px}[lang=hi] .lk b{letter-spacing:0}[lang=hi] .bar h3{font-size:19px}[lang=hi] .btn{font-size:15px}`;
writeFileSync(new URL(`./${T.file}.html`, import.meta.url), `<!doctype html><html lang="${T.lang}"><meta charset="utf-8"><title>${site.name} – ${T.lang === "hi" ? "सेलर ब्रोशर" : "Seller brochure"}</title><style>${css}${extra}</style><body>${[cover, services, prices, contact].map((p) => `<section class="pg">${p}</section>`).join("")}</body></html>`);
}
build(EN);
build(HI);
