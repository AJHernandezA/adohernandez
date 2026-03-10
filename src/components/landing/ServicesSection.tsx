"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { MOCK_SERVICES } from "@/mocks/data/services";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import type { Service, ServiceCategory } from "@/types/service";
import type { LocaleContent } from "@/i18n/types";

function ServiceCard({
  service,
  labels,
}: {
  service: Service;
  labels: LocaleContent["services"];
}) {
  const { openWhatsApp } = useWhatsApp();
  const Icon =
    (
      LucideIcons as unknown as Record<
        string,
        React.ComponentType<{ size?: number; className?: string }>
      >
    )[service.icon] ?? LucideIcons.Sparkles;

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg",
        service.isPopular && "border-accent",
      )}
    >
      {service.isPopular && (
        <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          {labels.popular}
        </span>
      )}

      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-muted">
        <Icon size={22} className="text-accent" />
      </div>

      <h3 className="font-heading text-lg font-semibold text-text-primary">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
        {service.shortDescription}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <p className="text-xs text-text-muted">{service.duration}</p>

        <button
          onClick={() => openWhatsApp("service", service.title)}
          className="flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          <MessageCircle size={13} />
          {labels.cta.consult}
        </button>
      </div>

      <Link
        href={`/services/${service.slug}`}
        className="mt-3 flex items-center gap-1 text-xs text-text-muted transition-colors hover:text-accent"
      >
        {labels.details} <ArrowRight size={12} />
      </Link>
    </div>
  );
}

type FilterId = ServiceCategory | "all";

export function ServicesSection() {
  const [active, setActive] = useState<FilterId>("all");
  const { t } = useI18n();

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: t.services.allFilter },
    ...(t.services.categories as { id: FilterId; label: string }[]),
  ];

  const filtered =
    active === "all"
      ? MOCK_SERVICES
      : MOCK_SERVICES.filter((s) => s.category === active);

  return (
    <Section id="servicios">
      <SectionTitle title={t.services.title} subtitle={t.services.subtitle} />

      {/* Category tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActive(f.id as FilterId)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              active === f.id
                ? "border-accent bg-accent text-white"
                : "border-border text-text-secondary hover:border-accent hover:text-accent",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <ServiceCard key={service.id} service={service} labels={t.services} />
        ))}
      </div>
    </Section>
  );
}
