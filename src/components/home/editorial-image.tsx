import Image from "next/image";
import Link from "next/link";

import type { Campaign } from "@/lib/sample-data";

type EditorialImageProps = {
  campaign: Campaign;
  /** Wrapper classes that set the frame (aspect ratio, grid span…). */
  className: string;
  sizes: string;
  /** Render the title as the page's h1 (hero only). */
  as?: "h1" | "h2" | "h3";
  preload?: boolean;
};

/** Full-bleed photo with a bottom scrim and a caption + CTA laid over it. */
export function EditorialImage({ campaign, className, sizes, as: Heading = "h2", preload = false }: EditorialImageProps) {
  return (
    <div className={`scrim-bottom group relative overflow-hidden ${className}`}>
      <Image
        src={campaign.image.src}
        alt={campaign.image.alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
        style={{ objectPosition: campaign.image.position }}
      />
      <div className="absolute inset-x-0 bottom-0 z-10 px-gutter pb-8 text-inverse lg:pb-12">
        <Heading className="heading-hero">{campaign.title}</Heading>
        {campaign.description ? (
          <p className="mt-2 max-w-xl text-small lg:text-body">{campaign.description}</p>
        ) : null}
        <Link href={campaign.href} className="link mt-4 inline-block text-small font-semibold">
          {campaign.cta}
        </Link>
      </div>
    </div>
  );
}
