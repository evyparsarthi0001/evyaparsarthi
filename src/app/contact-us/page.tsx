import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PostCard } from "@/components/BlogList";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { PageHero, WhatsAppIcon } from "@/components/ui";
import { posts } from "@/lib/blog";
import { faqs, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free seller account audit. Contact E Vyapar Sarthi on WhatsApp, phone or email.",
};

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "WhatsApp / call", value: site.phoneDisplay, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Working hours", value: site.hours },
    { icon: MapPin, label: "Office", value: `${site.address} (serving sellers across India)` },
  ];
  return (
    <>
      <PageHero eyebrow="Contact us · संपर्क करें" title="Get your free account audit" sub="Tell us about your business and we'll reply on WhatsApp with clear next steps." />
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-navy">Reach us directly</h2>
            <ul className="mt-6 space-y-4">
              {items.map((it) => (
                <li key={it.label} className="card flex items-start gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><it.icon className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-sm text-muted">{it.label}</span>
                    {it.href ? <a href={it.href} className="font-bold text-navy hover:text-brand">{it.value}</a> : <span className="font-bold text-navy">{it.value}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa mt-6 w-full py-4 text-base"><WhatsAppIcon /> Chat on WhatsApp now</a>
          </Reveal>
          <Reveal delay={0.1}><LeadForm /></Reveal>
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">Before you contact us</h2>
          <Faq items={faqs.slice(0, 4)} />
        </div>
      </section>
      <section className="py-20">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">From the blog</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
