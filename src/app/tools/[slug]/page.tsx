import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { ImageChecker, ImageTool } from "@/components/tools/ImageTools";
import { LabelCrop, PdfMerge, PdfSplit } from "@/components/tools/PdfTools";
import { toolBySlug, tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = toolBySlug(slug);
  if (!t) return {};
  return { title: `${t.title} (Free)`, description: t.intro };
}

const views: Record<string, React.ReactNode> = {
  "image-tool": <ImageTool />,
  "marketplace-image-checker": <ImageChecker />,
  "pdf-merge": <PdfMerge />,
  "pdf-split": <PdfSplit />,
  "label-crop": <LabelCrop />,
};

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const { slug } = await params;
  const t = toolBySlug(slug);
  if (!t) notFound();
  return (
    <>
      <PageHero eyebrow={t.group} title={t.title} sub={t.intro} />
      <section className="py-14">
        <div className="container-x">
          <Link href="/tools" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand"><ArrowLeft className="h-4 w-4" /> All tools</Link>
          {views[t.slug]}
          <div className="mt-12 rounded-2xl bg-paper p-6">
            <p className="mb-3 flex items-center gap-2 font-extrabold text-navy"><Lightbulb className="h-5 w-5 text-accent-dark" /> Tips</p>
            <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-ink">
              {t.tips.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="container-x pb-20"><CtaBanner title="Need help with your marketplace account?" sub="Our team handles listings, ads, orders and compliance so you can focus on the product." /></section>
    </>
  );
}
