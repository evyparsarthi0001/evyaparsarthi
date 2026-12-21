import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MessageCircle, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { coreServices, expertise, marketplaces, registrationServices, stats, waLink } from "@/lib/site";

export { PricingPlans } from "./Pricing";
import { Reveal } from "./interactive";
import { WhatsAppIcon, icons } from "./ui";

/* ---------- Hero illustration: a seller dashboard mock-up ---------- */
export function HeroDashboard() {
  const bars = [38, 52, 45, 63, 58, 74, 69, 88];
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-accent/30 via-brand/30 to-transparent blur-2xl" />
      <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_30px_80px_-30px_rgba(11,29,58,0.45)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-muted">Seller growth dashboard</p>
            <p className="text-lg font-extrabold text-navy">All marketplaces</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-success"><TrendingUp className="h-3.5 w-3.5" /> Growing</span>
        </div>
        <div className="mt-5 flex h-36 items-end gap-2.5 rounded-2xl bg-paper p-4">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand to-[#5b8def]" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {marketplaces.map((m) => (
            <div key={m.slug} className="flex items-center gap-2.5 rounded-xl border border-line p-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-extrabold text-white" style={{ background: m.color }}>{m.name[0]}</span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy">{m.name}</p>
                <p className="flex items-center gap-1 text-xs text-success"><CheckCircle2 className="h-3 w-3" /> Managed</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -left-6 top-24 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-xl sm:block">
        <p className="flex items-center gap-2 text-sm font-bold text-navy"><Zap className="h-4 w-4 text-accent" /> Listings optimised</p>
      </div>
      <div className="absolute -bottom-5 -right-4 hidden rounded-2xl bg-navy px-4 py-3 text-white shadow-xl sm:block">
        <p className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="h-4 w-4 text-accent" /> Account health: good</p>
      </div>
    </div>
  );
}

/* ---------- Stats ---------- */
export function StatsRow() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08}>
          <div className="card h-full p-6 text-center">
            <p className="text-3xl font-extrabold text-brand sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-muted">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Core services ---------- */
const pastel = [
  { bg: "from-white to-[#e9eefb]", edge: "border-l-[#3b5bdb]", icon: "text-[#3b5bdb]" },
  { bg: "from-white to-[#fff2c9]", edge: "border-l-[#f59f00]", icon: "text-[#d9890a]" },
  { bg: "from-white to-[#e4ecff]", edge: "border-l-[#1f3b73]", icon: "text-[#1f3b73]" },
  { bg: "from-white to-[#dff7e6]", edge: "border-l-[#2f9e44]", icon: "text-[#2f9e44]" },
  { bg: "from-white to-[#fde3e3]", edge: "border-l-[#e03131]", icon: "text-[#e03131]" },
  { bg: "from-white to-[#d9f6ee]", edge: "border-l-[#0ca678]", icon: "text-[#0ca678]" },
];

export function CoreServices() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {coreServices.map((s, i) => {
        const Icon = icons[s.icon];
        const c = pastel[i % pastel.length];
        return (
          <Reveal key={s.title} delay={(i % 3) * 0.08}>
            <article className={`group h-full rounded-2xl border border-l-4 border-line bg-gradient-to-br ${c.bg} ${c.edge} p-6 shadow-[0_10px_30px_-18px_rgba(10,38,71,0.35)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(10,38,71,0.45)]`}>
              <Icon className={`h-7 w-7 ${c.icon}`} />
              <h3 className="mt-4 text-lg font-extrabold text-navy">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ---------- Marketplaces ---------- */
export function MarketplaceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {marketplaces.map((m, i) => (
        <Reveal key={m.slug} delay={i * 0.08}>
          <Link href={`/marketplaces/${m.slug}`} className="card card-hover group flex h-full flex-col p-6">
            <span className="grid h-14 w-14 place-items-center rounded-2xl text-2xl font-extrabold" style={{ background: m.bg, color: m.color }}>{m.name[0]}</span>
            <h3 className="mt-4 text-xl font-extrabold text-navy">{m.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{m.short}</p>
            <span className="mt-4 flex items-center gap-1 text-sm font-bold text-brand">View service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Expertise ---------- */
export function Expertise() {
  return (
    <div className="grid gap-5">
      {expertise.map((e, i) => {
        const Icon = icons[e.icon];
        return (
          <Reveal key={e.title} delay={i * 0.06}>
            <article className="card card-hover grid gap-6 p-7 md:grid-cols-[1fr_1.3fr] md:items-center">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-dark"><Icon className="h-6 w-6" /></span>
                <div>
                  <h3 className="text-xl font-extrabold text-navy">{e.title}</h3>
                  <p className="mt-1.5 text-[15px] text-muted">{e.text}</p>
                  <Link href={e.href} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand">Know more <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {e.tags.map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink"><CheckCircle2 className="h-4 w-4 shrink-0 text-success" />{t}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ---------- Business desk banner (GST etc.) ---------- */
export function BusinessDeskBanner() {
  const top = registrationServices.filter((s) =>
    ["GST registration", "GST return filing", "Income tax return (ITR)", "MSME / Udyam registration", "Food licence (FSSAI)", "Trademark registration", "Private limited company", "Import export code (IEC)"].includes(s.name),
  );
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">NEW · Business desk</span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
            GST, company registration and tax filing <span className="text-gradient">from just ₹500</span>
          </h2>
          <p className="mt-4 text-blue-100">
            The same team that runs your seller accounts can handle your GST, ITR, MSME, FSSAI, trademark, company registration and more. Fixed fees, fully online, and most work done in 1–2 days.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold">
            {["Fixed, upfront fees", "No hidden charges", "16 services, one team", "Pan-India on WhatsApp"].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" />{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/business-registration-services" className="btn btn-accent">View all 16 services</Link>
            <a href={waLink("Hi, I need help with GST / registration.")} target="_blank" rel="noopener" className="btn btn-ghost-light"><WhatsAppIcon /> WhatsApp us</a>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {top.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-sm font-bold leading-snug">{s.name}</p>
                <p className="mt-3 text-xl font-extrabold text-accent">{s.price}</p>
                {s.time && <p className="mt-1 flex items-center gap-1 text-xs text-blue-200"><Clock className="h-3 w-3" />{s.time}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
/* ---------- CTA banner ---------- */
export function CtaBanner({ title = "Let's grow your business together", sub = "Book a free, personalised account audit today." }: { title?: string; sub?: string }) {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy via-navy-2 to-brand p-10 text-center text-white sm:p-14">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
        <h2 className="relative text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="relative mt-3 text-blue-100">{sub}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact-us" className="btn btn-accent">Book free consultation</Link>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ghost-light"><MessageCircle className="h-5 w-5" /> Chat on WhatsApp</a>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Process / difference ---------- */
export const processSteps = [
  { title: "Research and strategy", text: "We study your category, competitors and keywords to build a plan that fits your margins." },
  { title: "Launch and listing", text: "Accounts set up, products listed with strong titles, keywords and images that convert." },
  { title: "Ads and promotion", text: "Ad campaigns tuned every week to cut wasted spend and grow profitable sales." },
  { title: "Review and improve", text: "Regular reports and calls so you always know what's working and what comes next." },
];

export function ProcessTimeline() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.1}>
          <div className="relative h-full">
            {i < processSteps.length - 1 && <div className="absolute left-[calc(50%+28px)] top-7 hidden h-0.5 w-[calc(100%-56px)] bg-gradient-to-r from-brand to-accent lg:block" />}
            <div className="card h-full p-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy text-xl font-extrabold text-accent">{i + 1}</span>
              <h3 className="mt-4 font-extrabold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
