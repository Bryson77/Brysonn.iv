import Image from "next/image";
import type { AssetSlot, PortfolioSurface } from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";

interface AssetFrameProps {
  slot: AssetSlot;
  surface: PortfolioSurface;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  aspectClassName?: string;
  sizes?: string;
}

const SURFACE_STYLES: Record<
  PortfolioSurface,
  {
    wrapper: string;
    badge: string;
    title: string;
    muted: string;
  }
> = {
  home: {
    wrapper: "border border-[#111111]/15 bg-[#F2F1EC] text-[#111111]",
    badge: "text-[#0F4C5C]",
    title: "text-[#111111]",
    muted: "text-[#5C5C57]",
  },
  creative: {
    wrapper: "border border-[#F6EFEA]/20 bg-[#17110F] text-[#F6EFEA]",
    badge: "text-[#E5241D]",
    title: "text-[#F6EFEA]",
    muted: "text-[#B4A69A]",
  },
  developer: {
    wrapper: "border border-white/15 bg-[#080808] text-white",
    badge: "text-[#C8A252]",
    title: "text-white",
    muted: "text-[#8C8C8C]",
  },
};

export function AssetFrame({
  slot,
  surface,
  priority = false,
  className = "",
  imageClassName = "object-cover object-top",
  aspectClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: AssetFrameProps) {
  if (slot.src) {
    return (
      <div
        className={`relative overflow-hidden ${aspectClassName} ${className}`}
      >
        <Image
          src={resolveMediaUrl(slot.src)}
          alt={slot.alt}
          width={slot.width}
          height={slot.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes={sizes}
          className={`h-full w-full ${imageClassName}`}
        />
      </div>
    );
  }

  const theme = SURFACE_STYLES[surface];

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-5 sm:p-7 ${theme.wrapper} ${aspectClassName} ${className}`}
      aria-label={`${slot.label} preview`}
    >
      <span className={`type-meta ${theme.badge}`}>Media Preview</span>

      <div className="my-auto py-6">
        <p className={`type-subheading ${theme.title}`}>{slot.label}</p>
        {slot.note ? (
          <p className={`type-caption mt-2 max-w-sm ${theme.muted}`}>
            {slot.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
