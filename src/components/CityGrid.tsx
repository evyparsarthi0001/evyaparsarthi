"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { cities, cityPath } from "@/lib/content";

export function CityGrid() {
  const [q, setQ] = useState("");
  const list = cities.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <div className="relative mx-auto mb-8 max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search your city"
          aria-label="Search your city"
          className="w-full rounded-full border border-line bg-white py-3.5 pr-4 pl-12 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </div>
      {list.length === 0 ? (
        <p className="text-center text-muted">We work online across India. Don't see your city? <Link href="/contact-us" className="font-bold text-brand">Contact us</Link> and we'll still help.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((c) => (
            <Link key={c.slug} href={cityPath(c.slug)} className="card card-hover group flex items-center justify-between gap-3 p-5">
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand"><MapPin className="h-5 w-5" /></span>
                <span>
                  <span className="block font-extrabold text-navy">{c.name}</span>
                  <span className="block text-xs text-muted">{c.state}</span>
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
