import { MarketLogo } from "@/components/MarketLogo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { CtaBanner, PricingPlans } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { cities, cityPath, expectNote, marketplaceContent, plan90, process6 } from "@/lib/content";
import { marketplaces } from "@/lib/site";

export function generateStaticParams() {
  return marketplaces.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/marketplaces/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) return {};
  return {
    title: `${m.name} Account Management Services`,
    description: `${m.name} seller account management: ${m.short}. Done-for-you by E Vyapar Sarthi.`,
  };
}

export default async function MarketplacePage({ params }: PageProps<"/marketplaces/[slug]">) {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) notFound();
  const others = marketplaces.filter((x) => x.slug !== m.slug);
  const content = marketplaceContent[m.slug];
  const topCities = cities.filter((c) => ["delhi", "mumbai", "jaipur", "surat", "bengaluru", "hyderabad", "pune", "lucknow", "kolkata", "ahmedabad", "indore", "chennai"].includes(c.slug));

  return (
    <>
      <PageHero eyebrow={`${m.name} seller services`} title={`${m.name} account management services`} sub={m.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact-us" className="btn btn-accent">Get free {m.name} audit</Link>
          <Link href="/#pricing" className="btn btn-ghost-light">See pricing</Link>
        </div>
        <span className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3"><MarketLogo name={m.name} size="lg" /></span>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading center={false} eyebrow="What we handle" title={`Everything on ${m.name}, done for you`} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {m.services.map((s, i) => (
                <Reveal key={s} delay={i * 0.04}>
                  <li className="card flex h-full items-start gap-3 p-5 font-semibold text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: m.color }} />{s}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl p-6" style={{ background: m.bg }}>
              <p className="font-extrabold text-navy">Best for</p>
              <p className="mt-1 text-muted">{m.best}</p>
            </div>
          </div>
          <div className="lg:sticky lg:top-36 lg:self-start">
            <LeadForm title={`Free ${m.name} account audit`} compact defaultService={`${m.name} account management`} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title={`Our 6-step ${m.name} growth process`} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process6.map((st, i) => (
              <Reveal key={st.title} delay={(i % 3) * 0.07}>
                <div className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy font-extrabold text-accent">{i + 1}</span>
                  <h3 className="mt-4 font-extrabold text-navy">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="First 90 days" title={`What the first 90 days on ${m.name} look like`} />
          <div className="grid gap-5 md:grid-cols-3">
            {plan90.map((p, i) => (
              <Reveal key={p.month} delay={i * 0.08}>
                <div className="card h-full border-t-4 p-6" style={{ borderTopColor: m.color }}>
                  <p className="text-sm font-extrabold" style={{ color: m.color }}>{p.month}</p>
                  <h3 className="text-xl font-extrabold text-navy">{p.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.points.map((x) => <li key={x} className="flex gap-2 text-[15px] text-muted"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{x}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">{expectNote}</p>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="Seller guide" title={`${m.name} seller guide`} />
          <div className="space-y-5">
            {content.guides.map((g) => (
              <Reveal key={g.title}>
                <article className="card p-7">
                  <h3 className="text-xl font-extrabold text-navy">{g.title}</h3>
                  {g.body.map((b) => <p key={b} className="mt-3 leading-relaxed text-muted">{b}</p>)}
                  {g.list && (
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {g.list.map((x) => <li key={x} className="flex gap-2 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: m.color }} />{x}</li>)}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
            <p className="text-center text-sm text-muted">
              Need GST or a trademark first? Our <Link href="/business-registration-services" className="font-bold text-brand">business desk</Link> files GST from ₹1,000 and trademarks for ₹7,500.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Pricing" title="Simple, transparent pricing" />
          <PricingPlans />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={`${m.name} account management FAQs`} />
          <Faq items={content.faqs} columns={1} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-navy">{m.name} account management by city</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {topCities.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)} className="rounded-full border border-line bg-white px-5 py-2.5 font-semibold text-navy hover:border-brand hover:text-brand">{c.name}</Link>
            ))}
            <Link href="/city" className="rounded-full bg-navy px-5 py-2.5 font-semibold text-white hover:bg-navy-2">All 40 cities</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-x">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-navy">Selling on other marketplaces too?</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/marketplaces/${o.slug}`} className="card card-hover flex items-center justify-between p-5 font-bold text-navy">
                {o.name} account management <ArrowRight className="h-4 w-4 text-brand" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner title={`Ready to grow on ${m.name}?`} /></section>
    </>
  );
}
