"use client";

import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { useI18n } from "@/i18n";

export function TechStackSection() {
  const { t } = useI18n();

  return (
    <Section id="stack">
      <SectionTitle
        title={t.techStack.title}
        subtitle={t.techStack.subtitle}
        centered
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.techStack.categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              {cat.name}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.techs.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
