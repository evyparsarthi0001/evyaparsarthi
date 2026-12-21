import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, FileText, Image as ImageIcon, ScanLine, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Seller Tools",
  description: "Free browser tools for Amazon, Flipkart, Myntra and Meesho sellers: image resizer, image checker, PDF merge and split, and shipping label cropper.",
};

const icons: Record<string, React.ReactNode> = {
  "image-tool": <ImageIcon className="h-6 w-6" />,
  "marketplace-image-checker": <ScanLine className="h-6 w-6" />,
  "pdf-merge": <FileText className="h-6 w-6" />,
  "pdf-split": <FileText className="h-6 w-6" />,
  "label-crop": <ScanLine className="h-6 w-6" />,
};

export default function ToolsPage() {
  const groups = ["Image tools", "PDF tools", "Label tools"] as const;
  return (
    <>
      <PageHero eyebrow="Free tools" title="Free tools for online sellers" sub="Resize product photos, check images, and fix PDFs and shipping labels. No sign-up, and your files never leave your device." />

      <section className="py-16">
        <div className="container-x">
          <div className="mx-auto mb-12 flex max-w-2xl items-center justify-center gap-2.5 rounded-xl bg-brand-soft p-3.5 text-sm font-semibold text-navy">
            <ShieldCheck className="h-5 w-5 shrink-0 text-success" />
            Everything runs in your browser. Nothing is uploaded to our servers.
          </div>

          {groups.map((g) => (
            <div key={g} className="mb-12">
              <h2 className="mb-5 text-2xl font-extrabold text-navy">{g}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {tools.filter((t) => t.group === g).map((t) => (
                  <Link key={t.slug} href={`/tools/${t.slug}`} className="card card-hover group flex flex-col p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand">{icons[t.slug]}</span>
                    <h3 className="mt-4 text-lg font-extrabold text-navy">{t.title}</h3>
                    <p className="mt-1.5 flex-1 text-[15px] text-muted">{t.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">Open tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="mb-4">
            <h2 className="mb-5 text-2xl font-extrabold text-navy">Calculators</h2>
            <Link href="/calculators" className="card card-hover group flex max-w-md flex-col p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent-dark"><Calculator className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-extrabold text-navy">Profit, fee and ACoS calculators</h3>
              <p className="mt-1.5 text-[15px] text-muted">Work out profit per order and the price you need for your target margin.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">Open calculators <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title="Want us to handle it for you?" sub="Tools help with one task. Our team manages your whole marketplace account." /></section>
    </>
  );
}
