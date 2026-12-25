import Link from "next/link";
import { ArrowRight, ExternalLink, Globe2, IndianRupee, MapPin, Store, TrendingUp, Users } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { MarketLogo } from "@/components/MarketLogo";
import { SectionHeading } from "@/components/ui";
import { categoryGrowth, cityExports, marketStats, otherMarkets, sources, stories } from "@/lib/opportunity";

const soft = "rounded-3xl bg-white";
const lift = "shadow-[0_22px_34px_-16px_rgba(29,78,216,0.4)]";

/* tilted tile and matching glow for the number cards */
const tiles = [
  { tile: "from-blue-400 to-blue-700 shadow-[7px_8px_0_#dbeafe]", glow: "shadow-[0_22px_34px_-16px_rgba(29,78,216,0.45)]" },
  { tile: "from-orange-500 to-orange-700 shadow-[7px_8px_0_#ffedd5]", glow: "shadow-[0_22px_34px_-16px_rgba(194,65,12,0.45)]" },
  { tile: "from-emerald-500 to-emerald-800 shadow-[7px_8px_0_#d1fae5]", glow: "shadow-[0_22px_34px_-16px_rgba(4,120,87,0.45)]" },
  { tile: "from-violet-400 to-violet-700 shadow-[7px_8px_0_#ede9fe]", glow: "shadow-[0_22px_34px_-16px_rgba(109,40,217,0.45)]" },
];
const statIcons = [IndianRupee, Users, TrendingUp, Store];

const tones = [
  { bar: "bg-blue-500", text: "text-blue-800", chip: "bg-blue-50 text-blue-800" },
  { bar: "bg-orange-500", text: "text-orange-800", chip: "bg-orange-50 text-orange-800" },
  { bar: "bg-emerald-500", text: "text-emerald-800", chip: "bg-emerald-50 text-emerald-800" },
  { bar: "bg-violet-500", text: "text-violet-800", chip: "bg-violet-50 text-violet-800" },
];

const Source = ({ id }: { id: keyof typeof sources }) => (
  <a href={sources[id].url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline">
    {sources[id].name} <ExternalLink className="h-3 w-3" />
  </a>
);

const panels = [
  "border-blue-200 from-blue-100/80 to-blue-50",
  "border-pink-200 from-pink-100/80 to-orange-50",
  "border-purple-200 from-purple-100/80 to-fuchsia-50",
];

function StatTile({ i }: { i: number }) {
  const Icon = statIcons[i % 4];
  return <span aria-hidden className={`mb-4 grid h-12 w-12 -rotate-8 place-items-center rounded-2xl bg-gradient-to-br text-white ${tiles[i % 4].tile}`}><Icon className="h-6 w-6" /></span>;
}

export function Opportunity() {
  const top = cityExports[0].crore;
  return (
    <>
      <section className="container-x relative z-10 -mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {marketStats.map((s, i) => (
            <div key={s.label} className={`flex flex-col items-center p-6 text-center ${soft} ${tiles[i].glow}`}>
              <StatTile i={i} />
              <p className={`text-2xl font-extrabold ${tones[i].text}`}>{s.value}</p>
              <p className="mt-1 text-sm text-ink">{s.label}</p>
              <p className="mt-3 text-[11px] text-muted"><Source id={s.source} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-3 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-orange-200 bg-gradient-to-br from-orange-100/70 via-white to-blue-100/70 py-14 sm:rounded-[48px]">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow mb-4">The opportunity</span>
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Your town can sell to the whole country, and beyond</h2>
            <span className="mt-5 inline-block"><MarketLogo name="Amazon" size="lg" /></span>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              More Indians shop online every year, and many of the new shoppers live outside the big metros. A seller with a good product, clear photos and fair pricing no longer needs a shop on a busy road to find buyers.
              Selling abroad is growing too: Amazon reports about ₹2.5 lakh crore of exports from India through its Global Selling programme since 2015, with a goal of about ₹7.4 lakh crore by 2030.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className={`h-full p-7 ${soft} ${lift}`}>
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-navy"><TrendingUp className="h-5 w-5 text-emerald-600" /> Fast-growing export categories</h3>
                <p className="mt-1 text-sm text-muted">Average growth a year over 10 years</p>
                <ul className="mt-5 space-y-3">
                  {categoryGrowth.map((c, i) => (
                    <li key={c.name}>
                      <div className="flex justify-between text-sm font-bold text-navy"><span>{c.name}</span><span>{c.pct}%</span></div>
                      <div className="mt-1 h-3 rounded-full bg-paper shadow-inner"><div className={`h-full rounded-full ${tones[i % 4].bar}`} style={{ width: `${(c.pct / 45) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted"><Source id="amazon" /></p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className={`h-full p-7 ${soft} ${lift}`}>
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-navy"><Globe2 className="h-5 w-5 text-blue-600" /> Smaller cities are exporting</h3>
                <p className="mt-1 text-sm text-muted">Export sales, January 2025 to Q3 2026</p>
                <ul className="mt-5 space-y-3">
                  {cityExports.map((c, i) => (
                    <li key={c.city}>
                      <div className="flex justify-between text-sm font-bold text-navy"><span>{c.city} <span className="font-normal text-muted">{c.state}</span></span><span>₹{c.crore.toLocaleString("en-IN")} crore</span></div>
                      <div className="mt-1 h-3 rounded-full bg-paper shadow-inner"><div className={`h-full rounded-full ${tones[(i + 1) % 4].bar}`} style={{ width: `${(c.crore / top) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted"><Source id="amazon" /></p>
              </div>
            </Reveal>
          </div>
          <p className="mt-4 text-center text-xs text-muted">Rupee amounts are converted from the source figures at December 2026 exchange rates and rounded.</p>
        </div>
        </div>
      </section>

      {otherMarkets.map((m, n) => {
        const max = Math.max(...m.bars.map((b) => b.value));
        return (
          <section key={m.name} className="px-3 py-4 sm:px-6">
            <div className={`mx-auto max-w-7xl rounded-[32px] border bg-gradient-to-br via-white py-12 sm:rounded-[48px] ${panels[n % panels.length]}`}>
            <div className="container-x">
              <div className="text-center">
                <MarketLogo name={m.name} size="lg" />
                <h2 className="mt-4 text-3xl font-extrabold text-navy">{m.headline}</h2>
                <p className="mt-2 text-sm text-muted">{m.period}</p>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-4">
                  {m.stats.map((s, i) => (
                    <div key={s.label} className={`flex flex-col items-center p-5 text-center ${soft} ${tiles[i].glow}`}>
                      <StatTile i={i} />
                      <p className={`text-2xl font-extrabold ${tones[i].text}`}>{s.value}</p>
                      <p className="mt-1 text-sm text-ink">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className={`p-7 ${soft} ${lift}`}>
                  <h3 className="text-lg font-extrabold text-navy">{m.chartTitle}</h3>
                  <ul className="mt-5 space-y-4">
                    {m.bars.map((b, i) => (
                      <li key={b.label}>
                        <div className="flex justify-between gap-3 text-sm font-bold text-navy"><span>{b.label}</span><span className="shrink-0">{b.text}</span></div>
                        <div className="mt-1 h-3 rounded-full bg-paper shadow-inner"><div className={`h-full rounded-full ${tones[i % 4].bar}`} style={{ width: `${(b.value / max) * 100}%` }} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-muted">
                Source: <a href={m.source.url} target="_blank" rel="noopener" className="underline">{m.source.name}</a>
              </p>
            </div>
            </div>
          </section>
        );
      })}

      <section className="px-3 py-10 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-br from-navy to-navy-2 py-14 sm:rounded-[48px]">
        <div className="container-x">
          <SectionHeading light eyebrow="Real sellers" title="They started small" sub="Results published by marketplaces and the press. These sellers and brands are not our clients." />
          <div className="grid gap-5 lg:grid-cols-3">
            {stories.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]">
                  <span className="flex items-center justify-between gap-3">
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${tones[i % 4].chip}`}>{s.what}</span>
                    <MarketLogo name={s.marketplace} size="sm" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-navy">{s.name}</h3>
                  <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin className="h-4 w-4" />{s.place}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-paper p-3 text-sm font-bold text-navy"><span>{s.start}</span><ArrowRight className="h-4 w-4 text-emerald-600" /><span>{s.now}</span></p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  <a href={s.url} target="_blank" rel="noopener" className="btn mt-5 w-full bg-blue-700 text-sm text-white shadow-[0_4px_0_#1e3a8a]">Read the source <ExternalLink className="h-4 w-4" /></a>
                </article>
              </Reveal>
            ))}
            <div className="flex h-full flex-col justify-center lg:col-span-2 rounded-[18px] border border-white/20 bg-white/10 p-8 text-white">
              <h3 className="text-2xl font-extrabold">Your story can be next</h3>
              <p className="mt-3 text-blue-100">Tell us what you make or sell. We will look at which marketplaces suit it.</p>
              <Link href="/contact-us" className="btn btn-accent mt-6 self-start">Get a free audit</Link>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-blue-200">These figures are as published at the source and are not current or typical results. What you earn depends on your product, price, costs and effort.</p>
        </div>
        </div>
      </section>
    </>
  );
}
