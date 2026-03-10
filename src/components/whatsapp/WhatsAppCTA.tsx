"use client";

import { MessageCircle } from "lucide-react";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { useI18n } from "@/i18n";

export function WhatsAppCTA() {
  const { openWhatsApp } = useWhatsApp();
  const { t } = useI18n();

  return (
    <Section id="contacto" className="bg-accent-muted">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp/10">
            <MessageCircle size={32} className="text-whatsapp" />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
              {t.whatsappCta.title}
            </h2>
            <p className="mt-3 text-lg text-text-secondary">
              {t.whatsappCta.subtitle}
            </p>
          </div>
          <button
            onClick={() => openWhatsApp("general")}
            className="flex items-center gap-3 rounded-full bg-whatsapp px-8 py-4 text-base font-semibold text-white shadow-lg shadow-whatsapp/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-whatsapp/40"
          >
            <MessageCircle size={20} />
            {t.whatsappCta.button}
          </button>
          <p className="text-sm text-text-muted">{t.whatsappCta.note}</p>
        </div>
      </Container>
    </Section>
  );
}
