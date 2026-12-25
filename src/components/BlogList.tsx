"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock, FileText, Package, Search, Shirt, ShoppingBag, ShoppingCart, TrendingUp, type LucideIcon } from "lucide-react";
import { MarketLogo } from "@/components/MarketLogo";
import { categories, formatDate, posts, readMinutes, type Post } from "@/lib/blog";

const tone: Record<Post["category"], { ink: string; tile: string; btn: string; glow: string; icon: LucideIcon }> = {
  Amazon: { ink: "text-orange-700", tile: "from-orange-500 to-orange-700 shadow-[8px_10px_0_#ffedd5]", btn: "bg-orange-700 shadow-[0_4px_0_#7c2d12]", glow: "shadow-[0_22px_34px_-16px_rgba(194,65,12,0.45)]", icon: ShoppingBag },
  Flipkart: { ink: "text-blue-700", tile: "from-blue-400 to-blue-700 shadow-[8px_10px_0_#dbeafe]", btn: "bg-blue-700 shadow-[0_4px_0_#1e3a8a]", glow: "shadow-[0_22px_34px_-16px_rgba(29,78,216,0.45)]", icon: ShoppingCart },
  Myntra: { ink: "text-pink-700", tile: "from-pink-400 to-pink-700 shadow-[8px_10px_0_#fce7f3]", btn: "bg-pink-700 shadow-[0_4px_0_#831843]", glow: "shadow-[0_22px_34px_-16px_rgba(190,24,93,0.45)]", icon: Shirt },
  Meesho: { ink: "text-purple-700", tile: "from-purple-400 to-purple-700 shadow-[8px_10px_0_#f3e8ff]", btn: "bg-purple-700 shadow-[0_4px_0_#581c87]", glow: "shadow-[0_22px_34px_-16px_rgba(126,34,206,0.45)]", icon: Package },
  "GST and registration": { ink: "text-emerald-700", tile: "from-emerald-500 to-emerald-800 shadow-[8px_10px_0_#d1fae5]", btn: "bg-emerald-700 shadow-[0_4px_0_#064e3b]", glow: "shadow-[0_22px_34px_-16px_rgba(4,120,87,0.45)]", icon: FileText },
  "Ads and growth": { ink: "text-amber-800", tile: "from-amber-600 to-amber-800 shadow-[8px_10px_0_#fef3c7]", btn: "bg-amber-800 shadow-[0_4px_0_#78350f]", glow: "shadow-[0_22px_34px_-16px_rgba(146,64,14,0.45)]", icon: TrendingUp },
};

export function PostCard({ p }: { p: Post }) {
  const t = tone[p.category];
  return (
    <Link href={`/blog/${p.slug}`} className={`group flex h-full flex-col items-center rounded-3xl bg-white p-6 text-center transition hover:-translate-y-1 ${t.glow}`}>
      <span aria-hidden className={`mt-1 mb-5 grid h-16 w-16 -rotate-8 place-items-center rounded-2xl bg-gradient-to-br text-white transition group-hover:rotate-0 ${t.tile}`}><t.icon className="h-8 w-8" /></span>
      <span className={`text-xs font-extrabold tracking-wider uppercase ${t.ink}`}>{p.category}</span>
      {["Amazon", "Flipkart", "Myntra", "Meesho"].includes(p.category) && <span className="mt-1"><MarketLogo name={p.category} size="sm" decorative /></span>}
      <h3 className="mt-2 text-lg leading-snug font-extrabold text-navy">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>
      <span className="mt-4 flex items-center gap-1.5 text-xs font-bold text-muted"><Clock className="h-3.5 w-3.5" />{readMinutes(p)} min read · {formatDate(p.date)}</span>
      <span className={`btn mt-5 w-full text-sm text-white ${t.btn}`}>Read the guide <ArrowRight className="h-4 w-4" /></span>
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
