import { resolveMediaUrl } from "@/lib/media";

interface BmMonogramProps {
  className?: string;
  title?: string;
  tone?: "dark" | "light";
}

/** Bryson Mabilo B brand mark. */
export function BmMonogram({
  className = "h-6 w-auto",
  title = "Bryson Mabilo",
  tone = "dark",
}: BmMonogramProps) {
  const src =
    tone === "light"
      ? "/assets/brand/bryson-b-logo-light.png"
      : "/assets/brand/bryson-b-logo-dark.png";

  return (
    <img
      src={resolveMediaUrl(src)}
      alt={title}
      width={220}
      height={128}
      className={className}
    />
  );
}
