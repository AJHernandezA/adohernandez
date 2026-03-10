"use client";

import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { CONTENT } from "@/constants/content";
import { MOCK_SERVICES } from "@/mocks/data/services";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { formatCOPApprox, cn } from "@/lib/utils";

export function PricingSection() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <Section id="precios" className="bg-surface">
      <SectionTitle
        title={CONTENT.pricing.title}
        subtitle={CONTENT.pricing.subtitle}
        centered
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_SERVICES.map((service) => (
          <div
            key={service.id}
            className={cn(
              "flex flex-col rounded-2xl border bg-background p-6",
              service.isPopular
                ? "border-accent shadow-lg shadow-accent/10"
                : "border-border",
            )}
          >
            {service.isPopular && (
              <div className="mb-4 text-center">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  Más popular
                </span>
              </div>
            )}

            <h3 className="font-heading text-lg font-semibold text-text-primary">
              {service.title}
            </h3>
            <p className="mt-1 text-sm text-text-muted">{service.duration}</p>

            <div className="my-4 border-t border-border pt-4">
              <span className="font-heading text-3xl font-bold text-text-primary">
                {formatCOPApprox(service.price)}
              </span>
              <span className="ml-1 text-sm text-text-muted">COP</span>
            </div>

            <ul className="mb-6 flex-1 space-y-2.5">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <Check size={14} className="mt-0.5 shrink-0 text-success" />
                  {feature}
                </li>
              ))}
            </ul>

            {service.ctaType === "whatsapp" ? (
              <button
                onClick={() => openWhatsApp("service", service.title)}
                className="flex items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle size={15} />
                Consultar por WhatsApp
              </button>
            ) : (
              <Link
                href={`/checkout?service=${service.slug}`}
                className="rounded-full bg-accent py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Contratar ahora
              </Link>
            )}
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-text-muted">
        {CONTENT.pricing.note}
      </p>
    </Section>
  );
}
