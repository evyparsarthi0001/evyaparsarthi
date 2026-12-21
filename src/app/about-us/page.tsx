import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Eye, HeartHandshake, MapPin, MessageCircle, Phone, ShieldCheck, Target, Users } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { CtaBanner, MarketplaceGrid, ProcessTimeline, StatsRow } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet E Vyapar Sarthi: the team that manages seller accounts on Amazon, Flipkart, Myntra and Meesho.",
};

const values = [
  { icon: Target, title: "Our mission", text: "Help every Indian seller, from a home business to a growing brand, sell confidently and profitably online." },
  { icon: Eye, title: "Our vision", text: "To be the most trusted sarthi for online sellers on India's top marketplaces." },
  { icon: HeartHandshake, title: "Our promise", text: "Honest advice, transparent reports and work done on time. Your account always stays yours." },
];

const whyUs = [
  { icon: Users, title: "One team for everything", text: "Account management, listings, creatives and GST or registrations, handled together." },
  { icon: ShieldCheck, title: "Honest and transparent", text: "Clear plans, clear reports and no hidden promises. Your account always stays yours." },
  { icon: Target, title: "Four marketplaces, deep focus", text: "Amazon, Flipkart, Myntra and Meesho only, so we know each one well." },
  { icon: MessageCircle, title: "Hindi and English support", text: "Talk to us in the language you are comfortable with, on call or WhatsApp." },
];

const founders = [
  {
    name: "Shane Waris",
    role: "Co-founder, Client Relations and Compliance",
    photo: "/team/shane-waris.jpg",
    bio: "With more than five years of experience in business compliance, Shane has managed GST, registrations and regulatory paperwork for family-owned and independent businesses. Working closely with legal and tax professionals, he saw that sellers need compliance support and account management from one trusted partner. That conviction led him to establish E Vyapar Sarthi. Shane is the first point of contact for every client, guiding each seller through onboarding, GST and business registrations with clarity and care.",
  },
  {
    name: "Mohit Raj",
    role: "Co-founder, Listings and Creative",
    photo: "/team/mohit-raj.jpg",
    bio: "Mohit is a digital content professional with four years of experience in cinematography, video editing and social media management. He has led the content strategy, creative direction and day-to-day execution for multiple companies, and tracked their performance to improve results. At E Vyapar Sarthi, Mohit leads product listings and catalogue work, along with photography, video and graphics. He makes every product look its best, so your listings earn attention and turn visitors into customers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Your sarthi for online selling" sub="In the Mahabharata, the sarthi guided the chariot through battle. We do the same for your business: steering it through the rules, competition and daily work of selling online." />

      <section className="py-20">
        <div className="container-x max-w-3xl text-center">
          <span className="eyebrow">Who we are</span>
          <h2 className="mt-4 text-3xl font-extrabold text-navy">Built for online sellers</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            We chose to focus on just four marketplaces, Amazon, Flipkart, Myntra and Meesho, so that our team can know each one deeply instead of spreading thin. Alongside account management, our business desk handles GST, registrations and tax filing, so sellers get everything from one trusted team.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy">Why we started E Vyapar Sarthi</h2>
            <p className="mt-5 leading-relaxed text-muted">We saw the same problem again and again. Sellers had to go to one person for GST and registrations, another for listings and photos, and a third to keep the account running. Things fell through the gaps.</p>
            <p className="mt-4 leading-relaxed text-muted">So we built one team that covers all of it: compliance, creative work and daily account operations. We are a young company, and we work hard to earn trust one seller at a time.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="card h-full p-6">
                  <w.icon className="h-7 w-7 text-brand" />
                  <h3 className="mt-3 font-extrabold text-navy">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] text-muted">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <v.icon className="h-8 w-8 text-accent-dark" />
                  <h3 className="mt-4 text-lg font-extrabold text-navy">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12"><StatsRow /></div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="Our 4-step growth process" />
          <ProcessTimeline />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our team" title="Meet the founders" sub="The people behind E Vyapar Sarthi." />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.08}>
                <article className="card flex h-full flex-col overflow-hidden">
                  <Image src={f.photo} alt={`${f.name}, ${f.role}`} width={640} height={800} className="aspect-[4/5] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold text-navy">{f.name}</h3>
                    <p className="mt-1 text-sm font-bold text-brand">{f.role}</p>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{f.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Marketplaces" title="Marketplaces we manage" />
          <MarketplaceGrid />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Visit or call" title="Our office and contact" />
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
            <div className="card p-6"><MapPin className="h-7 w-7 text-brand" /><h3 className="mt-3 font-extrabold text-navy">{site.legalName}</h3><p className="mt-1.5 text-[15px] text-muted">{site.address}</p></div>
            <div className="card p-6"><Clock className="h-7 w-7 text-brand" /><h3 className="mt-3 font-extrabold text-navy">Working hours</h3><p className="mt-1.5 text-[15px] text-muted">{site.hours}</p></div>
            <div className="card p-6"><Phone className="h-7 w-7 text-brand" /><h3 className="mt-3 font-extrabold text-navy">Talk to us</h3><p className="mt-1.5 text-[15px] text-muted"><a href={site.phoneHref} className="font-semibold hover:text-brand">{site.phoneDisplay}</a><br /><a href={waLink()} target="_blank" rel="noopener" className="font-semibold hover:text-brand">WhatsApp us</a></p></div>
          </div>
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner /></section>
    </>
  );
}
