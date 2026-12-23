"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock, Search } from "lucide-react";
import { MarketLogo } from "@/components/MarketLogo";
import { categories, formatDate, posts, readMinutes, type Post } from "@/lib/blog";

const tone: Record<Post["category"], string> = {
  Amazon: "bg-orange-50 text-orange-700",
  Flipkart: "bg-blue-50 text-blue-700",
  Myntra: "bg-pink-50 text-pink-700",
  Meesho: "bg-purple-50 text-purple-700",
  "GST and registration": "bg-green-50 text-green-700",
  "Ads and growth": "bg-yellow-50 text-yellow-800",
};

export function PostCard({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <span className={`flex h-20 items-center justify-between px-6 ${tone[p.category]}`}>
        <span className="text-xs font-extrabold tracking-wider uppercase">{p.category}</span>
        {["Amazon", "Flipkart", "Myntra", "Meesho"].includes(p.category) && <span className="rounded-xl bg-white px-2 py-1"><MarketLogo name={p.category} size="sm" decorative /></span>}
      </span>
      <span className="flex flex-1 flex-col p-6">
      <h3 className="text-lg leading-snug font-extrabold text-navy group-hover:text-brand">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>
      <div className="mt-5 flex items-center justify-between text-xs text-muted">
        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{readMinutes(p)} min read · {formatDate(p.date)}</span>
        <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
      </div>
      </span>
    </Link>
  );
}

export function BlogList() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");
  const list = posts
    .filter((p) => cat === "All" || p.category === cat)
    .filter((p) => `${p.title} ${p.excerpt}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-5">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="w-full rounded-full border border-line bg-white py-3.5 pr-4 pl-12 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </div>
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by topic">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${cat === c ? "bg-navy text-white" : "border border-line bg-white text-ink hover:border-brand hover:text-brand"}`}>{c}</button>
          ))}
        </div>
      </div>
      {list.length === 0 ? (
        <p className="text-center text-muted">No articles match your search yet.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PostCard key={p.slug} p={p} />)}
        </div>
      )}
    </div>
  );
}
