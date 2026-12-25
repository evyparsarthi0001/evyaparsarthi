"use client";

import { useState } from "react";
import { Check, Gift, IndianRupee, Store, TrendingUp } from "lucide-react";
import { pricing, waLink } from "@/lib/site";
import { Reveal } from "./interactive";
import { MarketLogo } from "./MarketLogo";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const markets = ["Amazon", "Flipkart", "Myntra", "Meesho"] as const;
export type Market = (typeof markets)[number];

/* Names and colours of the brand store card for each marketplace. */
const store: Record<Market, { title: string; content: string; card: string; ink: string }> = {
  Amazon: { title: "Amazon Brand Store and A+ content", content: "A+ content", card: "from-violet-700 via-purple-700 to-fuchsia-700", ink: "text-violet-800" },
  Flipkart: { title: "Flipkart Brand Store and Rich Product Description", content: "Rich Product Description", card: "from-blue-600 via-blue-700 to-indigo-800", ink: "text-blue-800" },
  Myntra: { title: "Myntra Brand Store and A+ content", content: "A+ content", card: "from-pink-600 via-rose-600 to-orange-600", ink: "text-rose-700" },
  Meesho: { title: "Meesho Brand Store and A+ content", content: "A+ content", card: "from-fuchsia-800 via-purple-800 to-purple-950", ink: "text-purple-800" },
};

export function PricingPlans({ market: initial = "Amazon" }: { market?: Market }) {
  const [market, setMarket] = useState<Market>(initial);
  const [sel, setSel] = useState(2); // index of selected duration, default 3 months
  const options = market === "Meesho" ? pricing.meesho.options : pricing.package.options;
  const storePrice = market === "Meesho" ? pricing.meesho.brandStorePrice : pricing.brandStore.price;
  const opt = options[sel];
  /* Meesho is shown as a discount on the standard price that the other marketplaces pay. */
  const usual = pricing.package.options[sel].total;
  const off = (was: number, now: number) => Math.round((1 - now / was) * 100);
  const perMonth = Math.round(opt.total / opt.months);
  const bs = pricing.brandStore;
  const monthly = options[0].total;
  const saving = (o: { months: number; total: number }) => monthly * o.months - o.total;

  return (
    <>
      <div className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="Marketplace">
        {markets.map((m) => (
          <button key={m} role="tab" aria-selected={market === m} onClick={() => setMarket(m)} className={`flex flex-col items-center gap-1 rounded-2xl border-2 bg-white px-3 py-3 transition ${market === m ? "border-navy shadow-lg" : "border-transparent opacity-70 shadow-sm hover:opacity-100"}`}>
            <MarketLogo name={m} size="sm" decorative />
            <span className="text-xs font-extrabold text-navy">{m} pricing</span>
          </button>
        ))}
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {/* free */}
        <Reveal className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-b from-emerald-100/80 via-white to-white p-8 shadow-[0_24px_50px_-32px_rgba(5,150,105,0.6)]">
            <span className="grid h-12 w-12 place-items-center icon-tile rounded-xl bg-emerald-500 text-white shadow-md"><Gift className="h-6 w-6" /></span>
            <p className="mt-4 text-sm font-extrabold tracking-wider text-success uppercase">{pricing.free.title}</p>
            <p className="mt-2 text-4xl font-extrabold text-navy">₹0</p>
            <p className="mt-2 text-sm text-muted">On {market}. Starts once you share your documents and approvals.</p>
            <ul className="mt-6 flex-1 space-y-3">
              {pricing.free.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />{t}</li>
              ))}
            </ul>
            <a href={waLink(`Hi, I want to start with the free ${market} account setup and listing.`)} target="_blank" rel="noopener" className="btn btn-outline mt-8 w-full">Start free</a>
          </article>
        </Reveal>

        {/* package */}
        <Reveal delay={0.08} className="h-full">
          <article className="relative flex h-full flex-col rounded-3xl bg-gradient-to-br from-navy via-navy-2 to-brand p-8 text-white ring-2 ring-accent shadow-[0_34px_80px_-28px_rgba(26,86,219,0.75)] lg:-translate-y-3">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
              <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-brand/40 blur-3xl" />
            </div>
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-orange-300 px-4 py-1 text-xs font-extrabold whitespace-nowrap text-navy shadow-lg">★ RECOMMENDED</span>
            <p className="relative text-sm font-extrabold tracking-wider text-accent uppercase">{market} {pricing.package.title.toLowerCase()}</p>
            <div className="relative mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-white/10 p-1" role="tablist" aria-label="Package length">
              {options.map((o, i) => (
                <button key={o.months} role="tab" aria-selected={sel === i} onClick={() => setSel(i)} className={`rounded-lg py-2 text-sm font-bold transition ${sel === i ? "bg-accent text-navy" : "text-blue-100 hover:bg-white/10"}`}>
                  {o.months} {o.months === 1 ? "month" : "months"}
                </button>
              ))}
            </div>
            {market === "Meesho" && (
              <p className="relative mt-5 flex flex-wrap items-center gap-2">
                <s className="text-xl text-blue-200"><span className="sr-only">Standard price </span>{inr(usual)}</s>
                <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-extrabold text-navy">{off(usual, opt.total)}% Meesho discount</span>
              </p>
            )}
            {market !== "Meesho" && saving(opt) > 0 && (
              <p className="relative mt-5 flex flex-wrap items-center gap-2">
                <s className="text-xl text-blue-200"><span className="sr-only">Price paid month by month </span>{inr(monthly * opt.months)}</s>
                <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-extrabold text-navy">{off(monthly * opt.months, opt.total)}% off monthly price</span>
              </p>
            )}
            <p className={`relative flex flex-wrap items-center gap-x-2 gap-y-1 ${market === "Meesho" || saving(opt) > 0 ? "mt-1" : "mt-5"}`} aria-live="polite">
              <span className="text-5xl font-extrabold">{inr(opt.total)}</span>
              <span className="text-blue-200">total</span>
            </p>
            <p className="relative mt-1 text-sm text-blue-100">{opt.months > 1 ? `About ${inr(perMonth)} a month. ` : ""}Pay once for the {opt.months === 1 ? "month" : `${opt.months} months`}.</p>
            <p className="relative mt-4 rounded-xl border border-white/15 bg-white/10 p-3 text-sm text-blue-100">{pricing.package.note}</p>
            <ul className="relative mt-6 flex-1 space-y-3">
              {pricing.package.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-navy"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{t}</li>
              ))}
            </ul>
            <a href={waLink(`Hi, I'm interested in the ${market} Growth package for ${opt.months} ${opt.months === 1 ? "month" : "months"} (${inr(opt.total)}).`)} target="_blank" rel="noopener" className="btn btn-accent relative mt-8 w-full py-3.5 text-base">Get started</a>
          </article>
        </Reveal>

        {/* brand store */}
        <Reveal key={market} delay={0.16} className="h-full">
          <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${store[market].card} p-8 text-white shadow-[0_30px_70px_-30px_rgba(126,34,206,0.8)]`}>
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border-[26px] border-white/10" />
            <div className="relative flex items-center justify-between gap-3">
              <span className={`grid h-12 w-12 place-items-center icon-tile rounded-xl bg-white shadow-md ${store[market].ink}`}><Store className="h-6 w-6" /></span>
              <span className="rounded-xl bg-white px-3 py-1.5 shadow-md"><MarketLogo name={market} size="sm" /></span>
            </div>
            <p className="mt-4 text-sm font-extrabold tracking-wider text-accent uppercase">{store[market].title}</p>
            {market === "Meesho" && (
              <p className="mt-3 flex flex-wrap items-center gap-2">
                <s className="text-xl text-white/70"><span className="sr-only">Standard price </span>{inr(pricing.brandStore.price)}</s>
                <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-extrabold text-navy">{off(pricing.brandStore.price, storePrice)}% Meesho discount</span>
              </p>
            )}
            <p className={`${market === "Meesho" ? "mt-1" : "mt-2"} flex items-baseline gap-1`}><span className="text-5xl font-extrabold">{inr(storePrice)}</span><span className="text-white/80">one time</span></p>
            <p className="mt-3 rounded-xl border border-white/15 bg-white/10 p-3 text-sm text-white">{bs.note.replace("Amazon", market)}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {bs.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white ${store[market].ink}`}><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{t.replace("A+ content", store[market].content)}</li>
              ))}
            </ul>
            <a href={waLink(`Hi, I want the ${store[market].title} (up to 200 SKUs, Rs ${storePrice.toLocaleString("en-IN")}).`)} target="_blank" rel="noopener" className={`btn mt-8 w-full bg-white py-3.5 text-base ${store[market].ink}`}>Get a Brand Store</a>
          </article>
        </Reveal>
      </div>
      <p className="mt-8 text-center text-sm text-muted">Marketplace fees and ad spend are paid by the seller. Need something bigger? Ask us for a custom plan.</p>
    </>
  );
}

/* The heading and coloured panel around the plans, shared by every page that shows pricing. */
export function PricingSection({ id, market }: { id?: string; market?: Market }) {
  const points = [
    { icon: Gift, text: "Start free at ₹0", tone: "bg-emerald-100 text-emerald-800" },
    { icon: IndianRupee, text: "Clear prices upfront", tone: "bg-orange-100 text-orange-800" },
    { icon: TrendingUp, text: "Upgrade only when you want to grow", tone: "bg-blue-100 text-blue-800" },
  ];
  return (
    <section id={id} className="scroll-mt-20 px-3 py-12 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-clip rounded-[32px] border border-blue-100 bg-gradient-to-br from-orange-50 via-white to-blue-100/80 py-16 sm:rounded-[48px]">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[28px] border-accent/15" />
        <div className="container-x relative">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-1.5 text-xs font-extrabold tracking-wider text-accent uppercase shadow-md">
              <IndianRupee className="h-3.5 w-3.5" /> Pricing
            </span>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">
              Simple,{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-r from-brand via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Transparent</span>
                <span className="absolute inset-x-0 bottom-1 h-3 rounded-full bg-accent/50 sm:h-4" />
              </span>{" "}
              Pricing
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">Start free. Pay only when you want ads, reports or a brand store.</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {points.map((p) => (
                <li key={p.text} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${p.tone}`}><p.icon className="h-4 w-4" />{p.text}</li>
              ))}
            </ul>
          </div>
          <PricingPlans key={market} market={market} />
        </div>
      </div>
    </section>
  );
}
