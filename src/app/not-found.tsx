import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Error 404" title="We couldn't find that page" sub="The link may be old or mistyped. Try one of these instead." />
      <section className="container-x py-16">
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-accent">Go to home</Link>
          <Link href="/services" className="btn btn-outline">Our services</Link>
          <Link href="/business-registration-services" className="btn btn-outline">GST and registrations</Link>
          <Link href="/contact-us" className="btn btn-outline">Contact us</Link>
        </div>
      </section>
    </>
  );
}
