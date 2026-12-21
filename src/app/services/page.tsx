import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Calculator, Wrench } from "lucide-react";
import { Faq, Reveal } from "@/components/interactive";
import { CoreServices, CtaBanner, MarketplaceGrid, PricingPlans, ProcessTimeline } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { faqs, marketplaces } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ecommerce Account Management Services",
  description: "Account management, cataloguing, ads, creatives, brand stores and reporting for Amazon, Flipkart, Myntra and Meesho sellers.",
};

const groups = [
  {
    id: "operations",
    title: "Account and operations management",
    text: "Your accounts kept healthy, compliant and running every day.",
    items: ["Seller registration and verification", "Order processing and dispatch tracking", "Returns, RTO and claims", "Inventory and stock planning", "Account health and policy issues", "Suspension appeals and plans of action", "Payment reconciliation", "Pricing and Buy Box monitoring"],
  },
  {
    id: "listing",
    title: "Cataloguing and listing SEO",
    text: "Listings that rank in search and turn visitors into buyers.",
    items: ["Keyword research for your category", "SEO titles, bullet points and descriptions", "Single and bulk uploads", "Variation and size chart setup", "Suppressed and error listing fixes", "Category and brand approvals"],
  },
  {
    id: "ads",
    title: "Advertising and PPC",
    text: "Ad budgets spent on what actually brings profitable orders.",
    items: ["Sponsored product and brand campaigns", "ACoS and ROAS optimisation", "Budget planning and bid management", "Sale-event and festival campaigns", "Coupons, deals and promotions", "Weekly ad performance reports"],
  },
  {
    id: "creative",
    title: "Creative and brand building",
    text: "A brand presence that looks premium and builds trust.",
    items: ["Product photography support", "Infographics and lifestyle images", "A+ content", "Brand store design", "Listing videos", "Brand Registry and trademark help"],
  },
];

const onboarding = [
  { slug: "amazon", title: "Amazon seller account launch", text: "Registration, verification, brand registry guidance and your first listings." },
  { slug: "flipkart", title: "Flipkart seller onboarding", text: "Seller Hub setup, category approvals and a ready catalogue." },
  { slug: "myntra", title: "Myntra brand onboarding", text: "Readiness check, application papers and catalogue preparation." },
  { slug: "meesho", title: "Meesho supplier launch", text: "Supplier registration, bulk catalogue and a profit-based pricing sheet." },
];

const problems = [
  { t: "Listings that nobody finds", d: "Weak titles, missing keywords and poor images mean shoppers never see your product." },
  { t: "Ad money that leaks", d: "Ads run without a plan spend more than they earn and eat your margin." },
  { t: "Ignored account health", d: "Missed policy notices and late shipping can lead to warnings or a suspended account." },
  { t: "Returns and lost claims", d: "High returns and unclaimed marketplace losses quietly reduce your profit." },
  { t: "Paperwork and payment gaps", d: "GST, registrations and payment mismatches slow growth and cause stress." },
];

const expertise = [
  { slug: "amazon", text: "Search ranking, sponsored ads, Buy Box and brand tools reward careful keyword and pricing work." },
  { slug: "flipkart", text: "Seller Hub rules, listing quality and sale events need their own plan and calendar." },
  { slug: "myntra", text: "A fashion-first platform where brand approval, images and size charts carry the most weight." },
  { slug: "meesho", text: "A price-led, zero-commission style marketplace where shipping weight and returns decide your profit." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Ecommerce account management services in India"
        sub="Expert, done-for-you management for Amazon, Flipkart, Myntra and Meesho sellers, from your first listing to your best sales month."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact-us" className="btn btn-accent">Get free audit</Link>
          <Link href="/#pricing" className="btn btn-ghost-light">See pricing</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Overview" title="Six services, one growth system" />
          <CoreServices />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x space-y-6">
          <SectionHeading eyebrow="In detail" title="What's included" />
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={0.05}>
              <article id={g.id} className="card grid scroll-mt-32 gap-6 p-8 lg:grid-cols-[1fr_1.6fr]">
                <div>
                  <span className="text-sm font-extrabold text-accent-dark">0{i + 1}</span>
                  <h2 className="mt-1 text-2xl font-extrabold text-navy">{g.title}</h2>
                  <p className="mt-2 text-muted">{g.text}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {g.items.map((x) => (
                    <li key={x} className="flex items-start gap-2 text-[15px]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />{x}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Marketplaces" title="Choose your marketplace" />
          <MarketplaceGrid />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Seller onboarding" title="Launch on a new marketplace the right way" sub="Starting out, or adding another platform? We take you from paperwork to first listings." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {onboarding.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.06}>
                <Link href={`/marketplaces/${o.slug}`} className="card card-hover group flex h-full flex-col p-6">
                  <h3 className="text-lg font-extrabold text-navy">{o.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] text-muted">{o.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">The basics</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy">What is ecommerce account management, and why does it matter?</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">Selling online is more than uploading products. Each marketplace needs daily care: listings, stock, orders, returns, ads, payments and policy notices. Account management means a dedicated team handles all of this for you.</p>
            <p className="mt-4 leading-relaxed text-muted">The result is a healthier account, better search visibility and more of each sale kept as profit, while you focus on your product and your customers.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Common blockers</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy">5 problems that stop Indian sellers from scaling</h2>
            <ol className="mt-5 space-y-4">
              {problems.map((p, i) => (
                <li key={p.t} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold text-navy">{i + 1}</span>
                  <span><strong className="block text-navy">{p.t}</strong><span className="text-[15px] text-muted">{p.d}</span></span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Process" title="How we work" />
          <ProcessTimeline />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Pricing" title="Simple, transparent pricing" />
          <PricingPlans />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Expertise" title="Marketplace-specific knowledge matters" sub="The same plan doesn't work everywhere. Each platform has its own rules, so we plan for each one." />
          <div className="grid gap-5 md:grid-cols-2">
            {expertise.map((e, i) => {
              const m = marketplaces.find((x) => x.slug === e.slug)!;
              return (
                <Reveal key={e.slug} delay={i * 0.06}>
                  <Link href={`/marketplaces/${m.slug}`} className="card card-hover flex h-full gap-4 p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl font-extrabold" style={{ background: m.bg, color: m.color }}>{m.name[0]}</span>
                    <span><strong className="block text-lg text-navy">{m.name}</strong><span className="text-[15px] text-muted">{e.text}</span></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Faq items={faqs.slice(0, 6)} />
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Free tools" title="Free tools for Indian ecommerce sellers" />
          <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
            <Link href="/tools" className="card card-hover flex items-center gap-4 p-6"><Wrench className="h-8 w-8 text-brand" /><span><strong className="block text-navy">Seller tools</strong><span className="text-sm text-muted">Image, PDF and shipping label tools</span></span></Link>
            <Link href="/calculators" className="card card-hover flex items-center gap-4 p-6"><Calculator className="h-8 w-8 text-accent-dark" /><span><strong className="block text-navy">Profit calculators</strong><span className="text-sm text-muted">Fees, profit and ACoS</span></span></Link>
          </div>
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner /></section>
    </>
  );
}
