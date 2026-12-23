"use client";

import { useState } from "react";
import { Check, Gift, Store } from "lucide-react";
import { pricing, waLink } from "@/lib/site";
import { Reveal } from "./interactive";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function PricingPlans() {
  const [sel, setSel] = useState(2); // index of selected duration, default 3 months
  const opt = pricing.package.options[sel];
  const perMonth = Math.round(opt.total / opt.months);
  const bs = pricing.brandStore;

  return (
    <>
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {/* free */}
        <Reveal className="h-full">
          <article className="card flex h-full flex-col border-t-4! border-t-emerald-300! bg-gradient-to-b! from-emerald-50/60 to-white to-60% p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Gift className="h-6 w-6" /></span>
            <p className="mt-4 text-sm font-extrabold tracking-wider text-success uppercase">{pricing.free.title}</p>
            <p className="mt-2 text-4xl font-extrabold text-navy">₹0</p>
            <p className="mt-2 text-sm text-muted">{pricing.free.note}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {pricing.free.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />{t}</li>
              ))}
            </ul>
            <a href={waLink("Hi, I want to start with the free account setup and listing.")} target="_blank" rel="noopener" className="btn btn-outline mt-8 w-full">Start free</a>
          </article>
        </Reveal>

        {/* package */}
        <Reveal delay={0.08} className="h-full">
          <article className="relative flex h-full flex-col rounded-3xl bg-gradient-to-br from-navy to-navy-2 p-8 text-white ring-1 ring-accent/50 shadow-[0_30px_70px_-30px_rgba(11,29,58,0.7)] lg:-translate-y-3">
            <span className="absolute -top-3.5 left-8 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">RECOMMENDED</span>
            <p className="text-sm font-extrabold tracking-wider text-accent uppercase">{pricing.package.title}</p>
            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-white/10 p-1" role="tablist" aria-label="Package length">
              {pricing.package.options.map((o, i) => (
                <button key={o.months} role="tab" aria-selected={sel === i} onClick={() => setSel(i)} className={`rounded-lg py-2 text-sm font-bold transition ${sel === i ? "bg-accent text-navy" : "text-blue-100 hover:bg-white/10"}`}>
                  {o.months} {o.months === 1 ? "month" : "months"}
                </button>
              ))}
            </div>
            <p className="mt-5 flex items-baseline gap-2" aria-live="polite">
              <span className="text-4xl font-extrabold">{inr(opt.total)}</span>
              <span className="text-blue-200">total</span>
            </p>
            <p className="mt-1 text-sm text-blue-100">{opt.months > 1 ? `About ${inr(perMonth)} a month. ` : ""}Pay once for the {opt.months === 1 ? "month" : `${opt.months} months`}.</p>
            <p className="mt-3 text-sm text-blue-100">{pricing.package.note}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {pricing.package.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{t}</li>
              ))}
            </ul>
            <a href={waLink(`Hi, I'm interested in the Growth package for ${opt.months} ${opt.months === 1 ? "month" : "months"} (${inr(opt.total)}).`)} target="_blank" rel="noopener" className="btn btn-accent mt-8 w-full">Get started</a>
          </article>
        </Reveal>

        {/* brand store */}
        <Reveal delay={0.16} className="h-full">
          <article className="card flex h-full flex-col border-t-4! border-t-violet-300! bg-gradient-to-b! from-violet-50/60 to-white to-60% p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet-100 text-violet-700"><Store className="h-6 w-6" /></span>
            <p className="mt-4 text-sm font-extrabold tracking-wider text-violet-700 uppercase">{bs.title}</p>
            <p className="mt-2 flex items-baseline gap-1"><span className="text-4xl font-extrabold text-navy">{inr(bs.price)}</span><span className="text-muted">one time</span></p>
            <p className="mt-2 text-sm text-muted">{bs.note}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {bs.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />{t}</li>
              ))}
            </ul>
            <a href={waLink("Hi, I want an Amazon Brand Store with A+ content (up to 200 SKUs, Rs 5,000).")} target="_blank" rel="noopener" className="btn btn-outline mt-8 w-full">Get a Brand Store</a>
          </article>
        </Reveal>
      </div>
      <p className="mt-8 text-center text-sm text-muted">Marketplace fees and ad spend are paid by the seller. Need something bigger? Ask us for a custom plan.</p>
    </>
  );
}
