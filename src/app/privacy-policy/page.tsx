import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" sub="How we collect, use and protect your information." />
      <section className="container-x max-w-3xl py-16 text-[16px] leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-navy">
        <p className="rounded-xl bg-accent-soft p-4 text-sm text-ink">[Draft for review. Have this checked by a legal professional before publishing.]</p>
        <h2>Information we collect</h2>
        <p>When you contact us, we collect the details you share, such as your name, mobile number, email, city and business information. If you become a client, we may also access your seller accounts with your permission to provide our services.</p>
        <h2>How we use it</h2>
        <p>We use your information only to respond to your enquiry, provide the services you request, send service updates and improve our work. We do not sell your personal information.</p>
        <h2>Seller account access</h2>
        <p>Any access to your marketplace accounts is used only for agreed work. You can remove our access at any time.</p>
        <h2>Cookies and analytics</h2>
        <p>Our website may use basic analytics to understand how visitors use it. This data is not used to identify you personally.</p>
        <h2>Contact</h2>
        <p>For privacy questions, email {site.email}.</p>
      </section>
    </>
  );
}
