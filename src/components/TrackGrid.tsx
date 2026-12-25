"use client";

import { WhatsAppIcon } from "./ui";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Receipt, Shirt, ShoppingBag, ShoppingCart, Store, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/interactive";
import { waLink } from "@/lib/site";
import type { Track } from "@/lib/learn";

const icons: Record<string, typeof Store> = {
  "amazon-basics": ShoppingCart,
  "flipkart-basics": ShoppingBag,
  "myntra-basics": Shirt,
  "meesho-basics": Store,
  "gst-for-sellers": Receipt,
  "ads-and-growth": TrendingUp,
};

export function TrackGrid({ tracks }: { tracks: Track[] }) {
  const [done, setDone] = useState<Record<string, number>>({});

  // LessonList saves completed lessons in this browser under evs-learn-<slug>
  useEffect(() => {
    const next: Record<string, number> = {};
    for (const t of tracks) {
      try {
        next[t.slug] = JSON.parse(localStorage.getItem(`evs-learn-${t.slug}`) ?? "[]").length;
      } catch { /* storage may be blocked */ }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDone(next);
  }, [tracks]);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {tracks.map((t, i) => {
        const Icon = icons[t.slug] ?? Store;
        const n = Math.min(done[t.slug] ?? 0, t.lessons.length);
        return (
          <Reveal key={t.slug} delay={(i % 3) * 0.07} className="h-full">
            <Link href={`/learn/${t.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
              <div className="flex items-center justify-between p-6" style={{ background: t.bg }}>
                <span className="grid h-12 w-12 place-items-center icon-tile rounded-xl bg-white shadow-sm" style={{ color: t.color }}><Icon className="h-6 w-6" /></span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy">{t.level}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold text-navy">{t.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{t.short}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {t.lessons.slice(0, 3).map((l) => (
                    <li key={l.title} className="flex items-start gap-2 text-sm text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: t.color }} />{l.title}</li>
                  ))}
                </ul>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-paper">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(n / t.lessons.length) * 100}%`, background: t.color }} />
                </div>
                <span className="mt-3 flex items-center justify-between text-sm font-bold text-brand">
                  <span>{n > 0 ? `${n} of ${t.lessons.length} done` : `${t.lessons.length} lessons`}</span>
                  <span className="inline-flex items-center gap-1.5">{n === 0 ? "Start learning" : n === t.lessons.length ? "Review" : "Continue"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
      <Reveal delay={0.14} className="h-full">
        <a href={waLink("Hi, I'm a new seller and not sure where to start learning.")} target="_blank" rel="noopener" className="card-hover flex h-full flex-col justify-center rounded-[18px] bg-gradient-to-br from-navy to-navy-2 p-8 text-white transition">
          <WhatsAppIcon className="h-10 w-10 text-whatsapp" />
          <h3 className="mt-4 text-xl font-extrabold">Not sure where to start?</h3>
          <p className="mt-2 text-[15px] text-blue-100">Message us on WhatsApp and we will point you to the right track.</p>
          <span className="btn btn-accent mt-6 self-start text-sm">Ask on WhatsApp</span>
        </a>
      </Reveal>
    </div>
  );
}
