import Link from "next/link";
import {
  BarChart3, Camera, ListChecks, Megaphone, Palette, Settings2, ShieldCheck, Store, TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  BarChart3, Camera, ListChecks, Megaphone, Palette, Settings2, ShieldCheck, Store, TrendingUp,
};

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="E Vyapar Sarthi home">
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#1a56db" />
        <circle cx="20" cy="20" r="10" fill="none" stroke="#fff" strokeWidth="2.8" />
        <circle cx="20" cy="20" r="2.6" fill="#f5b301" />
        <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#fff" strokeWidth="1.6" />
      </svg>
      <span className="leading-tight">
        <span className={`block text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          E Vyapar <span className="text-accent">Sarthi</span>
        </span>
        <span className={`block font-hindi text-[11px] font-semibold ${light ? "text-blue-200" : "text-muted"}`}>
          आपके ऑनलाइन व्यापार का सारथी
        </span>
      </span>
    </Link>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

export function SectionHeading({
  eyebrow, title, sub, center = true, light = false,
}: { eyebrow?: React.ReactNode; title: React.ReactNode; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-12 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-blue-100" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: React.ReactNode; sub: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative">
        <span className="inline-block rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wider text-accent uppercase">{eyebrow}</span>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-blue-100">{sub}</p>
        {children}
      </div>
    </section>
  );
}
