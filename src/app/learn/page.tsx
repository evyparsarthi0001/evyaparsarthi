import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Wrench } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { TrackGrid } from "@/components/TrackGrid";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { tracks } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Free Seller Learning Hub",
  description: "Free step-by-step guides for new online sellers: Amazon, Flipkart, Myntra and Meesho basics, GST for sellers, and ads and growth.",
};

const path = [
  { step: "1", title: "Learn your marketplace", text: "Start with Amazon, Flipkart, Myntra or Meesho basics.", href: "#tracks", tone: "bg-blue-50 text-blue-700" },
  { step: "2", title: "Sort out GST", text: "Understand GST and the registrations a seller may need.", href: "/learn/gst-for-sellers", tone: "bg-emerald-50 text-emerald-700" },
  { step: "3", title: "Grow with ads", text: "Once you are listed, learn ads, keywords and reports.", href: "/learn/ads-and-growth", tone: "bg-violet-50 text-violet-700" },
];

export default function LearnPage() {
  return (
    <>
      <PageHero eyebrow="Free learning hub · सीखें" title="Learn to sell online, step by step" sub="Simple guides for new sellers, with Hindi tips along the way. Free, no sign-up. Track your progress as you go." />

      <section className="container-x relative z-10 -mt-10">
        <ol className="grid gap-4 md:grid-cols-3">
          {path.map((p, i) => (
            <li key={p.step}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link href={p.href} className="card card-hover flex h-full gap-4 p-5 shadow-lg">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-extrabold ${p.tone}`}>{p.step}</span>
                  <span><strong className="block text-navy">{p.title}</strong><span className="text-sm text-muted">{p.text}</span></span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="tracks" className="scroll-mt-32 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Learning tracks" title="Pick a track and start" sub="Each track has short lessons you can finish in a few minutes. New? Start with your marketplace, then read the GST track." />
          <TrackGrid tracks={tracks} />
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
