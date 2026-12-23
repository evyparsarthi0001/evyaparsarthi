import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata: Metadata = {
  title: "Free Seller Tools",
  description: "Free browser tools for Amazon, Flipkart, Myntra and Meesho sellers: image resizer, image checker, PDF merge and split, and shipping label cropper.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHero eyebrow="Free tools" title="Free tools for online sellers" sub="Resize product photos, check images, and fix PDFs and shipping labels. No sign-up, and your files never leave your device." />

      <section className="py-16">
        <div className="container-x">
          <div className="mx-auto mb-8 flex max-w-2xl items-center justify-center gap-2.5 rounded-xl bg-emerald-50 p-3.5 text-sm font-semibold text-navy">
            <ShieldCheck className="h-5 w-5 shrink-0 text-success" />
            Everything runs in your browser. Nothing is uploaded to our servers.
          </div>

          <ToolGrid />
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title="Want us to handle it for you?" sub="Tools help with one task. Our team manages your whole marketplace account." /></section>
    </>
  );
}
