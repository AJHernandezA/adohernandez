"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/common/Container";
import { MOCK_PROFILE } from "@/mocks/data/profile";
import { useI18n } from "@/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border bg-surface py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <Link
              href="/"
              className="font-heading text-xl font-bold text-text-primary"
            >
              AH<span className="text-accent">.</span>
            </Link>
            <p className="mt-1 text-sm text-text-muted">{t.footer.tagline}</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={MOCK_PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-text-muted transition-colors hover:bg-accent-muted hover:text-accent"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={MOCK_PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-text-muted transition-colors hover:bg-accent-muted hover:text-accent"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${MOCK_PROFILE.contact.email}`}
              className="rounded-full p-2 text-text-muted transition-colors hover:bg-accent-muted hover:text-accent"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="text-xs text-text-muted">{t.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
