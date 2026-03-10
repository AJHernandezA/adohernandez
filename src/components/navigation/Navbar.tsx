"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Moon, Sun, Globe } from "lucide-react";
import { cn, buildWAUrl } from "@/lib/utils";
import { WHATSAPP_CONFIG } from "@/config/whatsapp";
import { useThemePreset } from "@/hooks/useThemePreset";
import { useI18n } from "@/i18n";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle: toggleTheme } = useThemePreset();
  const { locale, toggle: toggleLocale, t } = useI18n();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const waUrl = buildWAUrl(
    WHATSAPP_CONFIG.phone,
    WHATSAPP_CONFIG.templates.general,
  );

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight text-text-primary"
        >
          AH<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {t.navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-text-muted transition-colors hover:bg-surface hover:text-text-primary"
            aria-label="Toggle language"
          >
            <Globe size={14} />
            {locale === "es" ? "EN" : "ES"}
          </button>
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-text-muted transition-colors hover:bg-surface hover:text-text-primary"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {t.navbar.cta}
          </a>
        </div>

        <button
          className="rounded-md p-2 text-text-secondary md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {t.navbar.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-secondary"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-accent px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t.navbar.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
