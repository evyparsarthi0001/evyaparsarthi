"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Rocket, X } from "lucide-react";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

const offers = [
  { name: "Amazon", color: "#E47911", title: "Amazon seller account launch", text: "Get expert help registering and launching your Amazon seller account." },
  { name: "Flipkart", color: "#2874F0", title: "Flipkart seller account launch", text: "Registration, approvals and your first listings, handled for you." },
  { name: "Myntra", color: "#FF3F6C", title: "Myntra onboarding support", text: "Fashion catalogue and brand approval support for Myntra sellers." },
  { name: "Meesho", color: "#9F2089", title: "Meesho supplier launch", text: "Start selling on Meesho with bulk catalogue and pricing help." },
];

export function FloatingWidgets() {
  const [leadOpen, setLeadOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [offer, setOffer] = useState(0);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  useEffect(() => {
    if (sessionStorage.getItem("evs-lead-closed")) return;
    const t = setTimeout(() => setLeadOpen(true), 7000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("evs-offer-closed")) return;
    const t = setTimeout(() => setOfferOpen(true), 14000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!offerOpen) return;
    const t = setInterval(() => setOffer((v) => (v + 1) % offers.length), 5000);
    return () => clearInterval(t);
  }, [offerOpen]);

  function closeLead() {
    setLeadOpen(false);
    sessionStorage.setItem("evs-lead-closed", "1");
  }
  function closeOffer() {
    setOfferOpen(false);
    sessionStorage.setItem("evs-offer-closed", "1");
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const next: typeof errors = {};
    if (!name) next.name = "Enter your name";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Enter a 10-digit number";
    setErrors(next);
    if (Object.keys(next).length) return;
    const msg = `Hello E Vyapar Sarthi, I'd like a free seller account audit.\n\nName: ${name}\nMobile: ${phone}\nMarketplace: ${f.get("market") || "Not selected"}`;
    window.open(waLink(msg), "_blank", "noopener");
  }

  const o = offers[offer];
  const field = "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/15";

  return (
    <>
      {/* Lead widget */}
      <AnimatePresence>
        {leadOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-24 right-4 z-40 hidden w-[330px] overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-16px_rgba(10,38,71,0.5)] ring-1 ring-line md:block"
            role="dialog"
            aria-label="Free seller account audit"
          >
            <div className="flex items-start justify-between bg-navy px-5 py-4 text-white">
              <div>
                <p className="font-display text-[15px] font-bold">Free seller account audit</p>
                <p className="mt-0.5 text-xs text-blue-200">Amazon, Flipkart, Myntra, Meesho</p>
              </div>
              <button onClick={closeLead} aria-label="Close form" className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"><X className="h-4 w-4" /></button>
            </div>
            <form onSubmit={submit} noValidate className="space-y-3 p-5">
              <div>
                <input name="name" placeholder="Your name" aria-label="Your name" autoComplete="name" className={field} onChange={() => setErrors((x) => ({ ...x, name: undefined }))} />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <input name="phone" type="tel" inputMode="numeric" placeholder="Mobile number" aria-label="Mobile number" autoComplete="tel" className={field} onChange={() => setErrors((x) => ({ ...x, phone: undefined }))} />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
              <select name="market" aria-label="Select marketplace" className={field} defaultValue="">
                <option value="">Select marketplace</option>
                <option>Amazon</option>
                <option>Flipkart</option>
                <option>Myntra</option>
                <option>Meesho</option>
                <option>All 4 marketplaces</option>
              </select>
              <div className="flex gap-2">
                <button type="submit" className="btn btn-orange flex-1 py-3 text-sm">Get free audit</button>
                <a href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="btn btn-wa px-3.5"><WhatsAppIcon /></a>
              </div>
              <p className="text-[11px] leading-snug text-muted">We'll call or WhatsApp you with practical next steps. No spam.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offer card */}
      <AnimatePresence>
        {offerOpen && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="fixed bottom-24 left-4 z-40 hidden w-72 rounded-2xl bg-white p-5 shadow-[0_24px_60px_-16px_rgba(10,38,71,0.45)] ring-1 ring-line lg:block"
          >
            <button onClick={closeOffer} aria-label="Close offer" className="absolute right-3 top-3 rounded-full p-1 text-muted hover:bg-paper"><X className="h-4 w-4" /></button>
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-brand uppercase"><Rocket className="h-3.5 w-3.5" /> Launch support</p>
            <AnimatePresence mode="wait">
              <motion.div key={offer} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl text-lg font-extrabold text-white" style={{ background: o.color }}>{o.name[0]}</span>
                  <p className="font-display text-[15px] leading-tight font-bold text-navy">{o.title}</p>
                </div>
                <p className="mt-3 text-sm text-muted">{o.text}</p>
                <a href={waLink(`Hi, I want help with: ${o.title}.`)} target="_blank" rel="noopener" className="btn btn-accent mt-4 w-full py-3 text-sm">Start on WhatsApp</a>
              </motion.div>
            </AnimatePresence>
            <div className="mt-3 flex justify-center gap-1.5">
              {offers.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === offer ? "w-5 bg-brand" : "w-1.5 bg-line"}`} />)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp buttons: left = training, right = guidance */}
      <a
        href={waLink("Hi, I want free seller training.")}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp: free seller training"
        className="fixed bottom-5 left-4 z-40 flex items-center gap-2 rounded-full bg-whatsapp py-3 pr-4 pl-3 text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden text-sm font-bold sm:inline">Free seller training</span>
      </a>
      <a
        href={waLink("Hi, I need free guidance and help.")}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp: free guidance and help"
        className="fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full bg-whatsapp py-3 pr-3 pl-4 text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition hover:scale-105"
      >
        <span className="hidden text-sm font-bold sm:inline">Free guidance and help</span>
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </>
  );
}
