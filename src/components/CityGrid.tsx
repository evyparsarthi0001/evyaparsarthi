"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { CityPhoto } from "@/components/CityPhoto";
import { cities, cityPath } from "@/lib/content";

/* one soft colour per region */
const regions = {
  "North": { states: ["Chandigarh", "Delhi", "Haryana", "Jammu and Kashmir", "Uttar Pradesh"], dot: "bg-blue-400", on: "bg-blue-100 text-blue-900", icon: "bg-blue-50 text-blue-700", bar: "bg-blue-300" },
  "West and Central": { states: ["Gujarat", "Madhya Pradesh", "Maharashtra", "Rajasthan"], dot: "bg-orange-400", on: "bg-orange-100 text-orange-900", icon: "bg-orange-50 text-orange-700", bar: "bg-orange-300" },
  "South": { states: ["Andhra Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Telangana"], dot: "bg-emerald-400", on: "bg-emerald-100 text-emerald-900", icon: "bg-emerald-50 text-emerald-700", bar: "bg-emerald-300" },
  "East and North-East": { states: ["Assam", "Bihar", "Jharkhand", "Odisha", "West Bengal"], dot: "bg-violet-400", on: "bg-violet-100 text-violet-900", icon: "bg-violet-50 text-violet-700", bar: "bg-violet-300" },
};

type Region = keyof typeof regions;
const names = Object.keys(regions) as Region[];
const regionOf = (state: string): Region => names.find((r) => regions[r].states.includes(state)) ?? "North";

export function CityGrid() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<Region | "All cities">("All cities");
  const term = q.trim().toLowerCase();
  const list = cities.filter(
    (c) => (region === "All cities" || regionOf(c.state) === region) && `${c.name} ${c.state} ${c.known} ${c.landmark}`.toLowerCase().includes(term),
  );
  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search city, state, place or product"
          aria-label="Search city, state, place or product"
          className="w-full rounded-full border border-line bg-white py-3.5 pr-4 pl-12 shadow-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by region">
        {(["All cities", ...names] as const).map((r) => (
          <button key={r} aria-pressed={region === r} onClick={() => setRegion(r)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${region !== r ? "border border-line bg-white text-ink hover:border-brand" : r === "All cities" ? "bg-navy text-white" : regions[r].on}`}>
            {r !== "All cities" && <span className={`h-2 w-2 rounded-full ${regions[r].dot}`} />}
            {r}
          </button>
        ))}
      </div>
      <p className="mt-4 mb-6 text-center text-sm text-muted" role="status">Showing {list.length} of {cities.length} cities</p>
      {list.length === 0 ? (
        <p className="text-center text-muted">We work online across India. Don&apos;t see your city? <Link href="/contact-us" className="font-bold text-brand">Contact us</Link> and we&apos;ll still help.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((c) => {
            const s = regions[regionOf(c.state)];
            return (
              <Link key={c.slug} href={cityPath(c.slug)} className="card card-hover group flex flex-col overflow-hidden">
                <span className="relative block aspect-[4/3] overflow-hidden bg-paper">
                  <CityPhoto slug={c.slug} alt={`${c.landmark.replace(/^the /, "")}, ${c.name}`} sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" />
                </span>
                <span aria-hidden className={`block h-1 ${s.bar}`} />
                <span className="flex flex-1 flex-col p-5">
                <span className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center icon-tile rounded-xl ${s.icon}`}><MapPin className="h-5 w-5" /></span>
                  <span className="flex-1">
                    <span className="block font-extrabold text-navy">{c.name}</span>
                    <span className="block text-xs text-muted">{c.state}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
                </span>
                <span className="mt-3 block border-t border-line pt-3 text-[13px] leading-snug text-muted">
                  <span className="block font-bold text-navy">{c.landmark.replace(/^the /, "")}</span>
                  Known for {c.known}
                </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
