import type { Metadata } from "next";
import { AcosCalculator, ProfitCalculator } from "@/components/Calculators";
import { Faq } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free Seller Fee and Profit Calculators",
  description: "Work out your profit per order on Amazon, Flipkart, Myntra and Meesho, find the right selling price, and check your ACoS and ROAS.",
};

const faqs = [
  { q: "Are the default fees the real marketplace fees?", a: "No. They are example numbers only. Marketplace fees depend on category, price and time, so enter the rates from your own seller panel or rate card." },
  { q: "How is profit calculated?", a: "Profit is your sale value without GST, minus product and packaging cost, marketplace fees (with GST on fees), ad spend and the expected loss from returns." },
  { q: "What is break-even ACoS?", a: "It is the highest ACoS you can run on an order before it stops making money. Keep your actual ACoS below it." },
  { q: "Why include returns?", a: "Returns are a hidden cost. Multiplying your return rate by what each return costs you shows the real profit per order." },
];

export default function CalculatorsPage() {
  return (
    <>
      <PageHero eyebrow="Free tools" title="Free ecommerce profit and fee calculators" sub="See what you really earn on each order on Amazon, Flipkart, Myntra and Meesho, and the price you need to hit your target margin." />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Calculator 1" title="Profit per order" sub="Fill in your price, costs and marketplace fees. Results update as you type." />
          <ProfitCalculator />
          <p className="mt-6 text-center text-xs text-muted">Estimates only. This tool doesn't include every charge (such as storage, special category fees or TCS and TDS), and isn't tax advice.</p>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x max-w-5xl">
          <SectionHeading eyebrow="Calculator 2" title="ACoS and ROAS" sub="Check whether your ads are making or losing money." />
          <AcosCalculator />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="About these calculators" />
          <Faq items={faqs} columns={1} />
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title="Fees eating your margin?" sub="Send us your numbers and we'll show you where you're losing money." /></section>
    </>
  );
}
