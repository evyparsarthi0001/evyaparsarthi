import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ecommerce Growth Blog",
  description: "Guides for Amazon, Flipkart, Myntra and Meesho sellers: registration, listings, ads, returns, GST and account health.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Insights and playbooks for online sellers" sub="Practical guides on selling, advertising and staying compliant on Amazon, Flipkart, Myntra and Meesho." />
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Latest articles" title="Learn how to sell better" />
          <BlogList />
        </div>
      </section>
      <section className="container-x pb-20"><CtaBanner title="Want help applying these ideas?" sub="Get a free audit of your seller account." /></section>
    </>
  );
}
