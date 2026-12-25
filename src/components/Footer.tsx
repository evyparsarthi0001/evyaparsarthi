import Link from "next/link";
import { ArrowUp, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { marketplaces, site, waLink } from "@/lib/site";
import { MarketLogo } from "./MarketLogo";
import { Logo, WhatsAppIcon } from "./ui";
import { Year } from "@/components/Year";

const quickLinks = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/business-registration-services", "GST and registrations"],
  ["/#pricing", "Pricing"],
  ["/offers", "Launch offers"],
  ["/city", "Cities we serve"],
  ["/about-us", "About us"],
  ["/contact-us", "Contact us"],
];

const freeLinks = [
  ["/learn", "Free learning hub"],
  ["/tools", "Free seller tools"],
  ["/calculators", "Profit calculators"],
  ["/blog", "Blog"],
];

function Column({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="font-extrabold text-navy">{title}</h3>
      <span className="mt-2 mb-4 block h-1 w-10 rounded-full bg-gradient-to-r from-accent to-brand" />
      <ul className="space-y-2.5 text-sm">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="group inline-flex items-center gap-1 text-ink transition hover:text-brand">
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-accent transition group-hover:translate-x-1" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="#d6249f" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="#d6249f" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#1877f2" />
      <path fill="#fff" d="M13.4 23v-8h2.7l.5-3.3h-3.2V9.6c0-.9.4-1.7 1.8-1.7h1.5V5.1s-1.3-.2-2.5-.2c-2.6 0-4.1 1.5-4.1 4.3v2.5H7.4V15h2.7v8z" />
    </svg>
  );
}

export function Footer() {
  const social = "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-bold transition hover:-translate-y-0.5 hover:shadow-md";
  return (
    <footer className="relative overflow-clip rounded-t-[32px] border-t border-orange-200 bg-gradient-to-br from-orange-100/80 via-blue-50 to-blue-100 sm:rounded-t-[48px]">
      <div className="h-1.5 bg-gradient-to-r from-accent via-orange-300 to-brand" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 top-20 h-48 w-48 rounded-full border-[28px] border-accent/10" />

      <div className="container-x relative pt-10">
        <div className="flex flex-col items-center gap-4 border-b border-navy/15 pb-8 lg:flex-row lg:justify-between">
          <p className="font-extrabold text-navy">We manage your store on</p>
          <ul className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            {marketplaces.map((m) => (
              <li key={m.slug}>
                <Link href={`/marketplaces/${m.slug}`} aria-label={`${m.name} account management`} className="flex justify-center rounded-2xl border border-line bg-white px-4 py-2 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <MarketLogo name={m.name} size="md" decorative />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.2fr_0.95fr_1.15fr_0.85fr_1.45fr] xl:gap-7">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink">
            Your growth partner for Amazon, Flipkart, Myntra and Meesho, plus GST, registrations and tax filing for online sellers.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={site.social.instagram} target="_blank" rel="noopener" className={`${social} border-pink-200 bg-pink-50 text-pink-700`}><InstagramIcon /> Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener" className={`${social} border-blue-200 bg-blue-50 text-blue-700`}><FacebookIcon /> Facebook</a>
            <a href={site.social.whatsappChannel} target="_blank" rel="noopener" className={`${social} border-emerald-200 bg-emerald-50 text-emerald-800`}><WhatsAppIcon className="h-4 w-4 text-[#128c43]" /> WhatsApp channel</a>
            {site.social.youtube && <a href={site.social.youtube} target="_blank" rel="noopener" className={`${social} border-red-200 bg-red-50 text-red-700`}>YouTube</a>}
          </div>
        </div>

        <Column title="Quick links" links={quickLinks} />
        <Column title="Managed services" links={marketplaces.map((m) => [`/marketplaces/${m.slug}`, `${m.name} account management`])} />
        <Column title="Free for sellers" links={freeLinks} />

        <div className="self-start rounded-3xl border border-line bg-white p-5 shadow-sm">
          <h3 className="text-lg font-extrabold text-navy">Talk to us</h3>
          <p className="mt-1 text-sm text-muted">{site.hours}</p>
          <ul className="mt-4 space-y-3 text-sm font-semibold text-navy">
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center icon-tile rounded-xl bg-blue-100 text-blue-700"><Phone className="h-4 w-4" /></span>
              <a href={site.phoneHref} className="hover:text-brand">{site.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center icon-tile rounded-xl bg-orange-100 text-orange-700"><Mail className="h-4 w-4" /></span>
              <a href={`mailto:${site.email}`} className="min-w-0 break-words text-[13px] hover:text-brand">{site.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center icon-tile rounded-xl bg-emerald-100 text-emerald-700"><MapPin className="h-4 w-4" /></span>
              <address className="min-w-0 text-[13px] leading-relaxed font-normal not-italic">{site.legalName}, {site.address}</address>
            </li>
          </ul>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa mt-5 w-full text-sm"><WhatsAppIcon /> WhatsApp us</a>
        </div>
      </div>

      <div className="relative border-t border-navy/10 bg-blue-100/80">
        <div className="container-x pt-6 pb-24 text-xs text-ink">
          <div className="flex flex-col gap-3 border-b border-navy/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">© <Year /> {site.name}. All rights reserved.</p>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
              <Link href="/privacy-policy" className="hover:text-brand">Privacy policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-brand">Terms and conditions</Link>
              <a href="#" className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-white px-3 py-1.5 text-navy transition hover:-translate-y-0.5 hover:shadow-md">
                Back to top <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </p>
          </div>
          <p className="mt-4">
            Amazon, Flipkart, Myntra and Meesho are trademarks of their respective owners. {site.name} is an independent service provider and is not affiliated with or endorsed by these marketplaces.
          </p>
        </div>
      </div>
    </footer>
  );
}
