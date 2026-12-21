import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { PostCard } from "@/components/BlogList";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { formatDate, postBySlug, posts, readMinutes } from "@/lib/blog";
import { waLink } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const related = posts.filter((x) => x.slug !== p.slug && x.category === p.category).concat(posts.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    author: { "@type": "Organization", name: "E Vyapar Sarthi" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={p.category} title={p.title} sub={p.excerpt}>
        <p className="mt-5 flex items-center gap-2 text-sm text-blue-200"><Clock className="h-4 w-4" />{readMinutes(p)} min read · {formatDate(p.date)}</p>
      </PageHero>

      <article className="container-x max-w-3xl py-16">
        <Link href="/blog" className="mb-8 inline-flex items-center gap-1.5 text-sm font-bold text-brand"><ArrowLeft className="h-4 w-4" /> All articles</Link>
        {p.blocks.map((b) => (
          <section key={b.h} className="mb-9">
            <h2 className="mb-3 text-2xl font-extrabold text-navy">{b.h}</h2>
            {b.p?.map((t) => <p key={t} className="mb-3 text-[17px] leading-relaxed text-muted">{t}</p>)}
            {b.ul && (
              <ul className="list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-muted marker:text-brand">
                {b.ul.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </section>
        ))}

        <div className="mt-12 rounded-3xl bg-navy p-8 text-white">
          <h2 className="text-xl font-extrabold">Want an expert to look at your account?</h2>
          <p className="mt-2 text-blue-100">Get a free audit of your listings, ads and operations.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/contact-us" className="btn btn-accent">Book free audit</Link>
            <a href={waLink(`Hi, I read "${p.title}" and want help with my seller account.`)} target="_blank" rel="noopener" className="btn btn-ghost-light">Chat on WhatsApp</a>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted">This article is general information, not legal or tax advice. Marketplace fees and policies change, so check the latest rules before you decide.</p>
      </article>

      <section className="bg-paper py-16">
        <div className="container-x">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-navy">Keep reading</h2>
          <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <PostCard key={r.slug} p={r} />)}</div>
        </div>
      </section>
      <section className="container-x py-20"><CtaBanner /></section>
    </>
  );
}
