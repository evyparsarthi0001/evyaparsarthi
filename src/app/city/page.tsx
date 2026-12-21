import type { Metadata } from "next";
import { CityGrid } from "@/components/CityGrid";
import { Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { Globe2, Headphones, MessageCircle, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Ecommerce Account Management by City",
  description: "Amazon, Flipkart, Myntra and Meesho account management for sellers in Jaipur, Delhi, Mumbai, Surat and 36 more Indian cities.",
};

const why = [
  { icon: Globe2, title: "All-India, fully online", text: "No office visits. We work with you by WhatsApp, phone and video calls." },
  { icon: Users, title: "Tier-2 and tier-3 friendly", text: "Plans and support built for growing sellers, not only big brands." },
  { icon: MessageCircle, title: "Hindi and English", text: "Talk to us in the language you're most comfortable with." },
  { icon: Headphones, title: "One dedicated manager", text: "A single contact who knows your accounts and your products." },
];

export default function CityIndex() {
  return (
    <>
      <PageHero eyebrow="Cities we serve" title="Ecommerce account management services across India" sub="Pick your city to see how we help sellers there on Amazon, Flipkart, Myntra and Meesho." />
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Choose your city" title="Find your city" />
          <CityGrid />
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Why us" title="Why sellers across India choose E Vyapar Sarthi" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="card h-full p-6">
                  <w.icon className="h-8 w-8 text-accent-dark" />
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
