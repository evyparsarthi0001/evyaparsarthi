import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LessonList } from "@/components/LessonList";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { trackBySlug, tracks } from "@/lib/learn";

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = trackBySlug(slug);
  if (!t) return {};
  return { title: `${t.title} (Free course)`, description: t.intro };
}

export default async function TrackPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const t = trackBySlug(slug);
  if (!t) notFound();
  const next = tracks[(tracks.findIndex((x) => x.slug === t.slug) + 1) % tracks.length];
  return (
    <>
      <PageHero eyebrow={`Free course · ${t.level}`} title={t.title} sub={t.intro} />
      <section className="py-14">
        <div className="container-x max-w-3xl">
          <Link href="/learn" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand"><ArrowLeft className="h-4 w-4" /> All tracks</Link>
          <LessonList slug={t.slug} lessons={t.lessons} color={t.color} bg={t.bg} />
          <p className="mt-8 text-xs text-muted">General information only. Rules and fees change, so confirm current details in your seller panel. GST content is not tax advice.</p>
          <Link href={`/learn/${next.slug}`} className="card card-hover mt-8 flex items-center justify-between gap-4 p-5" style={{ background: next.bg }}>
            <span><span className="block text-xs font-bold tracking-wider text-muted uppercase">Next track</span><strong className="text-navy">{next.title}</strong></span>
            <ArrowRight className="h-5 w-5" style={{ color: next.color }} />
          </Link>
        </div>
      </section>
      <section className="container-x pb-20"><CtaBanner title="Want us to handle this for you?" sub="Learn the basics here, and let our team do the daily work." /></section>
    </>
  );
}
