import type { Metadata } from "next";
import { CheckCircle2, Clock, IndianRupee, Laptop, MapPin } from "lucide-react";
import { Faq, LeadForm, RegistrationGrid, Reveal } from "@/components/interactive";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "GST, Company Registration and Tax Filing from ₹500",
  description: "GST registration ₹1,000, GST returns ₹500, ITR ₹500, MSME ₹500, FSSAI ₹550, trademark ₹7,500, Pvt Ltd ₹9,500 + govt. fees and more. Fixed fees, 100% online.",
};

const highlights = [
  { tone: "bg-blue-50 text-blue-600", icon: IndianRupee, value: "16", label: "Registrations and filings" },
  { tone: "bg-orange-50 text-orange-600", icon: Clock, value: "1–2 days", label: "For most filings" },
  { tone: "bg-emerald-50 text-emerald-600", icon: CheckCircle2, value: "₹0", label: "Hidden charges" },
  { tone: "bg-violet-50 text-violet-600", icon: Laptop, value: "100%", label: "Online, on WhatsApp" },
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
      <PageHero
        eyebrow="Business desk · NEW"
        title={<>GST, company registration and tax filing, <span className="text-gradient">from just ₹500</span></>}
        sub="The same team that manages your seller accounts now handles your registrations too. Fixed fees, 100% online, and most filings done in 1–2 days."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#price-list" className="btn btn-accent">View price list</a>
          <a href={waLink("Hi, I need help with GST / registration.")} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> WhatsApp us</a>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-blue-100">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Fixed, upfront price</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> No office visit</span>
          <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-accent" /> Pan-India service</span>
        </div>
      </PageHero>

      <section className="container-x -mt-10 relative z-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06}>
              <div className="card h-full p-6 text-center shadow-lg">
                <span className={`mx-auto grid h-12 w-12 place-items-center rounded-full ${h.tone}`}><h.icon className="h-6 w-6" /></span>
                <p className="mt-2 text-3xl font-extrabold text-navy">{h.value}</p>
                <p className="text-sm text-muted">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="price-list" className="scroll-mt-32 bg-gradient-to-b from-white via-brand-soft/50 to-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Price list 2026" title="Pick a service. Pay one fixed fee." sub="Every price below is our final service fee. Tap Enquire to get the document list on WhatsApp." />
          <RegistrationGrid />
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading center={false} eyebrow="FAQ" title="Registration questions" />
            <Faq items={regFaqs} columns={1} />
          </div>
          <LeadForm title="Get a free callback" compact />
        </div>
      </section>

      <section className="container-x py-20"><CtaBanner title="Selling online too?" sub="We can manage your Amazon, Flipkart, Myntra and Meesho accounts as well." /></section>
    </>
  );
}
