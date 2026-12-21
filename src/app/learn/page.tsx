import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Wrench } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { tracks } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Free Seller Learning Hub",
  description: "Free step-by-step guides for new online sellers: Amazon, Flipkart, Myntra and Meesho basics, GST for sellers, and ads and growth.",
};

export default function LearnPage() {
  return (
    <>
      <PageHero eyebrow="Free learning hub · सीखें" title="Learn to sell online, step by step" sub="Simple guides for new sellers, with Hindi tips along the way. Free, no sign-up. Track your progress as you go." />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Learning tracks" title="Pick a track and start" sub="Each track has short lessons you can finish in a few minutes. New? Start with your marketplace, then read the GST track." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 0.07}>
                <Link href={`/learn/${t.slug}`} className="card card-hover group flex h-full flex-col p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl text-lg font-extrabold" style={{ background: t.bg, color: t.color }}><BookOpen className="h-6 w-6" /></span>
                  <p className="mt-4 text-xs font-extrabold tracking-wider uppercase" style={{ color: t.color }}>{t.level}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-navy">{t.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] text-muted">{t.short}</p>
                  <span className="mt-4 flex items-center justify-between text-sm font-bold text-brand">
                    <span>{t.lessons.length} lessons</span>
                    <span className="inline-flex items-center gap-1.5">Start learning <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Practise" title="Put it to work" />
          <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
            <Link href="/calculators" className="card card-hover flex items-center gap-4 p-6"><Calculator className="h-8 w-8 text-accent-dark" /><span><strong className="block text-navy">Profit calculators</strong><span className="text-sm text-muted">Test your price, fees and ads</span></span></Link>
            <Link href="/tools" className="card card-hover flex items-center gap-4 p-6"><Wrench className="h-8 w-8 text-brand" /><span><strong className="block text-navy">Seller tools</strong><span className="text-sm text-muted">Fix images, PDFs and labels</span></span></Link>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted">These guides are general information. Marketplace rules, fees and policies change often, so always confirm the latest details in your seller panel. GST content is not tax advice.</p>
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner title="Rather have an expert do it for you?" sub="Our team can launch and manage your account while you focus on your product." /></section>
    </>
  );
}
