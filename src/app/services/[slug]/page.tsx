"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { ServicesService } from "@/services/ServicesService";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { Container } from "@/components/common/Container";
import { useI18n } from "@/i18n";
import { useParams } from "next/navigation";

export default function ServiceDetailPage() {
  const { t } = useI18n();
  const params = useParams<{ slug: string }>();
  const service = ServicesService.getBySlug(params.slug);
  if (!service) notFound();

  const related = ServicesService.getRelated(service.relatedSlugs ?? []);
  const Icon =
    (
      LucideIcons as unknown as Record<
        string,
        React.ComponentType<{ size?: number; className?: string }>
      >
    )[service.icon] ?? LucideIcons.Sparkles;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <Container>
          <Link
            href="/#servicios"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} /> {t.serviceDetail.back}
          </Link>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-muted">
                <Icon size={28} className="text-accent" />
              </div>
              <h1 className="font-heading text-4xl font-bold text-text-primary md:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg text-text-secondary">
                {service.shortDescription}
              </p>

              <div className="prose mt-8 max-w-none">
                <p className="text-base leading-relaxed text-text-secondary">
                  {service.longDescription}
                </p>
              </div>

              <div className="mt-8">
                <h2 className="font-heading text-xl font-semibold text-text-primary">
                  {t.serviceDetail.includes}
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10">
                        <Check size={12} className="text-success" />
                      </span>
                      <span className="text-text-secondary">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {related.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-heading text-xl font-semibold text-text-primary">
                    {t.serviceDetail.related}
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {related.map((r) => (
                      <Link
                        key={r.id}
                        href={`/services/${r.slug}`}
                        className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                      >
                        <p className="text-sm font-semibold text-text-primary">
                          {r.title}
                        </p>
                        <p className="mt-1 text-xs text-text-muted">
                          {r.duration}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-border bg-surface p-6">
                <p className="text-sm text-text-muted">{t.services.duration}</p>
                <p className="mt-0.5 font-heading text-base font-semibold text-text-primary">
                  {service.duration}
                </p>

                <div className="my-4 border-t border-border pt-4">
                  <p className="text-sm text-text-muted">
                    {t.serviceDetail.investment}
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {t.serviceDetail.investmentNote}
                  </p>
                </div>

                <a
                  href={`https://wa.me/573145429669?text=${encodeURIComponent(`Hola Adolfo! Me interesa el servicio: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <MessageCircle size={16} /> {t.serviceDetail.ctaWhatsapp}
                </a>

                <p className="mt-3 text-center text-xs text-text-muted">
                  {t.serviceDetail.guarantee}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
