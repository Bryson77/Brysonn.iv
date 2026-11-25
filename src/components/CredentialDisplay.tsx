"use client";

import { ArrowUpRight } from "lucide-react";
import type { CredentialItem } from "@/data/portfolio";
import { resolveMediaUrl } from "@/lib/media";

interface CredentialDisplayProps {
  items: CredentialItem[];
  accentClassName?: string;
}

export function CredentialDisplay({
  items,
  accentClassName = "text-[#0F4C5C]",
}: CredentialDisplayProps) {
  return (
    <div className="space-y-16 sm:space-y-20">
      {items.map((cred) => (
        <article
          key={cred.id}
          className="border-t border-[#111111]/12 pt-14 first:border-t-0 first:pt-0"
        >
          <div className="max-w-3xl">
            <p className={`type-meta ${accentClassName}`}>
              {cred.kind} · {cred.issuer}
            </p>
            <h3 className="type-section mt-2 text-[#111111]">{cred.title}</h3>
            <p className="type-meta mt-2 text-[#5C5C57]">{cred.issued}</p>
            <p className="type-body mt-4 text-[#5C5C57]">{cred.summary}</p>
            {cred.verifyUrl ? (
              <div className="mt-5">
                <a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`link-underline type-button inline-flex items-center gap-1.5 ${accentClassName}`}
                >
                  <span>{cred.verifyLabel || "Verify"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>

          <figure
            className={
              cred.imageFormat === "certificate"
                ? "mt-8 w-full max-w-4xl border border-[#111111]/15 bg-[#F5F5F5] p-3 sm:p-5"
                : "mt-8 w-full max-w-[340px] border border-[#111111]/15 bg-[#FFFFFF] p-3"
            }
          >
            <div
              className="relative select-none"
              onContextMenu={(e) => e.preventDefault()}
            >
              <div aria-hidden="true" className="absolute inset-0 z-10" />
              <img
                src={resolveMediaUrl(cred.image)}
                alt={cred.imageAlt}
                width={cred.imageWidth}
                height={cred.imageHeight}
                draggable={false}
                loading="lazy"
                className="pointer-events-none block h-auto w-full select-none"
              />
            </div>
          </figure>
        </article>
      ))}
    </div>
  );
}
