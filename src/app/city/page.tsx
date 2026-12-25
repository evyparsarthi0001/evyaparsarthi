import type { Metadata } from "next";
import { CityGrid } from "@/components/CityGrid";
import { cityPhotos } from "@/lib/cityPhotos";
import { cities } from "@/lib/content";
import { Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { Globe2, Headphones, MessageCircle, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Ecommerce Account Management by City",
  description: "Amazon, Flipkart, Myntra and Meesho account management for sellers in Jaipur, Delhi, Mumbai, Surat and 36 more Indian cities.",
};

const why = [
  { tone: "bg-blue-50 text-blue-600", icon: Globe2, title: "All-India, fully online", text: "No office visits. We work with you by WhatsApp, phone and video calls." },
  { tone: "bg-orange-50 text-orange-600", icon: Users, title: "Tier-2 and tier-3 friendly", text: "Plans and support built for growing sellers, not only big brands." },
  { tone: "bg-emerald-50 text-emerald-600", icon: MessageCircle, title: "Hindi and English", text: "Talk to us in the language you're most comfortable with." },
  { tone: "bg-violet-50 text-violet-600", icon: Headphones, title: "One dedicated manager", text: "A single contact who knows your accounts and your products." },
];

export default function CityIndex() {
  return (
    <>
      <PageHero eyebrow="Cities we serve" title="Ecommerce account management services across India" sub="Pick your city to see how we help sellers there on Amazon, Flipkart, Myntra and Meesho." />
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Choose your city" title="Find your city" />
          <CityGrid />
          <details className="mt-10 text-xs text-muted">
            <summary className="cursor-pointer font-bold">Photo credits</summary>
            <p className="mt-2">Photos from Wikimedia Commons, resized and cropped.</p>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {cities.map(({ slug, name }) => {
                const p = cityPhotos[slug];
                return (
                  <li key={slug}>
                    {name}: <a href={p.source} target="_blank" rel="noopener" className="underline">{p.author}</a>,{" "}
                    <a href={p.licenseUrl} target="_blank" rel="noopener license" className="underline">{p.license}</a>
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
      </section>
      <section className="bg-gradient-to-b from-white via-brand-soft/50 to-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Why us" title="Why sellers across India choose E Vyapar Sarthi" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="card h-full p-6">
                  <span className={`grid h-12 w-12 place-items-center icon-tile rounded-full ${w.tone}`}><w.icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-extrabold text-navy">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x py-20"><CtaBanner /></section>
    </>
  );
}
