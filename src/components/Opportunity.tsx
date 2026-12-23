import Link from "next/link";
import { ArrowRight, ExternalLink, Globe2, MapPin, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { MarketLogo } from "@/components/MarketLogo";
import { SectionHeading } from "@/components/ui";
import { categoryGrowth, cityExports, marketStats, otherMarkets, sources, stories } from "@/lib/opportunity";

const tones = [
  { bar: "bg-blue-300", text: "text-blue-800", chip: "bg-blue-50 text-blue-800" },
  { bar: "bg-orange-300", text: "text-orange-800", chip: "bg-orange-50 text-orange-800" },
  { bar: "bg-emerald-300", text: "text-emerald-800", chip: "bg-emerald-50 text-emerald-800" },
  { bar: "bg-violet-300", text: "text-violet-800", chip: "bg-violet-50 text-violet-800" },
];

const Source = ({ id }: { id: keyof typeof sources }) => (
  <a href={sources[id].url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline">
    {sources[id].name} <ExternalLink className="h-3 w-3" />
  </a>
);

export function Opportunity() {
  const top = cityExports[0].crore;
  return (
    <>
      <section className="container-x relative z-10 -mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {marketStats.map((s, i) => (
            <div key={s.label} className="card overflow-hidden p-5 shadow-lg">
              <span aria-hidden className={`mb-4 block h-1.5 w-12 rounded-full ${tones[i].bar}`} />
              <p className={`text-2xl font-extrabold ${tones[i].text}`}>{s.value}</p>
              <p className="mt-1 text-sm text-ink">{s.label}</p>
              <p className="mt-3 text-[11px] text-muted"><Source id={s.source} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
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
              <div className="card h-full p-7">
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-navy"><TrendingUp className="h-5 w-5 text-emerald-600" /> Fast-growing export categories</h3>
                <p className="mt-1 text-sm text-muted">Average growth a year over 10 years</p>
                <ul className="mt-5 space-y-3">
                  {categoryGrowth.map((c, i) => (
                    <li key={c.name}>
                      <div className="flex justify-between text-sm font-bold text-navy"><span>{c.name}</span><span>{c.pct}%</span></div>
                      <div className="mt-1 h-2.5 rounded-full bg-paper"><div className={`h-full rounded-full ${tones[i % 4].bar}`} style={{ width: `${(c.pct / 45) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted"><Source id="amazon" /></p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="card h-full p-7">
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-navy"><Globe2 className="h-5 w-5 text-blue-600" /> Smaller cities are exporting</h3>
                <p className="mt-1 text-sm text-muted">Export sales, January 2025 to Q3 2026</p>
                <ul className="mt-5 space-y-3">
                  {cityExports.map((c, i) => (
                    <li key={c.city}>
                      <div className="flex justify-between text-sm font-bold text-navy"><span>{c.city} <span className="font-normal text-muted">{c.state}</span></span><span>₹{c.crore.toLocaleString("en-IN")} crore</span></div>
                      <div className="mt-1 h-2.5 rounded-full bg-paper"><div className={`h-full rounded-full ${tones[(i + 1) % 4].bar}`} style={{ width: `${(c.crore / top) * 100}%` }} /></div>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted"><Source id="amazon" /></p>
              </div>
            </Reveal>
          </div>
          <p className="mt-4 text-center text-xs text-muted">Rupee amounts are converted from the source figures at December 2026 exchange rates and rounded.</p>
        </div>
      </section>

      {otherMarkets.map((m, n) => {
        const max = Math.max(...m.bars.map((b) => b.value));
        return (
          <section key={m.name} className={`py-16 ${n % 2 === 0 ? "bg-gradient-to-b from-white via-brand-soft/50 to-white" : ""}`}>
            <div className="container-x">
              <div className="text-center">
                <MarketLogo name={m.name} size="lg" />
                <h2 className="mt-4 text-3xl font-extrabold text-navy">{m.headline}</h2>
                <p className="mt-2 text-sm text-muted">{m.period}</p>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-4">
                  {m.stats.map((s, i) => (
                    <div key={s.label} className="card p-5">
                      <p className={`text-2xl font-extrabold ${tones[i].text}`}>{s.value}</p>
                      <p className="mt-1 text-sm text-ink">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="card p-7">
                  <h3 className="text-lg font-extrabold text-navy">{m.chartTitle}</h3>
                  <ul className="mt-5 space-y-4">
                    {m.bars.map((b, i) => (
                      <li key={b.label}>
                        <div className="flex justify-between gap-3 text-sm font-bold text-navy"><span>{b.label}</span><span className="shrink-0">{b.text}</span></div>
                        <div className="mt-1 h-2.5 rounded-full bg-paper"><div className={`h-full rounded-full ${tones[i % 4].bar}`} style={{ width: `${(b.value / max) * 100}%` }} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-muted">
                Source: <a href={m.source.url} target="_blank" rel="noopener" className="underline">{m.source.name}</a>
              </p>
            </div>
          </section>
        );
      })}

      <section className="bg-gradient-to-br from-navy to-navy-2 py-20">
        <div className="container-x">
          <SectionHeading light eyebrow="Real sellers" title="They started small" sub="Results published by marketplaces and the press. These sellers and brands are not our clients." />
          <div className="grid gap-5 lg:grid-cols-3">
            {stories.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08} className="h-full">
                <article className="card flex h-full flex-col p-6">
                  <span className="flex items-center justify-between gap-3">
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${tones[i % 4].chip}`}>{s.what}</span>
                    <MarketLogo name={s.marketplace} size="sm" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-navy">{s.name}</h3>
                  <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin className="h-4 w-4" />{s.place}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-paper p-3 text-sm font-bold text-navy"><span>{s.start}</span><ArrowRight className="h-4 w-4 text-emerald-600" /><span>{s.now}</span></p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  <a href={s.url} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand">Read the source <ExternalLink className="h-4 w-4" /></a>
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
      </section>
    </>
  );
}
