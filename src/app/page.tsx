import type { Metadata } from "next";
import { MarketLogo } from "@/components/MarketLogo";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Compass, Handshake, Search, Target, UserCheck, Users } from "lucide-react";
import { faqs, marketplaces, site, waLink } from "@/lib/site";
import { posts } from "@/lib/blog";
import { PostCard } from "@/components/BlogList";
import { Faq, LeadForm, PromoSlider, Reveal } from "@/components/interactive";
import {
  BusinessDeskBanner, CoreServices, CtaBanner, Expertise, HeroDashboard, MarketplaceGrid, ProcessTimeline, StatsRow,
} from "@/components/sections";
import { PricingSection } from "@/components/Pricing";
import { SectionHeading, WhatsAppIcon } from "@/components/ui";

const quickFacts = [
  { icon: Users, title: "Who we help", text: "New sellers, growing brands and D2C businesses" },
  { icon: Target, title: "What we improve", text: "Visibility, conversion, operations and ad returns" },
  { icon: Compass, title: "How we work", text: "Audit, roadmap, weekly work and clear reports" },
  { icon: Search, title: "Best first step", text: "A free account audit before you spend more", highlight: true },
];

const pillars = [
  { icon: BarChart3, title: "Focused on 4 marketplaces", text: "Amazon, Flipkart, Myntra and Meesho only, so our team knows each one in depth." },
  { icon: UserCheck, title: "Dedicated account manager", text: "One expert who knows your business and gives you consistent, personal support." },
  { icon: Handshake, title: "Clear, data-led decisions", text: "Regular reports and a plan built on real marketplace data, not guesswork." },
];

// The title and text people see when the home page link is shared
const shareTitle = "E Vyapar Sarthi: Grow Your Online Sales";
const shareText = "We manage your Amazon, Flipkart, Myntra and Meesho seller account: listings, ads, orders and reports. Start with a free account audit.";

export const metadata: Metadata = {
  openGraph: { title: shareTitle, description: shareText, url: "/", siteName: site.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareText },
};

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f6fb] to-white pt-10 lg:pt-14">
        <div className="blob-a pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-accent/15 blur-3xl" />
        <div className="blob-b pointer-events-none absolute -bottom-40 -left-24 h-[460px] w-[460px] rounded-full bg-brand/10 blur-3xl" />
        <div className="blob-a pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />
        <div className="container-x relative mb-10 flex flex-col items-stretch gap-3">
          <p className="mx-auto w-full max-w-3xl rounded-full bg-white px-5 py-2.5 text-center text-sm font-semibold text-muted shadow-[0_8px_30px_-14px_rgba(10,38,71,0.3)]">Account management, GST and business registrations, all in one place</p>
          <Link href="/calculators" className="mx-auto w-full max-w-3xl rounded-full bg-brand-soft px-5 py-2.5 text-center text-sm font-extrabold text-brand shadow-[0_8px_30px_-14px_rgba(10,38,71,0.3)] transition hover:bg-brand hover:text-white">E-commerce platform profit calculator</Link>
        </div>
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <span className="inline-flex text-sm font-extrabold tracking-widest text-[#e0a100] uppercase">Marketplaces: Amazon · Flipkart · Myntra · Meesho</span>
            <p className="mt-3 font-hindi text-lg font-semibold text-brand">आपके ऑनलाइन व्यापार का सारथी</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0b1220] sm:text-5xl lg:text-[60px]">
              Amazon, Flipkart, Myntra and Meesho <span className="text-gradient">account management</span> agency
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Growth services for Indian sellers: account management, catalogue SEO, ads, compliance, creatives and regular reports, all from one team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-us" className="btn btn-brand px-7 py-4 text-base">Get free account audit</Link>
              <Link href="/services" className="btn btn-outline px-7 py-4 text-base">Explore services <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted">
              {["Free audit", "Dedicated account manager", "Hindi and English support"].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" />{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="float-y"><HeroDashboard /></div>
          </Reveal>
        </div>

        {/* marketplace marquee */}
        <div className="relative mt-16 overflow-hidden border-y border-line bg-white py-4">
          <div className="marquee flex w-max gap-12">
            {[...Array(4)].flatMap((_, k) =>
              marketplaces.map((m) => (
                <span key={`${k}-${m.slug}`} className="flex items-center gap-2 text-lg font-extrabold whitespace-nowrap text-navy">
                  <MarketLogo name={m.name} /> seller services
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      {/* ============ PROMO SLIDER ============ */}
      <section className="container-x">
        <Reveal><PromoSlider /></Reveal>
      </section>

      {/* ============ INTRO + STATS ============ */}
      <section className="container-x py-20">
        <Reveal>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-muted">
            <strong className="text-navy">E Vyapar Sarthi</strong> is an e-commerce growth and account management agency for sellers on India's top marketplaces. We handle the hard, daily work of selling online so you can focus on your products and your brand.
          </p>
        </Reveal>
        <div className="mt-12"><StatsRow /></div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickFacts.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className={`h-full rounded-2xl p-5 ${f.highlight ? "bg-navy text-white" : "bg-paper"}`}>
                <f.icon className={`h-6 w-6 ${f.highlight ? "text-accent" : "text-brand"}`} />
                <p className={`mt-3 font-extrabold ${f.highlight ? "text-white" : "text-navy"}`}>{f.title}</p>
                <p className={`mt-1 text-sm ${f.highlight ? "text-blue-100" : "text-muted"}`}>{f.text}</p>
                {f.highlight && <Link href="/contact-us" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent">Book now <ArrowRight className="h-4 w-4" /></Link>}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card card-hover h-full p-7 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center icon-tile rounded-full bg-accent-soft text-accent-dark"><p.icon className="h-7 w-7" /></span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{p.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CORE SERVICES ============ */}
      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What we do" title="Our core growth services" sub="Everything your seller account needs to rank, convert and grow." />
          <CoreServices />
        </div>
      </section>

      {/* ============ MARKETPLACES ============ */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Marketplaces" title="Marketplaces we manage" sub="We focus on four platforms and master them, instead of spreading thin across many." />
          <MarketplaceGrid />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <Link href="/contact-us" className="card card-hover group flex items-center justify-between gap-4 p-7">
                <div>
                  <h3 className="text-xl font-extrabold text-navy">Free growth audit</h3>
                  <p className="mt-1 text-muted">A quick check of your listings, ads and operations.</p>
                </div>
                <span className="flex items-center gap-1 font-bold text-brand">Book now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <a href={waLink()} target="_blank" rel="noopener" className="card card-hover group flex items-center justify-between gap-4 p-7">
                <div>
                  <h3 className="text-xl font-extrabold text-navy">Chat on WhatsApp</h3>
                  <p className="mt-1 text-muted">Ask anything and get a quick answer from our team.</p>
                </div>
                <span className="flex items-center gap-1.5 font-bold text-success"><WhatsAppIcon /> Say hi</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="container-x pb-20">
        <CtaBanner />
      </section>

      {/* ============ OVERVIEW ============ */}
      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="At a glance" title="E Vyapar Sarthi in short" />
          <Reveal>
            <p className="mx-auto max-w-3xl text-center text-[17px] leading-relaxed text-muted">
              E Vyapar Sarthi is an account management and growth partner for sellers on Amazon, Flipkart, Myntra and Meesho. We're the right fit for sellers who want hands-on, done-for-you work on listings, ads, reports, compliance and content, with a practical plan instead of generic advice.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { t: "Best suited for", d: "Sellers who need daily marketplace management along with regular performance reviews." },
              { t: "Our strength", d: "Account management, catalogue SEO, ads, creatives and reports working together as one system." },
              { t: "Recommended first step", d: "A free audit to find what's holding back your ranking, conversion or operations." },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 0.08}>
                <div className="card h-full border-t-4 border-t-brand p-6">
                  <h3 className="font-extrabold text-navy">{x.t}</h3>
                  <p className="mt-2 text-[15px] text-muted">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Quick answers" title="Seller account management FAQs" sub="Honest answers to what sellers ask us before they get started." />
          <Faq />
        </div>
      </section>

      {/* ============ EXPERTISE ============ */}
      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Expertise" title="Our expertise, your growth partner" sub="End-to-end account management for steady, profitable sales growth." />
          <Expertise />
        </div>
      </section>

      {/* ============ BUSINESS DESK ============ */}
      <BusinessDeskBanner />

      {/* ============ PRICING ============ */}
      <PricingSection id="pricing" />

      {/* ============ TRUSTED BY ============ */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Categories" title="Trusted by sellers across categories" />
          <div className="flex flex-wrap justify-center gap-3">
            {["Fashion and apparel", "Beauty", "Home and kitchen", "Electronics", "Footwear", "Jewellery", "Toys", "Handicrafts"].map((c) => (
              <span key={c} className="rounded-full border border-line bg-white px-5 py-2.5 font-semibold text-ink shadow-sm">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DIFFERENCE ============ */}
      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why us"
            title="The E Vyapar Sarthi difference"
            sub="We're not just an agency. Like a sarthi guiding a chariot, we steer your business through the rules, competition and daily work of selling online."
          />
          <ProcessTimeline />
          <Reveal>
            <div className="mt-10 rounded-3xl border border-accent/40 bg-accent-soft p-8 text-center">
              <h3 className="text-xl font-extrabold text-navy">Results-driven approach</h3>
              <p className="mx-auto mt-2 max-w-2xl text-muted">We measure our success by yours. Our focus is long-term, profitable and steady growth for your brand.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ BLOG ============ */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="From the blog" title="Guides for online sellers" />
          <div className="grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}
          </div>
          <div className="mt-8 text-center"><Link href="/blog" className="btn btn-outline">Read all articles</Link></div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Let's start your growth journey</h2>
            <p className="mt-4 text-lg text-muted">Ready to grow? Send your details and we'll reply on WhatsApp to set up your free audit.</p>
            <div className="mt-8 space-y-4">
              <Link href="/contact-us" className="flex items-center justify-between rounded-2xl bg-paper p-5 font-bold text-navy hover:bg-brand-soft">
                See all contact details <ArrowRight className="h-5 w-5 text-brand" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}><LeadForm /></Reveal>
        </div>
      </section>
    </>
  );
}
