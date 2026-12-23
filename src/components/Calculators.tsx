"use client";

import { MarketLogo } from "@/components/MarketLogo";
import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { marketplaces, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

const inr = (n: number) => (isFinite(n) ? "₹" + Math.round(n).toLocaleString("en-IN") : "—");
const inr2 = (n: number) => (isFinite(n) ? (n < 0 ? "−₹" : "₹") + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—");
const pct = (n: number) => (isFinite(n) ? n.toFixed(1) + "%" : "—");
const num = (s: string) => {
  const v = parseFloat(s);
  return isFinite(v) && v >= 0 ? v : 0;
};

type Inputs = {
  price: string; cost: string; packaging: string; gst: string; commission: string; closing: string;
  shipping: string; ads: string; returnRate: string; returnCost: string; feesOn: "incl" | "excl"; feeGst: boolean;
};

const start: Inputs = {
  price: "599", cost: "250", packaging: "15", gst: "5", commission: "10", closing: "20",
  shipping: "60", ads: "0", returnRate: "10", returnCost: "120", feesOn: "incl", feeGst: true,
};

function compute(i: Inputs, priceOverride?: number) {
  const P = priceOverride ?? num(i.price);
  const g = num(i.gst) / 100;
  const exGst = P / (1 + g);
  const base = i.feesOn === "incl" ? P : exGst;
  const commission = (base * num(i.commission)) / 100;
  const fixed = num(i.closing) + num(i.shipping);
  const feesBefore = commission + fixed;
  const feeTax = i.feeGst ? feesBefore * 0.18 : 0;
  const returnLoss = (num(i.returnRate) / 100) * num(i.returnCost);
  const profit = exGst - num(i.cost) - num(i.packaging) - feesBefore - feeTax - num(i.ads) - returnLoss;
  return {
    P, exGst, gstAmount: P - exGst, commission, fixed, feeTax, returnLoss, ads: num(i.ads),
    cost: num(i.cost) + num(i.packaging), profit,
    margin: exGst > 0 ? (profit / exGst) * 100 : 0,
    breakEvenAcos: P > 0 ? ((profit + num(i.ads)) / P) * 100 : 0,
    payout: P - feesBefore - feeTax,
  };
}

function priceForMargin(i: Inputs, target: number) {
  let lo = 1, hi = 100000;
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2;
    const r = compute(i, mid);
    if (r.margin >= target) hi = mid; else lo = mid;
  }
  const r = compute(i, hi);
  return r.margin >= target - 0.01 && hi < 99999 ? hi : NaN;
}

function Field({ label, value, onChange, prefix, suffix, hint }: { label: string; value: string; onChange: (v: string) => void; prefix?: string; suffix?: string; hint?: string }) {
  const id = label.replace(/\W+/g, "-").toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>
      <div className="flex items-center overflow-hidden rounded-xl border border-line bg-white focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15">
        {prefix && <span className="pl-3.5 text-sm text-muted">{prefix}</span>}
        <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))} className="w-full bg-transparent px-3.5 py-2.5 text-[15px] outline-none" />
        {suffix && <span className="pr-3.5 text-sm text-muted">{suffix}</span>}
      </div>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Row({ label, value, strong, minus }: { label: string; value: string; strong?: boolean; minus?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-2 text-sm ${strong ? "border-t border-white/20 pt-3 font-extrabold text-white" : "text-blue-100"}`}>
      <span>{label}</span>
      <span className={strong ? "text-lg" : "font-semibold text-white"}>{minus ? "− " : ""}{value}</span>
    </div>
  );
}

export function ProfitCalculator() {
  const [mk, setMk] = useState<string>(marketplaces[0].name);
  const [i, setI] = useState<Inputs>(start);
  const [target, setTarget] = useState("20");
  const set = (k: keyof Inputs) => (v: string) => setI((x) => ({ ...x, [k]: v }));
  const r = useMemo(() => compute(i), [i]);
  const tp = useMemo(() => priceForMargin(i, num(target)), [i, target]);
  const good = r.profit > 0;

  const msg = `Hi, I used your ${mk} profit calculator.\nSelling price ${inr(r.P)}, product cost ${inr(num(i.cost))}.\nProfit per order: ${inr2(r.profit)} (${pct(r.margin)} margin).\nCan you review my numbers?`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="card p-6 sm:p-8">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold text-navy">Marketplace</p>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Marketplace">
            {marketplaces.map((m) => (
              <button key={m.slug} role="tab" aria-selected={mk === m.name} onClick={() => setMk(m.name)} aria-label={m.name} className={`rounded-xl border-2 bg-white px-3 py-2 transition ${mk === m.name ? "shadow-md" : "border-line hover:border-brand"}`} style={mk === m.name ? { borderColor: m.color } : undefined}><MarketLogo name={m.name} size="sm" decorative /></button>
            ))}
          </div>
        </div>

        <div className="mb-6 flex gap-2.5 rounded-xl bg-accent-soft p-3.5 text-sm text-ink">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
          <p>Marketplace fees change often and differ by category and price. The numbers below are examples. Replace them with the rates from your own {mk} rate card.</p>
        </div>

        <h3 className="mb-3 font-extrabold text-navy">Product</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Selling price (incl. GST)" prefix="₹" value={i.price} onChange={set("price")} />
          <Field label="Product cost (excl. GST)" prefix="₹" value={i.cost} onChange={set("cost")} hint="Assumes you claim input tax credit" />
          <Field label="Packaging cost" prefix="₹" value={i.packaging} onChange={set("packaging")} />
          <Field label="GST rate on product" suffix="%" value={i.gst} onChange={set("gst")} />
        </div>

        <h3 className="mt-7 mb-3 font-extrabold text-navy">Marketplace fees</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Commission" suffix="%" value={i.commission} onChange={set("commission")} />
          <Field label="Closing / fixed fee" prefix="₹" value={i.closing} onChange={set("closing")} />
          <Field label="Shipping fee" prefix="₹" value={i.shipping} onChange={set("shipping")} />
          <div>
            <label htmlFor="feeson" className="mb-1.5 block text-sm font-semibold text-navy">Commission charged on</label>
            <select id="feeson" value={i.feesOn} onChange={(e) => setI((x) => ({ ...x, feesOn: e.target.value as "incl" | "excl" }))} className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] outline-none focus:border-brand focus:ring-4 focus:ring-brand/15">
              <option value="incl">Price including GST</option>
              <option value="excl">Price excluding GST</option>
            </select>
          </div>
        </div>
        <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-ink">
          <input type="checkbox" checked={i.feeGst} onChange={(e) => setI((x) => ({ ...x, feeGst: e.target.checked }))} className="h-4 w-4 accent-brand" />
          Add 18% GST on marketplace fees
        </label>

        <h3 className="mt-7 mb-3 font-extrabold text-navy">Ads and returns</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Ad spend per order" prefix="₹" value={i.ads} onChange={set("ads")} />
          <Field label="Return rate" suffix="%" value={i.returnRate} onChange={set("returnRate")} />
          <Field label="Cost per return" prefix="₹" value={i.returnCost} onChange={set("returnCost")} hint="Shipping both ways, damage, fees" />
        </div>
      </div>

      <div className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-3xl bg-navy p-7 text-white shadow-[0_30px_70px_-30px_rgba(10,38,71,0.7)]" aria-live="polite">
          <p className="text-sm font-semibold text-blue-200">Profit per order</p>
          <p className={`mt-1 text-4xl font-extrabold ${good ? "text-accent" : "text-red-300"}`}>{inr2(r.profit)}</p>
          <p className="mt-1 text-sm text-blue-100">{pct(r.margin)} margin on sale value excl. GST{good ? "" : " · you're losing money on each order"}</p>

          <div className="mt-5 border-t border-white/15 pt-3">
            <Row label="Selling price" value={inr2(r.P)} />
            <Row label="GST on sale" value={inr2(r.gstAmount)} minus />
            <Row label="Product and packaging" value={inr2(r.cost)} minus />
            <Row label="Commission" value={inr2(r.commission)} minus />
            <Row label="Closing and shipping fees" value={inr2(r.fixed)} minus />
            <Row label="GST on fees" value={inr2(r.feeTax)} minus />
            <Row label="Ad spend" value={inr2(r.ads)} minus />
            <Row label="Expected return loss" value={inr2(r.returnLoss)} minus />
            <Row label="Profit per order" value={inr2(r.profit)} strong />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-blue-200">Marketplace payout</p>
              <p className="font-extrabold">{inr(r.payout)}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-blue-200">Break-even ACoS</p>
              <p className="font-extrabold">{pct(Math.max(0, r.breakEvenAcos))}</p>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-white/10 p-4">
            <label htmlFor="target" className="text-sm font-semibold">Price needed for a target margin of</label>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex w-28 items-center overflow-hidden rounded-lg bg-white text-navy">
                <input id="target" inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^0-9.]/g, ""))} className="w-full px-3 py-2 text-sm font-bold outline-none" />
                <span className="pr-3 text-sm text-muted">%</span>
              </div>
              <p className="text-2xl font-extrabold text-accent">{isFinite(tp) ? inr(tp) : "Not possible"}</p>
            </div>
            <p className="mt-2 text-xs text-blue-200">Selling price including GST, using your fees above.</p>
          </div>

          <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn-wa mt-6 w-full"><WhatsAppIcon /> Get my numbers reviewed free</a>
        </div>
      </div>
    </div>
  );
}

export function AcosCalculator() {
  const [spend, setSpend] = useState("5000");
  const [sales, setSales] = useState("25000");
  const [margin, setMargin] = useState("30");
  const s = num(spend), v = num(sales), m = num(margin);
  const acos = v > 0 ? (s / v) * 100 : 0;
  const roas = s > 0 ? v / s : 0;
  const ok = acos <= m;
  return (
    <div className="card grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        <Field label="Ad spend" prefix="₹" value={spend} onChange={setSpend} />
        <Field label="Sales from ads" prefix="₹" value={sales} onChange={setSales} />
        <Field label="Your margin before ads" suffix="%" value={margin} onChange={setMargin} hint="Your break-even ACoS" />
      </div>
      <div className="rounded-2xl bg-paper p-6" aria-live="polite">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div><p className="text-sm text-muted">ACoS</p><p className="text-3xl font-extrabold text-navy">{pct(acos)}</p></div>
          <div><p className="text-sm text-muted">ROAS</p><p className="text-3xl font-extrabold text-navy">{isFinite(roas) ? roas.toFixed(2) + "x" : "—"}</p></div>
        </div>
        <p className={`mt-5 rounded-xl p-3 text-center text-sm font-bold ${ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {v === 0 ? "Enter your ad sales to see the result." : ok ? "Your ads are profitable at this margin." : "Your ads cost more than your margin. Cut spend on weak keywords."}
        </p>
      </div>
    </div>
  );
}
