"use client";

import { MarketLogo } from "@/components/MarketLogo";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Quote, Rocket, ShieldCheck, Sparkles, Star, BadgeCheck, Building2, Clock, FileText, TrendingUp } from "lucide-react";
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
              <span className="grid h-14 w-14 shrink-0 place-items-center icon-tile rounded-2xl bg-navy text-accent"><Icon className="h-7 w-7" /></span>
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

/* one colour and icon per category, used on the filter pills and cards */
const catStyle = {
  "All services": { on: "bg-navy text-white", dot: "bg-accent", icon: FileText, ink: "text-navy", tile: "", btn: "", glow: "" },
  "GST and tax": { on: "bg-blue-600 text-white", dot: "bg-blue-500", icon: FileText, ink: "text-blue-700", tile: "from-blue-400 to-blue-700 shadow-[8px_10px_0_#dbeafe]", btn: "bg-blue-700 shadow-[0_4px_0_#1e3a8a]", glow: "shadow-[0_22px_34px_-16px_rgba(29,78,216,0.45)]" },
  "Registration": { on: "bg-emerald-600 text-white", dot: "bg-emerald-500", icon: Building2, ink: "text-emerald-700", tile: "from-emerald-500 to-emerald-800 shadow-[8px_10px_0_#d1fae5]", btn: "bg-emerald-700 shadow-[0_4px_0_#064e3b]", glow: "shadow-[0_22px_34px_-16px_rgba(4,120,87,0.45)]" },
  "Licences and IP": { on: "bg-violet-600 text-white", dot: "bg-violet-500", icon: BadgeCheck, ink: "text-violet-700", tile: "from-violet-400 to-violet-700 shadow-[8px_10px_0_#ede9fe]", btn: "bg-violet-700 shadow-[0_4px_0_#4c1d95]", glow: "shadow-[0_22px_34px_-16px_rgba(109,40,217,0.45)]" },
  "Loan reports": { on: "bg-orange-600 text-white", dot: "bg-orange-500", icon: TrendingUp, ink: "text-orange-700", tile: "from-orange-600 to-orange-800 shadow-[8px_10px_0_#ffedd5]", btn: "bg-orange-700 shadow-[0_4px_0_#7c2d12]", glow: "shadow-[0_22px_34px_-16px_rgba(194,65,12,0.45)]" },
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
          {list.map((s) => {
            const st = catStyle[s.category];
            /* "₹9,500 + govt. fees" shows the amount large and the rest underneath */
            const [, amount, extra] = s.price.match(/^(\S+)\s*(.*)$/) ?? ["", s.price, ""];
            return (
            <motion.article
              layout
              key={s.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className={`relative flex flex-col items-center rounded-3xl bg-white p-6 text-center ${st.glow}`}
            >
              {s.popular && <span className="absolute right-4 top-4 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-dark">Popular</span>}
              <span aria-hidden className={`mt-1 mb-5 grid h-16 w-16 -rotate-8 place-items-center rounded-2xl bg-gradient-to-br text-white ${st.tile}`}><st.icon className="h-8 w-8" /></span>
              <span className={`text-xs font-bold tracking-wider uppercase ${st.ink}`}>{s.category}</span>
              <h3 className="mt-2 text-lg font-extrabold text-navy">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <p className="mt-4"><span className="sr-only">Our fee </span><span className="text-3xl font-extrabold text-navy">{amount}</span>{extra && <span className="ml-1 text-sm font-bold text-muted">{extra}</span>}</p>
              {s.time && <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-muted"><Clock aria-hidden className="h-4 w-4" />{s.time}</p>}
              <a href={waLink(`Hi, I want ${s.name} (${s.price}). Please share the document list.`)} target="_blank" rel="noopener" className={`btn mt-5 w-full text-sm text-white ${st.btn}`}>Enquire now</a>
            </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
