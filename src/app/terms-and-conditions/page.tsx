import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and conditions" sub="Please read these terms before starting work with us." />
      <section className="container-x max-w-3xl py-16 text-[16px] leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-navy">
        <p className="rounded-xl bg-accent-soft p-4 text-sm text-ink">[Draft for review. Have this checked by a legal professional before publishing.]</p>
        <h2>Services</h2>
        <p>{site.name} provides account management, marketing and registration support services. The exact scope of work is agreed with each client before starting.</p>
        <h2>Independent service provider</h2>
        <p>We are an independent service provider and are not affiliated with or endorsed by Amazon, Flipkart, Myntra or Meesho. All decisions about accounts, listings, appeals and payouts are made by the marketplaces.</p>
        <h2>No guaranteed results</h2>
        <p>We work to improve your sales and account performance, but results depend on many factors outside our control, including marketplace policies, competition and demand.</p>
        <h2>Fees and payment</h2>
        <p>Free services are described on our pricing section. Package and bundle fees are payable in advance for the period or work chosen. Marketplace fees, government fees and ad spend are paid separately by the client.</p>
        <h2>Client responsibilities</h2>
        <p>Clients are responsible for the accuracy of documents and product information they share, and for product quality, stock and compliance with applicable laws.</p>
        <h2>Cancellation and refunds</h2>
        <p>You may stop using our services at any time. If you cancel within 48 hours of making a payment, and before we have started any work, we will refund the fee you paid in full. Once we have started work, the fee is non-refundable, because our team's time and effort have already been committed to your account.</p>
        <p>Government fees, marketplace fees and advertising spend are paid separately and are not refundable by us. Approved refunds are made to the original payment method within 7 working days.</p>
      </section>
    </>
  );
}
