import Image from "next/image";

/* Official marketplace logos in public/logos. They are trademarks of their owners and are used
   only to show which platforms we manage. Keep the "not affiliated" disclosure on the site. */
const files: Record<string, string> = { Amazon: "amazon.svg", Flipkart: "flipkart.svg", Myntra: "myntra.svg", Meesho: "meesho.png" };
const sizes = { sm: "h-8 w-24", md: "h-11 w-32", lg: "h-14 w-40" };

export function MarketLogo({ name, size = "md", decorative = false }: { name: string; size?: keyof typeof sizes; decorative?: boolean }) {
  const file = files[name];
  if (!file) return null;
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${sizes[size]}`}>
      {/* the Flipkart file has wide empty space above and below, so it is cropped rather than fitted */}
      <Image src={`/logos/${file}`} alt={decorative ? "" : `${name} logo`} fill sizes="144px" unoptimized className={name === "Flipkart" ? "scale-125 object-cover" : "object-contain"} />
    </span>
  );
}
