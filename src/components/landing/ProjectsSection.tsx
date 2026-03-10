"use client";

import Link from "next/link";
import { ExternalLink, FlaskConical, Globe } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionTitle } from "@/components/common/SectionTitle";
import { MOCK_PROFILE } from "@/mocks/data/profile";
import { useI18n } from "@/i18n";

export function ProjectsSection() {
  const { t } = useI18n();
  const production = MOCK_PROFILE.projects.filter(
    (p) => p.type === "production",
  );
  const study = MOCK_PROFILE.projects.filter((p) => p.type === "study");

  const TYPE_CONFIG = {
    production: {
      label: t.projects.typeProduction,
      icon: Globe,
      className: "bg-success/10 text-success border-success/20",
    },
    study: {
      label: t.projects.typeStudy,
      icon: FlaskConical,
      className: "bg-accent-muted text-accent border-accent/20",
    },
  };
  const STATUS_BADGE = {
    live: { label: t.projects.statusLive, className: "text-success" },
    delivered: {
      label: t.projects.statusDelivered,
      className: "text-text-muted",
    },
  };

  return (
    <Section id="proyectos">
      <SectionTitle title={t.projects.title} subtitle={t.projects.subtitle} />

      <div className="mb-3 flex items-center gap-2">
        <Globe size={14} className="text-success" />
        <span className="text-sm font-semibold text-text-primary">
          {t.projects.production}
        </span>
      </div>
      <div className="mb-10 grid gap-5 md:grid-cols-2">
        {production.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            typeConfig={TYPE_CONFIG}
            statusBadge={STATUS_BADGE}
          />
        ))}
      </div>

      <div className="mb-3 flex items-center gap-2">
        <FlaskConical size={14} className="text-accent" />
        <span className="text-sm font-semibold text-text-primary">
          {t.projects.study}
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {study.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            compact
            typeConfig={TYPE_CONFIG}
            statusBadge={STATUS_BADGE}
          />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  compact = false,
  typeConfig,
  statusBadge,
}: {
  project: (typeof MOCK_PROFILE.projects)[number];
  compact?: boolean;
  typeConfig: Record<
    string,
    {
      label: string;
      icon: React.ComponentType<{ size?: number }>;
      className: string;
    }
  >;
  statusBadge: Record<string, { label: string; className: string }>;
}) {
  const typeConf = typeConfig[project.type];
  const statusConf = statusBadge[project.status];
  const hasUrl = Boolean(project.url);

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-background p-5 transition-all hover:border-accent hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`font-heading font-semibold text-text-primary ${compact ? "text-base" : "text-lg"}`}
            >
              {project.name}
            </h3>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${typeConf.className}`}
            >
              <typeConf.icon size={10} />
              {typeConf.label}
            </span>
          </div>

          <div className="mt-0.5 flex items-center gap-2">
            <span className="text-xs text-text-muted">{project.role}</span>
            <span className="text-text-muted">·</span>
            <span className={`text-xs font-medium ${statusConf.className}`}>
              {statusConf.label}
            </span>
          </div>

          <p
            className={`mt-2 leading-relaxed text-text-secondary ${compact ? "text-xs" : "text-sm"}`}
          >
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border px-2 py-0.5 text-xs text-text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {hasUrl && (
          <Link
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full p-2 text-text-muted transition-colors group-hover:bg-accent-muted group-hover:text-accent"
            aria-label={`View ${project.name}`}
          >
            <ExternalLink size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}
