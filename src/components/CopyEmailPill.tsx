"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";

interface CopyEmailPillProps {
  email: string;
  tone?: "dark" | "light";
}

export function CopyEmailPill({ email, tone = "dark" }: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const isDark = tone === "dark";

  return (
    <div
      className={`inline-flex max-w-full items-center gap-2 border p-1.5 ${
        isDark
          ? "border-white/20 bg-black text-white"
          : "border-[#111111]/20 bg-[#FAFAF7] text-[#111111]"
      }`}
    >
      <a
        href={`mailto:${email}`}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isDark
            ? "bg-white text-black hover:bg-[#C8A252] focus-visible:outline-[#C8A252]"
            : "bg-[#111111] text-[#FAFAF7] hover:bg-[#0F4C5C] focus-visible:outline-[#0F4C5C]"
        }`}
        aria-label={`Email ${email}`}
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      <a
        href={`mailto:${email}`}
        className="type-button truncate px-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {email}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
        className={`type-button inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isDark
            ? "bg-white/10 text-zinc-200 hover:bg-white/20 focus-visible:outline-[#C8A252]"
            : "bg-[#111111]/8 text-[#111111] hover:bg-[#111111]/15 focus-visible:outline-[#0F4C5C]"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard.` : ""}
      </span>
    </div>
  );
}
