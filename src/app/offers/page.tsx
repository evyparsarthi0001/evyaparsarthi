import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { marketplaces, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Launch Offers for New Sellers",
  description: "Launch support for new sellers on Amazon, Flipkart, Myntra and Meesho, plus GST and registration bundles.",
};

/* EDIT HERE: add your real launch prices or discounts in the `deal` field.
   Leave it as "Ask for today's offer" until you decide. */
const launch = [
  { slug: "amazon", title: "Amazon launch support", time: "Setup in days, subject to Amazon verification", points: ["Seller account registration and verification help", "Brand Registry guidance", "First listings with SEO titles and images", "Fulfilment setup (FBA, Easy Ship or self-ship)"], deal: "Free setup and launch" },
  { slug: "flipkart", title: "Flipkart launch support", time: "Setup in days, subject to Flipkart approval", points: ["Seller Hub registration and approvals", "Category and brand approval help", "First listings with strong content", "Shipping and returns setup"], deal: "Free setup and launch" },
  { slug: "myntra", title: "Myntra onboarding support", time: "Timing depends on Myntra's approval", points: ["Brand and catalogue readiness check", "Application and document preparation", "Fashion catalogue and size chart setup", "Launch plan for your first styles"], deal: "Free setup and launch" },
  { slug: "meesho", title: "Meesho supplier launch", time: "Setup in days", points: ["Supplier registration (GST or Enrolment ID)", "Bulk catalogue creation", "Profit-based pricing sheet", "Dispatch and returns checklist"], deal: "Free setup and launch" },
] as const;

const bundle = [
  { name: "GST registration", price: "₹1,000" },
  { name: "MSME / Udyam registration", price: "₹500" },
  { name: "Trademark registration", price: "₹7,500" },
  { name: "GST return filing", price: "₹500" },
];

const faqs = [
  { q: "How do I claim an offer?", a: "Send your details with the form below or on WhatsApp. We'll confirm what's included and the exact price before you pay." },
  { q: "Are marketplace approvals guaranteed?", a: "No. Amazon, Flipkart, Myntra and Meesho make their own approval decisions. We prepare your application carefully to give it the best chance." },
  { q: "Do offers include marketplace fees or ad spend?", a: "No. Those are paid by you directly to the marketplace." },
  { q: "Can I add the Growth package to a launch offer?", a: "Yes. Most sellers start with free setup and listing, then add the Growth package (ad optimisation and a monthly report) for 1, 2 or 3 months." },
];

export default function OffersPage() {
  return (
    <>
      <PageHero eyebrow="Launch offers" title="Launch offers for new sellers" sub="Get expert help to open and launch your seller account on Amazon, Flipkart, Myntra or Meesho, and get your GST and registrations sorted too.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#claim" className="btn btn-accent">Claim your offer</a>
          <a href={waLink("Hi, I want to know about your launch offers.")} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> Ask on WhatsApp</a>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Marketplace launch" title="Pick your marketplace" sub="Account setup, launch and listing for up to 150 SKUs are free. Documents and approvals from you are needed to start." />
          <div className="grid gap-6 md:grid-cols-2">
            {launch.map((o, i) => {
              const m = marketplaces.find((x) => x.slug === o.slug)!;
              return (
                <Reveal key={o.slug} delay={(i % 2) * 0.08}>
                  <article className="card card-hover flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl text-xl font-extrabold" style={{ background: m.bg, color: m.color }}>{m.name[0]}</span>
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-extrabold text-accent-dark">Launch offer</span>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold text-navy">{o.title}</h3>
                    <p className="mt-1 text-sm text-muted">{o.time}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {o.points.map((x) => <li key={x} className="flex gap-2.5 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: m.color }} />{x}</li>)}
                    </ul>
                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                      <span className="font-extrabold text-navy">{o.deal}</span>
                      <a href={waLink(`Hi, I want the ${o.title} offer.`)} target="_blank" rel="noopener" className="btn btn-accent text-sm">Claim offer</a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">Business desk</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Get your paperwork ready, too</h2>
            <p className="mt-4 text-blue-100">Most marketplaces need GST and a few other registrations. Our business desk handles them online with fixed fees.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-3">
            {bundle.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.06}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm font-bold">{b.name}</p>
                  <p className="mt-2 text-2xl font-extrabold text-accent">{b.price}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="claim" className="scroll-mt-32 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading center={false} eyebrow="FAQ" title="Before you claim" />
            <Faq items={faqs} columns={1} />
          </div>
          <LeadForm title="Claim your launch offer" compact />
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner /></section>
    </>
  );
}
