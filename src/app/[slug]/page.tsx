import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { CoreServices, CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { cities, cityBySlug, cityFaqs, cityPath, expectNote, plan90, process6 } from "@/lib/content";
import { marketplaces } from "@/lib/site";

const PREFIX = "account-management-services-in-";

export function generateStaticParams() {
  return cities.map((c) => ({ slug: PREFIX + c.slug }));
}

function resolve(slug: string) {
  if (!slug.startsWith(PREFIX)) return undefined;
  return cityBySlug(slug.slice(PREFIX.length));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = resolve(slug);
  if (!c) return {};
  return {
    title: `Ecommerce Account Management Services in ${c.name}`,
    description: `Amazon, Flipkart, Myntra and Meesho account management for sellers in ${c.name}, ${c.state}: listings, ads, operations, GST and registrations. Free audit.`,
    alternates: { canonical: cityPath(c.slug) },
  };
}

const checks = [
  "Listing titles, keywords and image quality",
  "Suppressed or error listings",
  "Ad spend against actual sales (ACoS and ROAS)",
  "Return rate and the reasons behind it",
  "Account health, ratings and policy warnings",
  "Pricing against competitors and your true costs",
];

export default async function CityPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const c = resolve(slug);
  if (!c) notFound();
  const nearby = cities.filter((x) => x.state === c.state && x.slug !== c.slug).slice(0, 5);
  const otherCities = nearby.length ? nearby : cities.filter((x) => x.slug !== c.slug).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={`Serving sellers in ${c.name}`}
        title={<>Ecommerce account management services in <span className="text-gradient">{c.name}</span></>}
        sub={`Done-for-you Amazon, Flipkart, Myntra and Meesho account management for ${c.name} sellers, with GST, registrations and tax filing from the same team.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact-us" className="btn btn-accent">Book free seller audit</Link>
          <Link href="/#pricing" className="btn btn-ghost-light">See pricing</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading center={false} eyebrow={`Services in ${c.name}`} title={`What we do for ${c.name} sellers`} />
            <p className="-mt-6 mb-8 text-lg leading-relaxed text-muted">
              {c.known
                ? `${c.name} sellers often work in ${c.known}. Whatever you sell, online marketplaces reward sharp listings, controlled ad spend and clean operations, and that is exactly the work we take off your hands.`
                : `Selling from ${c.name} gives you access to buyers across India. To win on marketplaces you need sharp listings, controlled ad spend and clean operations, and that is exactly the work we take off your hands.`}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {marketplaces.map((m, i) => (
                <Reveal key={m.slug} delay={i * 0.06}>
                  <Link href={`/marketplaces/${m.slug}`} className="card card-hover group flex h-full items-center justify-between gap-3 p-5">
                    <span className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl text-lg font-extrabold" style={{ background: m.bg, color: m.color }}>{m.name[0]}</span>
                      <span className="font-extrabold text-navy">{m.name} management</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-36 lg:self-start">
            <LeadForm title={`Free seller audit for ${c.name}`} compact />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">First step</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy">How we'd audit your {c.name} seller account first</h2>
            <p className="mt-4 text-muted">Before we change anything, we look at what's really holding your sales back. Here's what we check in the free audit.</p>
          </div>
          <ul className="grid gap-3">
            {checks.map((x) => (
              <li key={x} className="card flex items-center gap-3 p-4 font-semibold text-ink"><ClipboardCheck className="h-5 w-5 shrink-0 text-brand" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`Complete ecommerce services for ${c.name} sellers`} />
          <CoreServices />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How we manage your account, step by step" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process6.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.07}>
                <div className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy font-extrabold text-accent">{i + 1}</span>
                  <h3 className="mt-4 font-extrabold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="First 90 days" title={`What the first 90 days look like for ${c.name} sellers`} />
          <div className="grid gap-5 md:grid-cols-3">
            {plan90.map((p, i) => (
              <Reveal key={p.month} delay={i * 0.08}>
                <div className="card h-full border-t-4 border-t-accent p-6">
                  <p className="text-sm font-extrabold text-accent-dark">{p.month}</p>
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
          <SectionHeading eyebrow="FAQ" title={`Questions from ${c.name} sellers`} />
          <Faq items={cityFaqs(c.name)} columns={1} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-navy">We also serve sellers in nearby cities</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {otherCities.map((x) => (
              <Link key={x.slug} href={cityPath(x.slug)} className="rounded-full border border-line bg-white px-5 py-2.5 font-semibold text-navy hover:border-brand hover:text-brand">{x.name}</Link>
            ))}
            <Link href="/city" className="rounded-full bg-navy px-5 py-2.5 font-semibold text-white hover:bg-navy-2">All cities</Link>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted">
            Disclosure: we are an independent service provider, not affiliated with Amazon, Flipkart, Myntra or Meesho. We serve {c.name} sellers online. [Add your office location here if you have one in {c.name}.]
          </p>
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title={`Grow your ${c.name} business online`} /></section>
    </>
  );
}
