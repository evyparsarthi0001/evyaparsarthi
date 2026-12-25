import type { Metadata } from "next";
import { CheckCircle2, Clock, IndianRupee, Laptop, MapPin } from "lucide-react";
import { Faq, LeadForm, RegistrationGrid, Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { SectionHeading, WhatsAppIcon } from "@/components/ui";
import { waLink } from "@/lib/site";
import { Year } from "@/components/Year";

export const metadata: Metadata = {
  title: "GST, Company Registration and Tax Filing from ₹500",
  description: "GST registration ₹1,000, GST returns ₹500, ITR ₹500, MSME ₹500, FSSAI ₹550, trademark ₹7,500, Pvt Ltd ₹9,500 + govt. fees and more. Fixed fees, 100% online.",
};

const highlights = [
  { tone: "from-blue-600 to-sky-500", icon: IndianRupee, value: "16", label: "Registrations and filings" },
  { tone: "from-orange-600 to-amber-500", icon: Clock, value: "1–2 days", label: "For most filings" },
  { tone: "from-emerald-600 to-teal-500", icon: CheckCircle2, value: "₹0", label: "Hidden charges" },
  { tone: "from-violet-600 to-fuchsia-500", icon: Laptop, value: "100%", label: "Online, on WhatsApp" },
];

const regFaqs = [
  { q: "Do I need to visit an office?", a: "No. Everything is done online. Share your documents on WhatsApp or email and we take care of the rest." },
  { q: "Are government fees included in the price?", a: "Our fee covers our professional service. Where a government fee applies (for example trademark or company registration), we tell you the exact amount before we start." },
  { q: "Which documents will I need?", a: "It depends on the service. For GST registration, you usually need PAN, Aadhaar, a photo, address proof of the business and bank details. We'll send you the exact list on WhatsApp." },
  { q: "Do you serve all of India?", a: "Yes. We work with sellers and businesses across India, fully online." },
];

export default function RegistrationsPage() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="relative mx-auto max-w-7xl overflow-clip rounded-[32px] bg-gradient-to-br from-navy via-brand to-violet-700 pt-14 pb-20 text-white sm:rounded-[48px]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-400/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/35 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-10 h-52 w-52 rounded-full border-[30px] border-white/10" />
          <div className="container-x relative">
            <span className="inline-block rounded-full bg-accent px-3 py-1.5 text-xs font-extrabold tracking-wider text-navy uppercase">Business desk · NEW</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">GST, company registration and tax filing, <span className="text-accent">from just ₹500</span></h1>
            <p className="mt-5 max-w-2xl text-lg text-blue-100">The same team that manages your seller accounts now handles your registrations too. Fixed fees, 100% online, and most filings done in 1–2 days.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#price-list" className="btn btn-accent">View price list</a>
          <a href={waLink("Hi, I need help with GST / registration.")} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> WhatsApp us</a>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-blue-100">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Fixed, upfront price</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> No office visit</span>
          <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-accent" /> Pan-India service</span>
        </div>
          </div>
        </div>
      </section>

      <section className="container-x -mt-10 relative z-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06}>
              <div className={`h-full rounded-[28px] bg-gradient-to-br p-6 text-center text-white shadow-xl ${h.tone}`}>
                <span className="mx-auto grid h-12 w-12 place-items-center icon-tile rounded-full bg-white text-navy"><h.icon className="h-6 w-6" /></span>
                <p className="mt-2 text-3xl font-extrabold">{h.value}</p>
                <p className="text-sm font-semibold">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="price-list" className="scroll-mt-24 px-3 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl overflow-clip rounded-[32px] border border-blue-200 bg-gradient-to-br from-orange-100/70 via-blue-50 to-violet-100/80 py-14 sm:rounded-[48px]">
        <div className="container-x">
          <SectionHeading eyebrow={<>Price list <Year /></>} title="Pick a service. Pay one fixed fee." sub="Every price below is our final service fee. Tap Enquire to get the document list on WhatsApp." />
          <RegistrationGrid />
        </div>
        </div>
      </section>

      <section className="px-3 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-violet-200 bg-gradient-to-br from-violet-100/80 via-white to-blue-100/80 py-14 sm:rounded-[48px]">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading center={false} eyebrow="FAQ" title="Registration questions" />
            <Faq items={regFaqs} columns={1} />
          </div>
          <LeadForm title="Get a free callback" compact />
        </div>
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner title="Selling online too?" sub="We can manage your Amazon, Flipkart, Myntra and Meesho accounts as well." /></section>
    </>
  );
}
