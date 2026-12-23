"use client";

import { MarketLogo } from "@/components/MarketLogo";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Quote, Rocket, ShieldCheck, Sparkles, Star } from "lucide-react";
import { faqs as allFaqs, registrationServices, testimonials, waLink, type RegService } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Lead form (opens WhatsApp) ---------- */
export function LeadForm({ title = "Get your free account audit", compact = false, defaultService = "" }: { title?: string; compact?: boolean; defaultService?: string }) {
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const next: typeof errors = {};
    if (!name) next.name = "Enter your name";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Enter a 10-digit mobile number";
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [
      "Hello E Vyapar Sarthi, I'd like a free consultation.",
      "",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Need help with: ${f.get("service") || "Not sure yet"}`,
    ];
    const city = String(f.get("city") || "").trim();
    if (city) lines.push(`City: ${city}`);
    const msg = String(f.get("message") || "").trim();
    if (msg) lines.push(`Details: ${msg}`);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,29,58,0.35)] sm:p-8">
      <h3 className="text-xl font-extrabold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-muted">We'll reply on WhatsApp with clear next steps. No spam.</p>
      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="lf-name" className="mb-1.5 block text-sm font-semibold text-navy">Your name</label>
          <input id="lf-name" name="name" autoComplete="name" placeholder="Rahul Sharma" className={`${input} ${errors.name ? "border-red-500" : ""}`} onChange={() => setErrors((x) => ({ ...x, name: undefined }))} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="lf-phone" className="mb-1.5 block text-sm font-semibold text-navy">Mobile number</label>
          <input id="lf-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="98765 43210" className={`${input} ${errors.phone ? "border-red-500" : ""}`} onChange={() => setErrors((x) => ({ ...x, phone: undefined }))} />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="lf-service" className="mb-1.5 block text-sm font-semibold text-navy">What do you need help with?</label>
          <select id="lf-service" name="service" defaultValue={defaultService} className={input}>
            <option value="">Not sure yet</option>
            <optgroup label="Account management">
              <option>Amazon account management</option>
              <option>Flipkart account management</option>
              <option>Myntra account management</option>
              <option>Meesho account management</option>
              <option>All 4 marketplaces</option>
            </optgroup>
            <optgroup label="Registrations and tax">
              {registrationServices.map((s) => <option key={s.name}>{s.name}</option>)}
            </optgroup>
          </select>
        </div>
        {!compact && (
          <>
            <div>
              <label htmlFor="lf-city" className="mb-1.5 block text-sm font-semibold text-navy">City (optional)</label>
              <input id="lf-city" name="city" autoComplete="address-level2" placeholder="Jaipur" className={input} />
            </div>
            <div>
              <label htmlFor="lf-msg" className="mb-1.5 block text-sm font-semibold text-navy">Anything else? (optional)</label>
              <textarea id="lf-msg" name="message" rows={3} placeholder="I sell women's kurtis, about 40 designs" className={input} />
            </div>
          </>
        )}
        <button type="submit" className="btn btn-accent mt-1 w-full py-3.5 text-base">Get free audit</button>
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa w-full"><WhatsAppIcon /> Chat on WhatsApp</a>
      </div>
    </form>
  );
}

/* ---------- FAQ accordion ---------- */
export function Faq({ items = allFaqs, columns = 2 }: { items?: { q: string; a: string }[]; columns?: 1 | 2 }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`grid gap-4 ${columns === 2 ? "lg:grid-cols-2" : ""} items-start`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`card overflow-hidden ${isOpen ? "border-brand/40 shadow-md" : ""}`}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy"
            >
              {f.q}
              <Plus className={`h-5 w-5 shrink-0 text-brand transition-transform ${isOpen ? "rotate-45" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Promo slider (home page) ---------- */
const slides = [
  {
    icon: Rocket,
    kicker: "New seller offer",
    title: "Launch your seller account in 72 hours",
    text: "Registration, GST check and first listings on Amazon, Flipkart, Myntra or Meesho.",
    cta: "Start my account",
    msg: "Hi, I want to launch my seller account.",
    bg: "from-accent-soft to-white",
  },
  {
    icon: ShieldCheck,
    kicker: "Account health",
    title: "Account suspended or on hold?",
    text: "We study the reason, prepare your plan of action and help you file the appeal.",
    cta: "Get help now",
    msg: "Hi, my seller account is suspended / on hold. I need help.",
    bg: "from-brand-soft to-white",
  },
  {
    icon: Sparkles,
    kicker: "Business desk",
    title: "GST registration in 2 days for ₹1,000",
    text: "Plus ITR, MSME, FSSAI, trademark, company registration and more, 100% online.",
    cta: "See all prices",
    href: "/business-registration-services",
    bg: "from-green-50 to-white",
  },
];

export function PromoSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  const Icon = s.icon;
  return (
    <div className="relative">
      <div className={`relative overflow-hidden rounded-3xl border border-line bg-gradient-to-r ${s.bg} p-6 transition-colors sm:p-10`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="flex min-h-[180px] flex-col items-start gap-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-start gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-accent"><Icon className="h-7 w-7" /></span>
              <div>
                <p className="text-xs font-extrabold tracking-wider text-brand uppercase">{s.kicker}</p>
                <h3 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-xl text-muted">{s.text}</p>
              </div>
            </div>
            {s.href ? (
              <Link href={s.href} className="btn btn-brand shrink-0">{s.cta}</Link>
            ) : (
              <a href={waLink(s.msg)} target="_blank" rel="noopener" className="btn btn-brand shrink-0">{s.cta}</a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button aria-label="Previous offer" onClick={() => setI((i - 1 + slides.length) % slides.length)} className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white hover:bg-paper"><ChevronLeft className="h-4 w-4" /></button>
        {slides.map((_, k) => (
          <button key={k} aria-label={`Show offer ${k + 1}`} onClick={() => setI(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-brand" : "w-2.5 bg-line"}`} />
        ))}
        <button aria-label="Next offer" onClick={() => setI((i + 1) % slides.length)} className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white hover:bg-paper"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

/* ---------- Testimonials slider ---------- */
export function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const visible = [0, 1, 2].map((k) => testimonials[(i + k) % n]);
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {visible.map((t, k) => (
          <motion.figure
            key={`${i}-${k}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: k * 0.06 }}
            className={`card flex flex-col p-7 ${k > 0 ? "hidden md:flex" : ""}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-accent">{[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}</div>
              <Quote className="h-7 w-7 text-brand/20" />
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
              <MarketLogo name={t.platform} size="sm" />
              <span>
                <span className="block font-bold text-navy">{t.name}</span>
                <span className="block text-sm text-muted">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <button aria-label="Previous review" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:bg-paper"><ChevronLeft className="h-5 w-5" /></button>
        <button aria-label="Next review" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white hover:bg-navy-2"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}

/* ---------- Registration services grid with filters ---------- */
const cats = ["All services", "GST and tax", "Registration", "Licences and IP", "Loan reports"] as const;

/* one colour per category, used on the filter pills and cards */
const catStyle = {
  "All services": { on: "bg-navy text-white", dot: "bg-accent", bar: "", chip: "", price: "", btn: "" },
  "GST and tax": { on: "bg-blue-100 text-blue-900", dot: "bg-blue-400", bar: "from-blue-300 to-sky-200", chip: "bg-blue-50 text-blue-700", price: "text-blue-900", btn: "bg-blue-50 text-blue-800 hover:bg-blue-100" },
  "Registration": { on: "bg-emerald-100 text-emerald-900", dot: "bg-emerald-400", bar: "from-emerald-300 to-teal-200", chip: "bg-emerald-50 text-emerald-700", price: "text-emerald-900", btn: "bg-emerald-50 text-emerald-800 hover:bg-emerald-100" },
  "Licences and IP": { on: "bg-violet-100 text-violet-900", dot: "bg-violet-400", bar: "from-violet-300 to-fuchsia-200", chip: "bg-violet-50 text-violet-700", price: "text-violet-900", btn: "bg-violet-50 text-violet-800 hover:bg-violet-100" },
  "Loan reports": { on: "bg-orange-100 text-orange-900", dot: "bg-orange-400", bar: "from-orange-300 to-amber-200", chip: "bg-orange-50 text-orange-700", price: "text-orange-900", btn: "bg-orange-50 text-orange-800 hover:bg-orange-100" },
} as const;

export function RegistrationGrid({ items = registrationServices }: { items?: RegService[] }) {
  const [cat, setCat] = useState<(typeof cats)[number]>("All services");
  const list = cat === "All services" ? items : items.filter((s) => s.category === cat);
  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter services">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${cat === c ? catStyle[c].on : "border border-line bg-white text-ink hover:border-brand hover:text-brand"}`}
          >
            <span className={`h-2 w-2 rounded-full ${cat === c ? catStyle[c].dot : catStyle[c].dot}`} />
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.article
              layout
              key={s.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="card card-hover relative flex flex-col overflow-hidden p-6"
            >
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${catStyle[s.category].bar}`} />
              {s.popular && <span className="absolute right-5 top-5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent-dark">Popular</span>}
              <span className={`self-start rounded-full px-2.5 py-1 text-xs font-bold tracking-wider uppercase ${catStyle[s.category].chip}`}>{s.category}</span>
              <h3 className="mt-2 pr-16 text-lg font-extrabold text-navy">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                <div>
                  <span className="block text-xs text-muted">Our fee</span>
                  <span className={`text-2xl font-extrabold ${catStyle[s.category].price}`}>{s.price}</span>
                </div>
                {s.time && <span className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-muted">{s.time}</span>}
              </div>
              <a href={waLink(`Hi, I want ${s.name} (${s.price}). Please share the document list.`)} target="_blank" rel="noopener" className={`btn mt-4 w-full text-sm ${catStyle[s.category].btn}`}>Enquire now</a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
