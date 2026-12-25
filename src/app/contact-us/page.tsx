import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, Phone, TrendingUp } from "lucide-react";
import { PostCard } from "@/components/BlogList";
import { Faq, LeadForm, Reveal } from "@/components/interactive";
import { ProcessTimeline } from "@/components/sections";
import { SectionHeading, WhatsAppIcon } from "@/components/ui";
import { posts } from "@/lib/blog";
import { faqs, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get a free seller account audit. Contact E Vyapar Sarthi on WhatsApp, phone or email.",
};

const steps = [
  { title: "Fill the short form", text: "Your name, mobile number and what you need help with.", tone: "bg-blue-100 text-blue-700" },
  { title: "Send it on WhatsApp", text: "The form opens WhatsApp with your details filled in. Just press send.", tone: "bg-emerald-100 text-emerald-700" },
  { title: "Get your next steps", text: "We reply on WhatsApp with clear next steps for your account.", tone: "bg-orange-100 text-orange-700" },
];

export default function ContactPage() {
  const items = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us now", href: waLink(), external: true, tone: "bg-emerald-500", wash: "from-emerald-50 border-emerald-200" },
    { icon: Phone, label: "Call us", value: site.phoneDisplay, href: site.phoneHref, tone: "bg-blue-600", wash: "from-blue-50 border-blue-200" },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, tone: "bg-orange-500", wash: "from-orange-50 border-orange-200" },
    { icon: TrendingUp, label: "Grow with us", value: "See how we grow your business", href: "#grow", tone: "bg-violet-600", wash: "from-violet-50 border-violet-200" },
  ];
  return (
    <>
      <section className="px-3 pt-6 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-clip rounded-[32px] border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-blue-100/70 py-14 sm:rounded-[48px] sm:py-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 top-10 h-48 w-48 rounded-full border-[28px] border-accent/10" />
          <div className="container-x relative text-center">
            <span className="eyebrow">Contact us · संपर्क करें</span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">
              Let&apos;s grow your <span className="text-brand">business</span> together
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">Get your free account audit. Tell us about your business and we&apos;ll reply on WhatsApp with clear next steps.</p>
            <ul className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
              {items.map((it) => (
                <li key={it.label}>
                  <a href={it.href} {...(it.external ? { target: "_blank", rel: "noopener" } : {})} className={`group flex h-full flex-col rounded-3xl border bg-gradient-to-b ${it.wash} to-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl`}>
                    <span className={`grid h-14 w-14 place-items-center icon-tile rounded-2xl text-white shadow-md ${it.tone}`}><it.icon className="h-7 w-7" /></span>
                    <span className="mt-4 text-sm font-semibold text-muted">{it.label}</span>
                    <span className="mt-1 font-extrabold break-words text-navy">{it.value}</span>
                    <ArrowRight className="mt-3 h-5 w-5 text-brand transition group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-navy">How your free audit works</h2>
            <ol className="mt-8">
              {steps.map((st, n) => (
                <li key={st.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {n < steps.length - 1 && <span className="absolute left-6 top-12 bottom-0 w-px bg-line" />}
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-extrabold ${st.tone}`}>{n + 1}</span>
                  <span>
                    <span className="block font-extrabold text-navy">{st.title}</span>
                    <span className="mt-1 block text-[15px] text-muted">{st.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-3xl bg-gradient-to-br from-navy to-navy-2 p-7 text-white">
              <p className="flex items-center gap-2 font-extrabold text-accent"><Clock className="h-5 w-5" /> Working hours</p>
              <p className="mt-1">{site.hours}</p>
              <p className="mt-4 text-blue-100">We work with sellers across India, fully online.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-gradient-to-br from-accent via-orange-300 to-brand p-1.5 shadow-xl">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="grow" className="scroll-mt-20 px-3 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-orange-50 py-14 sm:rounded-[48px]">
          <div className="container-x">
            <SectionHeading eyebrow="How we grow" title="Our 4-step growth process" />
            <ProcessTimeline />
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">Before you contact us</h2>
          <Faq items={faqs.slice(0, 4)} />
        </div>
      </section>
      <section className="py-20">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-navy">From the blog</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {posts.slice(0, 4).map((p) => <PostCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
