"use client";

import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { useI18n } from "@/i18n";

export function StatsBar() {
  const { t } = useI18n();

  return (
    <Section
      id="stats"
      className="border-y border-border bg-surface py-12 md:py-16"
    >
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {t.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <p className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-text-primary">
                {stat.label}
              </p>
              {stat.detail && (
                <p className="mt-0.5 text-xs text-text-muted">{stat.detail}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
