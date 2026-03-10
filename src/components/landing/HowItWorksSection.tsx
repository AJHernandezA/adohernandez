"use client";

import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { useI18n } from "@/i18n";

export function HowItWorksSection() {
  const { t } = useI18n();

  return (
    <Section id="como-funciona" className="bg-surface">
      <SectionTitle
        title={t.howItWorks.title}
        subtitle={t.howItWorks.subtitle}
        centered
      />
      <div className="relative grid gap-8 md:grid-cols-4">
        {/* connector line */}
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-border md:block" />

        {t.howItWorks.steps.map((step) => (
          <div
            key={step.number}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent bg-background">
              <span className="font-heading text-lg font-bold text-accent">
                {step.number}
              </span>
            </div>
            <h3 className="mt-4 font-heading text-base font-semibold text-text-primary">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
