"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

export function ChannelBanner() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHidden(sessionStorage.getItem("evs-channel-hidden") === "1");
  }, []);
  if (hidden) return null;
  return (
    <div className="container-x pt-4">
      <div className="relative mx-auto max-w-3xl">
        <a
          href={waLink("Hi, please add me to your seller updates.")}
          target="_blank"
          rel="noopener"
          className="flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#1f8f5f] to-[#2fae7b] py-3 pr-14 pl-5 text-white shadow-[0_14px_40px_-16px_rgba(31,143,95,0.8)] transition hover:-translate-y-0.5"
        >
          <span className="flex items-center gap-3">
            <WhatsAppIcon />
            <span>
              <span className="block text-sm font-extrabold">Join our WhatsApp updates</span>
              <span className="block text-xs text-white/85">Daily seller updates, marketplace alerts, free tools and launch offers.</span>
            </span>
          </span>
          <span className="mr-4 hidden shrink-0 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#1f8f5f] sm:block">Follow now</span>
        </a>
        <button
          onClick={() => { sessionStorage.setItem("evs-channel-hidden", "1"); setHidden(true); }}
          aria-label="Hide WhatsApp banner"
          className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white hover:bg-black/40"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
