import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { marketplaces, site, waLink } from "@/lib/site";
import { Logo, WhatsAppIcon } from "./ui";

export function Footer() {
  return (
    <footer className="bg-navy text-blue-100">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Your growth partner for Amazon, Flipkart, Myntra and Meesho, plus GST, registrations and tax filing for online sellers.
          </p>
          <p className="mt-4 text-xs text-blue-200/80">{site.legalName}</p>
          <div className="mt-5 flex gap-3 text-sm">
            <a href={site.social.instagram} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white/10">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white/10">Facebook</a>
            {site.social.youtube && <a href={site.social.youtube} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white/10">YouTube</a>}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Quick links</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/business-registration-services" className="hover:text-white">GST and registrations</Link></li>
            <li><Link href="/#pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/city" className="hover:text-white">Cities we serve</Link></li>
            <li><Link href="/offers" className="hover:text-white">Launch offers</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/calculators" className="hover:text-white">Profit calculators</Link></li>
            <li><Link href="/learn" className="hover:text-white">Free learning hub</Link></li>
            <li><Link href="/tools" className="hover:text-white">Free seller tools</Link></li>
            <li><Link href="/about-us" className="hover:text-white">About us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Managed services</h3>
          <ul className="space-y-2.5 text-sm">
            {marketplaces.map((m) => (
              <li key={m.slug}><Link href={`/marketplaces/${m.slug}`} className="hover:text-white">{m.name} account management</Link></li>
            ))}
            <li><Link href="/contact-us" className="hover:text-white">Contact us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">Terms and conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={site.phoneHref} className="hover:text-white">{site.phoneDisplay}</a></li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span>{site.address}</span></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa mt-5 text-sm"><WhatsAppIcon /> WhatsApp us</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs text-blue-200/80">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p className="mt-2">
            Amazon, Flipkart, Myntra and Meesho are trademarks of their respective owners. {site.name} is an independent service provider and is not affiliated with or endorsed by these marketplaces.
          </p>
        </div>
      </div>
    </footer>
  );
}
