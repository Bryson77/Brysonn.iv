"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Send,
} from "lucide-react";
import {
  CONTACT_CATEGORIES,
  CONTACT_RECIPIENT,
  getContactCategory,
  type ContactCategory,
  type ContactCategoryId,
} from "@/data/contact";

interface ContactFormProps {
  tone?: "light" | "creative";
  scope?: "all" | "developer" | "creative";
  selectedCategory?: ContactCategoryId;
  initialCategory?: ContactCategoryId;
  onCategoryChange?: (category: ContactCategoryId) => void;
  compact?: boolean;
}

interface ApiResponse {
  ok: boolean;
  code?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  recipient?: string;
  category?: string;
  fallbackMailto?: string;
}

type OnboardingStep = 1 | 2 | 3;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEP_META: Record<
  OnboardingStep,
  { shortLabel: string; stepLabel: string; heading: string }
> = {
  1: {
    shortLabel: "01 Category",
    stepLabel: "Category",
    heading: "What can I help you with?",
  },
  2: {
    shortLabel: "02 Brief",
    stepLabel: "Brief",
    heading: "Tell me about it",
  },
  3: {
    shortLabel: "03 Details",
    stepLabel: "Details",
    heading: "Where should I reply?",
  },
};

export function ContactForm({
  tone = "light",
  scope = "all",
  selectedCategory,
  initialCategory,
  onCategoryChange,
  compact = false,
}: ContactFormProps) {
  const defaultCategory: ContactCategoryId =
    scope === "creative" ? "dj-booking" : "software-development";

  const [step, setStep] = useState<OnboardingStep>(1);
  const [internalCategory, setInternalCategory] = useState<ContactCategoryId>(
    initialCategory ?? defaultCategory
  );
  const activeCategoryId = selectedCategory ?? internalCategory;
  const activeCategory =
    getContactCategory(activeCategoryId) ??
    getContactCategory(defaultCategory)!;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [context, setContext] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [sentInfo, setSentInfo] = useState<{
    recipient: string;
    category: string;
  } | null>(null);

  const isCreative = tone === "creative";
  const currentMeta = STEP_META[step];

  const handleCategorySelect = (id: ContactCategoryId) => {
    if (!selectedCategory) {
      setInternalCategory(id);
    }
    onCategoryChange?.(id);
    if (fieldErrors.category) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.category;
        return next;
      });
    }
  };

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleNext = () => {
    setErrorBanner(null);

    if (step === 1) {
      setStep(2);
      return;
    }

    if (step === 2) {
      const nextErrors: Record<string, string> = {};
      const trimmedContext = context.trim();
      const trimmedMessage = message.trim();

      if (trimmedContext.length > 200) {
        nextErrors.context = "Keep additional context under 200 characters.";
      }
      if (trimmedMessage.length < 10 || trimmedMessage.length > 4000) {
        nextErrors.message =
          "Please enter a message between 10 and 4,000 characters.";
      }

      if (Object.keys(nextErrors).length > 0) {
        setFieldErrors(nextErrors);
        return;
      }

      setFieldErrors({});
      setStep(3);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (step < 3) {
      handleNext();
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedContext = context.trim();
    const trimmedMessage = message.trim();

    const localErrors: Record<string, string> = {};
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      localErrors.name = "Please enter your name (2 to 120 characters).";
    }
    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 254) {
      localErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatus("error");
      setErrorBanner("Please check your contact details and try again.");
      return;
    }

    setStatus("submitting");
    setErrorBanner(null);
    setFieldErrors({});
    setFallbackMailto(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          category: activeCategory.id,
          context: trimmedContext,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await res.json()) as ApiResponse;

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorBanner(
          data.error || "Unable to send your message. Please try again."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          if (data.fieldErrors.category) {
            setStep(1);
          } else if (data.fieldErrors.context || data.fieldErrors.message) {
            setStep(2);
          }
        }
        if (data.fallbackMailto) setFallbackMailto(data.fallbackMailto);
        return;
      }

      setStatus("success");
      setSentInfo({
        recipient: data.recipient || CONTACT_RECIPIENT,
        category: data.category || activeCategory.label,
      });
      setName("");
      setEmail("");
      setContext("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setErrorBanner(
        "Network error while sending your message. Please try again or email directly."
      );
    }
  };

  const devCategories = CONTACT_CATEGORIES.filter(
    (c) => c.group === "developer"
  );
  const creativeCategories = CONTACT_CATEGORIES.filter(
    (c) => c.group === "creative"
  );
  const generalCategories = CONTACT_CATEGORIES.filter(
    (c) => c.group === "general"
  );

  const surfaceClasses = isCreative
    ? "border border-[#F6EFEA]/15 bg-[#F6EFEA]/[0.03] text-[#F6EFEA]"
    : "border border-[#111111]/15 bg-[#FFFFFF] text-[#111111]";

  const inputClasses = isCreative
    ? "mt-2 w-full border border-[#F6EFEA]/20 bg-[#0B0706] px-3.5 py-2.5 text-sm text-[#F6EFEA] placeholder:text-[#B4A69A]/55 focus:border-[#E5241D] focus:outline-none"
    : "mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#5C5C57]/60 focus:border-[#0F4C5C] focus:outline-none";

  const labelClasses = isCreative
    ? "type-meta block text-[#B4A69A]"
    : "type-meta block text-[#5C5C57]";

  const errorTextClasses = isCreative
    ? "type-caption mt-1.5 text-[#E5241D]"
    : "type-caption mt-1.5 text-[#B91C1C]";

  const secondaryBtnClasses = isCreative
    ? "type-button inline-flex cursor-pointer items-center gap-1.5 border border-[#F6EFEA]/25 px-4 py-2.5 text-[#F6EFEA] transition-colors hover:border-white"
    : "type-button inline-flex cursor-pointer items-center gap-1.5 border border-[#111111]/25 px-4 py-2.5 text-[#111111] transition-colors hover:border-[#111111]";

  const primaryBtnClasses = isCreative
    ? "type-button inline-flex cursor-pointer items-center gap-2 bg-[#E5241D] px-6 py-2.5 text-white transition-colors hover:bg-white hover:text-[#0B0706] disabled:cursor-not-allowed disabled:opacity-60"
    : "type-button inline-flex cursor-pointer items-center gap-2 bg-[#111111] px-6 py-2.5 text-[#FFFFFF] transition-colors hover:bg-[#0F4C5C] disabled:cursor-not-allowed disabled:opacity-60";

  const renderCategoryCard = (cat: ContactCategory) => {
    const active = cat.id === activeCategory.id;
    return (
      <button
        key={cat.id}
        type="button"
        role="radio"
        aria-checked={active}
        onClick={() => handleCategorySelect(cat.id)}
        className={`flex cursor-pointer items-start justify-between gap-3 border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isCreative
            ? active
              ? "border-[#E5241D] bg-[#E5241D]/15 text-[#F6EFEA] focus-visible:outline-[#E5241D]"
              : "border-[#F6EFEA]/15 bg-[#0B0706]/50 text-[#D8CCC2] hover:border-[#F6EFEA]/45 hover:text-white focus-visible:outline-[#E5241D]"
            : active
              ? "border-[#0F4C5C] bg-[#0F4C5C]/[0.06] text-[#111111] focus-visible:outline-[#0F4C5C]"
              : "border-[#111111]/15 bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/45 focus-visible:outline-[#0F4C5C]"
        }`}
      >
        <div className="min-w-0">
          <p className="type-meta font-medium">{cat.label}</p>
          <p
            className={`type-caption mt-1 line-clamp-2 ${
              isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
            }`}
          >
            {cat.description}
          </p>
        </div>
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
            isCreative
              ? active
                ? "border-[#E5241D] bg-[#E5241D] text-white"
                : "border-[#F6EFEA]/25 text-transparent"
              : active
                ? "border-[#0F4C5C] bg-[#0F4C5C] text-[#FFFFFF]"
                : "border-[#111111]/25 text-transparent"
          }`}
        >
          <Check className="h-3 w-3" />
        </span>
      </button>
    );
  };

  const renderProgressHeader = (allComplete = false) => {
    const steps: OnboardingStep[] = [1, 2, 3];
    return (
      <div
        className={`border-b pb-5 ${
          isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/12"
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span
            className={`type-meta ${
              isCreative ? "text-[#E5241D]" : "text-[#0F4C5C]"
            }`}
          >
            {allComplete
              ? "Completed · Sent"
              : `Step ${step} of 3 · ${currentMeta.stepLabel}`}
          </span>
          <span
            className={`type-meta ${
              isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
            }`}
          >
            To: {CONTACT_RECIPIENT}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {steps.map((num) => {
            const meta = STEP_META[num];
            const isCompleted = allComplete || num < step;
            const isActive = !allComplete && num === step;
            const canJumpBack = !allComplete && num < step;

            return (
              <button
                key={num}
                type="button"
                disabled={!canJumpBack}
                onClick={() => {
                  if (canJumpBack) {
                    setErrorBanner(null);
                    setFieldErrors({});
                    setStep(num);
                  }
                }}
                className={`group text-left ${
                  canJumpBack ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div
                  className={`h-0.5 w-full transition-colors ${
                    isCompleted || isActive
                      ? isCreative
                        ? "bg-[#E5241D]"
                        : "bg-[#0F4C5C]"
                      : isCreative
                        ? "bg-[#F6EFEA]/15"
                        : "bg-[#111111]/15"
                  }`}
                />
                <p
                  className={`mt-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? isCreative
                        ? "font-medium text-[#F6EFEA]"
                        : "font-medium text-[#111111]"
                      : isCompleted
                        ? isCreative
                          ? "text-[#D8CCC2] group-hover:text-white"
                          : "text-[#0F4C5C] group-hover:text-[#111111]"
                        : isCreative
                          ? "text-[#B4A69A]/55"
                          : "text-[#5C5C57]/60"
                  }`}
                >
                  {meta.shortLabel}
                </p>
              </button>
            );
          })}
        </div>

        {!allComplete ? (
          <div className="mt-5">
            <h3 className="type-heading-sm">{currentMeta.heading}</h3>
            <p
              className={`type-caption mt-1 ${
                isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
              }`}
            >
              {step === 1
                ? "Pick the category that best fits your project or booking."
                : step === 2
                  ? activeCategory.description
                  : "Add your contact details, review your enquiry, and send."}
            </p>
          </div>
        ) : null}
      </div>
    );
  };

  if (status === "success" && sentInfo) {
    return (
      <div
        className={`${surfaceClasses} ${compact ? "p-6 sm:p-7" : "p-6 sm:p-8"}`}
      >
        {renderProgressHeader(true)}
        <div className="mt-6 flex items-start gap-3">
          <CheckCircle2
            className={`mt-0.5 h-5 w-5 shrink-0 ${
              isCreative ? "text-[#E5241D]" : "text-[#0F4C5C]"
            }`}
            aria-hidden="true"
          />
          <div>
            <p
              className={`type-meta ${
                isCreative ? "text-[#E5241D]" : "text-[#0F4C5C]"
              }`}
            >
              {sentInfo.category}
            </p>
            <h3 className="type-subheading mt-1.5">
              Message sent to {sentInfo.recipient}
            </h3>
            <p
              className={`type-caption mt-2 ${
                isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
              }`}
            >
              Thanks for getting in touch. Your message has been sent and
              I&apos;ll reply to your email directly.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setSentInfo(null);
                setErrorBanner(null);
                setFieldErrors({});
                setStep(1);
              }}
              className={`mt-6 ${secondaryBtnClasses}`}
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`${surfaceClasses} ${compact ? "p-6 sm:p-7" : "p-6 sm:p-8"}`}
    >
      {renderProgressHeader(false)}

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {/* STEP 1: CATEGORY SELECTION */}
      {step === 1 ? (
        <div className="mt-6 space-y-5">
          <div
            role="radiogroup"
            aria-label="Enquiry category"
            className="space-y-5"
          >
            {scope === "all" ? (
              <>
                <div>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                      isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                    }`}
                  >
                    Software &amp; Platforms
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {devCategories.map(renderCategoryCard)}
                  </div>
                </div>
                <div>
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                      isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                    }`}
                  >
                    Creative &amp; Bookings
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {creativeCategories.map(renderCategoryCard)}
                    {generalCategories.map(renderCategoryCard)}
                  </div>
                </div>
              </>
            ) : scope === "developer" ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {devCategories.map(renderCategoryCard)}
                {generalCategories.map(renderCategoryCard)}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {creativeCategories.map(renderCategoryCard)}
                {generalCategories.map(renderCategoryCard)}
              </div>
            )}
          </div>

          {fieldErrors.category ? (
            <p className={errorTextClasses}>{fieldErrors.category}</p>
          ) : null}

          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
              isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/12"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`type-meta ${
                  isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                }`}
              >
                Selected:
              </span>
              <span
                className={`type-meta border px-2.5 py-1 ${
                  isCreative
                    ? "border-[#E5241D]/45 bg-[#E5241D]/15 text-[#F6EFEA]"
                    : "border-[#0F4C5C]/30 bg-[#0F4C5C]/[0.08] text-[#0F4C5C]"
                }`}
              >
                {activeCategory.label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className={primaryBtnClasses}
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* STEP 2: CONTEXT & BRIEF */}
      {step === 2 ? (
        <div className="mt-6 space-y-5">
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5 ${
              isCreative
                ? "border-[#F6EFEA]/15 bg-[#0B0706]/60"
                : "border-[#111111]/12 bg-[#F5F5F5]"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`type-meta ${
                  isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                }`}
              >
                Category:
              </span>
              <span className="type-meta font-medium">
                {activeCategory.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`type-meta cursor-pointer underline underline-offset-4 ${
                isCreative
                  ? "text-[#E5241D] hover:text-white"
                  : "text-[#0F4C5C] hover:text-[#111111]"
              }`}
            >
              Change
            </button>
          </div>

          <div>
            <label htmlFor={`contact-context-${scope}`} className={labelClasses}>
              {activeCategory.contextLabel}
            </label>
            <input
              id={`contact-context-${scope}`}
              name="context"
              type="text"
              value={context}
              onChange={(e) => {
                setContext(e.target.value);
                clearFieldError("context");
              }}
              placeholder={activeCategory.contextPlaceholder}
              className={inputClasses}
            />
            {fieldErrors.context ? (
              <p className={errorTextClasses}>{fieldErrors.context}</p>
            ) : null}
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={`contact-message-${scope}`}
                className={labelClasses}
              >
                Message
              </label>
              <span
                className={`font-mono text-[11px] ${
                  isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                }`}
              >
                {message.trim().length} chars · min 10
              </span>
            </div>
            <textarea
              id={`contact-message-${scope}`}
              name="message"
              required
              rows={compact ? 4 : 5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFieldError("message");
              }}
              placeholder={activeCategory.messagePlaceholder}
              className={inputClasses}
            />
            {fieldErrors.message ? (
              <p className={errorTextClasses}>{fieldErrors.message}</p>
            ) : null}
          </div>

          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
              isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/12"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setFieldErrors({});
                setStep(1);
              }}
              className={secondaryBtnClasses}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className={primaryBtnClasses}
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* STEP 3: CONTACT DETAILS, REVIEW & SEND */}
      {step === 3 ? (
        <div className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`contact-name-${scope}`} className={labelClasses}>
                Name
              </label>
              <input
                id={`contact-name-${scope}`}
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError("name");
                }}
                placeholder="Your full name"
                className={inputClasses}
              />
              {fieldErrors.name ? (
                <p className={errorTextClasses}>{fieldErrors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor={`contact-email-${scope}`} className={labelClasses}>
                Email
              </label>
              <input
                id={`contact-email-${scope}`}
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                placeholder="you@example.com"
                className={inputClasses}
              />
              {fieldErrors.email ? (
                <p className={errorTextClasses}>{fieldErrors.email}</p>
              ) : null}
            </div>
          </div>

          {/* Enquiry Summary */}
          <div
            className={`space-y-3 border p-4 ${
              isCreative
                ? "border-[#F6EFEA]/15 bg-[#0B0706]/60"
                : "border-[#111111]/12 bg-[#F5F5F5]"
            }`}
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
              }`}
            >
              Enquiry Summary
            </p>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="type-caption font-medium">
                  {activeCategory.label}
                </p>
                {context.trim() ? (
                  <p
                    className={`type-caption mt-0.5 ${
                      isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
                    }`}
                  >
                    {context.trim()}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`type-meta shrink-0 cursor-pointer underline underline-offset-4 ${
                  isCreative
                    ? "text-[#E5241D] hover:text-white"
                    : "text-[#0F4C5C] hover:text-[#111111]"
                }`}
              >
                Edit
              </button>
            </div>

            <div
              className={`flex items-start justify-between gap-4 border-t pt-3 ${
                isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/10"
              }`}
            >
              <p
                className={`type-caption line-clamp-3 ${
                  isCreative ? "text-[#D8CCC2]" : "text-[#5C5C57]"
                }`}
              >
                {message.trim()}
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`type-meta shrink-0 cursor-pointer underline underline-offset-4 ${
                  isCreative
                    ? "text-[#E5241D] hover:text-white"
                    : "text-[#0F4C5C] hover:text-[#111111]"
                }`}
              >
                Edit
              </button>
            </div>
          </div>

          {status === "error" && errorBanner ? (
            <div
              role="alert"
              className={`border p-4 ${
                isCreative
                  ? "border-[#E5241D]/50 bg-[#E5241D]/10 text-[#F6EFEA]"
                  : "border-[#B91C1C]/35 bg-[#FEF2F2] text-[#111111]"
              }`}
            >
              <p className="type-caption">{errorBanner}</p>
              {fallbackMailto ? (
                <a
                  href={fallbackMailto}
                  className={`type-button mt-3 inline-flex items-center gap-1.5 underline underline-offset-4 ${
                    isCreative
                      ? "text-[#F6EFEA] hover:text-[#E5241D]"
                      : "text-[#0F4C5C] hover:text-[#111111]"
                  }`}
                >
                  <span>Open Prefilled Email to {CONTACT_RECIPIENT}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}

          <div
            className={`border-t pt-5 ${
              isCreative ? "border-[#F6EFEA]/12" : "border-[#111111]/12"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setErrorBanner(null);
                  setFieldErrors({});
                  setStep(2);
                }}
                className={secondaryBtnClasses}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                disabled={status === "submitting"}
                className={primaryBtnClasses}
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Enquiry"}
                </span>
              </button>
            </div>

            <p
              className={`type-meta mt-4 text-right ${
                isCreative ? "text-[#B4A69A]" : "text-[#5C5C57]"
              }`}
            >
              Delivering to {CONTACT_RECIPIENT}
            </p>
          </div>
        </div>
      ) : null}
    </form>
  );
}
