import Image from "next/image";
import { cityPhotos } from "@/lib/cityPhotos";

/* Fills its parent, which needs a size and "relative overflow-hidden". */
export function CityPhoto({ slug, alt, sizes, preload = false }: { slug: string; alt: string; sizes: string; preload?: boolean }) {
  const src = `/cities/${slug}.jpg`;
  if (!cityPhotos[slug]?.tall) return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />;
  return (
    <>
      <Image src={src} alt="" aria-hidden fill sizes={sizes} className="scale-110 object-cover blur-xl brightness-75" />
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-contain" />
    </>
  );
}
