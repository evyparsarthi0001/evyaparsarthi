import { MarketLogo } from "@/components/MarketLogo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ClipboardCheck, MapPin, Package, Store } from "lucide-react";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { CityPhoto } from "@/components/CityPhoto";
import { CoreServices, CtaBanner } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { cityPhotos } from "@/lib/cityPhotos";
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

/* soft colours, repeated in order across the cards below */
const tones = [
  { chip: "bg-blue-50 text-blue-700", bar: "border-t-blue-300!", tint: "from-blue-50/70" },
  { chip: "bg-orange-50 text-orange-700", bar: "border-t-orange-300!", tint: "from-orange-50/70" },
  { chip: "bg-emerald-50 text-emerald-700", bar: "border-t-emerald-300!", tint: "from-emerald-50/70" },
  { chip: "bg-violet-50 text-violet-700", bar: "border-t-violet-300!", tint: "from-violet-50/70" },
];

export default async function CityPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const c = resolve(slug);
  if (!c) notFound();
  const nearby = cities.filter((x) => x.state === c.state && x.slug !== c.slug).slice(0, 5);
  const otherCities = nearby.length ? nearby : cities.filter((x) => x.slug !== c.slug).slice(0, 5);

  const photo = cityPhotos[c.slug];
  const place = c.landmark.replace(/^the /, "");

  return (
    <>
      <section className="relative overflow-clip bg-navy pt-10 pb-24 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-sm text-blue-200">
            <Link href="/city" className="font-semibold hover:text-white">All cities</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{c.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wider text-accent uppercase">Serving sellers in {c.name}</span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Ecommerce account management services in <span className="text-gradient">{c.name}</span></h1>
              <p className="mt-5 max-w-xl text-lg text-blue-100">Done-for-you Amazon, Flipkart, Myntra and Meesho account management for {c.name} sellers, with GST, registrations and tax filing from the same team.</p>
              <p className="mt-6 flex items-start gap-2 text-sm font-semibold text-blue-100">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                Vocal for local: proud to serve sellers from the city of {c.landmark}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact-us" className="btn btn-accent">Book free seller audit</Link>
                <Link href="/#pricing" className="btn btn-ghost-light">See pricing</Link>
              </div>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy-2 shadow-2xl ring-4 ring-white/15">
                <CityPhoto slug={c.slug} alt={`${place}, ${c.name}`} sizes="(min-width: 1024px) 560px, 100vw" preload />
              </div>
              <figcaption className="mt-3 text-sm">
                <strong className="block text-white">{place}, {c.name}</strong>
                <span className="text-xs text-blue-200">
                  Photo: <a href={photo.source} target="_blank" rel="noopener" className="underline">{photo.author}</a>,{" "}
                  <a href={photo.licenseUrl} target="_blank" rel="noopener license" className="underline">{photo.license}</a>, via Wikimedia Commons (resized and cropped)
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="container-x relative z-10 -mt-12">
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: MapPin, label: "State", value: c.state, tone: tones[0] },
            { icon: Package, label: "Known for", value: c.known.charAt(0).toUpperCase() + c.known.slice(1), tone: tones[1] },
            { icon: Store, label: "We manage", value: marketplaces.map((m) => m.name).join(", "), tone: tones[2] },
          ].map((f) => (
            <div key={f.label} className="card flex items-center gap-4 p-5 shadow-lg">
              <span className={`grid h-12 w-12 shrink-0 place-items-center icon-tile rounded-full ${f.tone.chip}`}><f.icon className="h-6 w-6" /></span>
              <div>
                <dt className="text-xs font-bold tracking-wider text-muted uppercase">{f.label}</dt>
                <dd className="font-extrabold text-navy">
                  {f.label === "We manage" ? (
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">{marketplaces.map((m) => <MarketLogo key={m.slug} name={m.name} size="sm" />)}</span>
                  ) : f.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading center={false} eyebrow={`Services in ${c.name}`} title={`What we do for ${c.name} sellers`} />
            <p className="-mt-6 mb-8 text-lg leading-relaxed text-muted">
              {`${c.name} is known for ${c.known}. Whatever you sell, online marketplaces reward sharp listings, controlled ad spend and clean operations, and that is exactly the work we take off your hands.`}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {marketplaces.map((m, i) => (
                <Reveal key={m.slug} delay={i * 0.06}>
                  <Link href={`/marketplaces/${m.slug}`} className="card card-hover group flex h-full items-center justify-between gap-3 p-5">
                    <span className="flex items-center gap-3">
                      <MarketLogo name={m.name} size="sm" decorative />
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

      <section className="bg-gradient-to-br from-navy to-navy-2 py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wider text-accent uppercase">First step</span>
            <h2 className="mt-4 text-3xl font-extrabold text-white">How we&apos;d audit your {c.name} seller account first</h2>
            <p className="mt-4 text-blue-100">Before we change anything, we look at what&apos;s really holding your sales back. Here&apos;s what we check in the free audit.</p>
            <Link href="/contact-us" className="btn btn-accent mt-8">Book free seller audit</Link>
          </div>
          <ul className="grid gap-3">
            {checks.map((x, i) => (
              <li key={x} className="card flex items-center gap-3 p-4 font-semibold text-ink"><span className={`grid h-9 w-9 shrink-0 place-items-center icon-tile rounded-lg ${tones[i % 4].chip}`}><ClipboardCheck className="h-5 w-5" /></span>{x}</li>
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

      <section className="bg-gradient-to-b from-white via-brand-soft/50 to-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How we manage your account, step by step" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process6.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.07}>
                <div className={`card h-full border-t-4! p-6 ${tones[i % 4].bar}`}>
                  <span className={`grid h-11 w-11 place-items-center rounded-full font-extrabold ${tones[i % 4].chip}`}>{i + 1}</span>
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
                <div className={`card h-full border-t-4! bg-gradient-to-b! to-white to-60% p-6 ${tones[i].bar} ${tones[i].tint}`}>
                  <p className={`inline-block rounded-full px-3 py-1 text-sm font-extrabold ${tones[i].chip}`}>{p.month}</p>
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

      <section className="bg-gradient-to-b from-white via-brand-soft/50 to-white py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={`Questions from ${c.name} sellers`} />
          <Faq items={cityFaqs(c.name)} columns={1} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-navy">We also serve sellers in {nearby.length ? "nearby" : "other"} cities</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {otherCities.map((x) => (
              <Link key={x.slug} href={cityPath(x.slug)} className="card card-hover block overflow-hidden">
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <CityPhoto slug={x.slug} alt={`${x.landmark.replace(/^the /, "")}, ${x.name}`} sizes="(min-width: 1024px) 220px, 50vw" />
                </span>
                <span className="block p-3">
                  <span className="block font-extrabold text-navy">{x.name}</span>
                  <span className="block text-xs text-muted">{x.landmark.replace(/^the /, "")}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/city" className="btn btn-brand">All cities</Link>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted">
            Disclosure: we are an independent service provider, not affiliated with Amazon, Flipkart, Myntra or Meesho. We serve {c.name} sellers online.
          </p>
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title={`Grow your ${c.name} business online`} /></section>
    </>
  );
}
