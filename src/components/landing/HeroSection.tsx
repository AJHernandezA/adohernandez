"use client";

import { ArrowDown, MessageCircle } from "lucide-react";
import { MOCK_PROFILE } from "@/mocks/data/profile";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { openWhatsApp } = useWhatsApp();
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 pt-16">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Accent blob */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-[0.06] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Available badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              MOCK_PROFILE.available
                ? "animate-pulse-dot bg-success"
                : "bg-text-muted",
            )}
          />
          {t.hero.badge}
        </div>

        {/* Name */}
        <h1 className="font-heading text-5xl font-bold tracking-tight text-text-primary md:text-7xl lg:text-8xl">
          {t.hero.name}
          <span className="text-accent">.</span>
        </h1>

        {/* Title */}
        <p className="mt-4 font-heading text-xl font-medium text-text-secondary md:text-2xl">
          {t.hero.title}
        </p>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
          {t.hero.description}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#servicios"
            className="w-full rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-80 sm:w-auto"
          >
            {t.hero.cta.primary}
          </a>
          <button
            onClick={() => openWhatsApp("general")}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface px-8 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:bg-accent-muted sm:w-auto"
          >
            <MessageCircle size={16} className="text-whatsapp" />
            {t.hero.cta.secondary}
          </button>
        </div>

        {/* Stack tags */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {MOCK_PROFILE.stack.slice(0, 8).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-text-muted"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
