"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calculator, Combine, Crop, ImageDown, ScanLine, Scissors, Search } from "lucide-react";
import { tools } from "@/lib/tools";
import { toolStyle } from "@/lib/toolStyle";

export const toolIcons: Record<string, typeof Crop> = {
  "image-tool": ImageDown,
  "marketplace-image-checker": ScanLine,
  "pdf-merge": Combine,
  "pdf-split": Scissors,
  "label-crop": Crop,
};

const items = [
  ...tools.map((t) => ({ href: `/tools/${t.slug}`, title: t.title, short: t.short, group: t.group as keyof typeof toolStyle, Icon: toolIcons[t.slug] ?? ImageDown })),
  { href: "/calculators", title: "Profit, fee and ACoS calculators", short: "Work out profit per order and the price you need for your target margin.", group: "Calculators" as const, Icon: Calculator },
];

const filters = ["All tools", "Image tools", "PDF tools", "Label tools", "Calculators"] as const;

export function ToolGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All tools");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = items.filter(
    (t) => (filter === "All tools" || t.group === filter) && `${t.title} ${t.short} ${t.group}`.toLowerCase().includes(q),
  );

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tools, for example PDF or label" aria-label="Search tools" className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-5 text-[15px] shadow-sm outline-none focus:border-brand" />
      </div>
      <div className="mt-5 mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter tools">
        {filters.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${filter !== f ? "border border-line bg-white text-ink hover:border-brand" : f === "All tools" ? "bg-navy text-white" : toolStyle[f].on}`}>
            {f !== "All tools" && <span className={`h-2 w-2 rounded-full ${toolStyle[f].dot}`} />}
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(({ href, title, short, group, Icon }) => {
          const s = toolStyle[group];
          return (
            <Link key={href} href={href} className="card card-hover group flex flex-col overflow-hidden">
              <div className={`flex items-center justify-between p-6 ${s.head}`}>
                <span className={`grid h-12 w-12 place-items-center icon-tile rounded-xl bg-white shadow-sm ${s.icon}`}><Icon className="h-6 w-6" /></span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy">{group}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-extrabold text-navy">{title}</h3>
                <p className="mt-1.5 flex-1 text-[15px] text-muted">{short}</p>
                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${s.link}`}>Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && (
        <p className="text-center text-muted" role="status">No tool matches that. <button onClick={() => { setQuery(""); setFilter("All tools"); }} className="font-bold text-brand underline">Show all tools</button></p>
      )}
    </div>
  );
}
