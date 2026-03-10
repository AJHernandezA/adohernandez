"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Send,
  Loader2,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Container } from "@/components/common/Container";
import { MOCK_PROFILE } from "@/mocks/data/profile";
import { ContactService } from "@/services/ContactService";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

type Step = "form" | "sending" | "success" | "error";

export default function ContactPage() {
  const [step, setStep] = useState<Step>("form");
  const [error, setError] = useState<string | null>(null);
  const { t } = useI18n();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep("sending");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      await ContactService.submit({
        name: data.get("name") as string,
        email: data.get("email") as string,
        phone: data.get("phone") as string,
        subject: data.get("subject") as string,
        message: data.get("message") as string,
        serviceSlug: data.get("serviceSlug") as string | undefined,
      });
      setStep("success");
    } catch {
      setError(t.contact.form.errorGeneric);
      setStep("error");
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        <Container>
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} /> {t.contact.back}
          </Link>

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left: info */}
            <div className="lg:col-span-2">
              <h1 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
                {t.contact.title}
              </h1>
              <p className="mt-3 text-text-secondary">
                {t.contact.description}
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`https://wa.me/${MOCK_PROFILE.contact.whatsapp}?text=${encodeURIComponent("Hola Adolfo! Me interesa hablar sobre un proyecto.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/10">
                    <MessageCircle size={18} className="text-whatsapp" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      WhatsApp
                    </p>
                    <p className="text-xs text-text-muted">
                      {MOCK_PROFILE.contact.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${MOCK_PROFILE.contact.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted">
                    <Mail size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      Email
                    </p>
                    <p className="text-xs text-text-muted">
                      {MOCK_PROFILE.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-muted">
                    <Phone size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      Teléfono
                    </p>
                    <p className="text-xs text-text-muted">
                      {MOCK_PROFILE.contact.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-border bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  {t.contact.availability}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-success" />
                  <span className="text-sm font-medium text-text-primary">
                    {t.contact.availableLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-text-muted">
                  {t.contact.availableNote}
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              {step === "success" ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
                  <CheckCircle2 size={48} className="text-success" />
                  <h2 className="mt-4 font-heading text-2xl font-bold text-text-primary">
                    {t.contact.success.title}
                  </h2>
                  <p className="mt-2 max-w-sm text-text-secondary">
                    {t.contact.success.description}
                  </p>
                  <Link
                    href="/"
                    className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    {t.contact.success.back}
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 rounded-2xl border border-border bg-surface p-6 md:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium text-text-primary"
                        htmlFor="name"
                      >
                        {t.contact.form.name}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        placeholder="Juan Pérez"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium text-text-primary"
                        htmlFor="email"
                      >
                        {t.contact.form.email}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="juan@empresa.com"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium text-text-primary"
                        htmlFor="phone"
                      >
                        {t.contact.form.phone}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+573001234567"
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium text-text-primary"
                        htmlFor="subject"
                      >
                        {t.contact.form.subject}
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                      >
                        <option value="" disabled>
                          {t.contact.form.subjectPlaceholder}
                        </option>
                        {t.contact.subjects.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="mb-1.5 block text-sm font-medium text-text-primary"
                      htmlFor="message"
                    >
                      {t.contact.form.message}{" "}
                      <span className="text-text-muted">
                        {t.contact.form.messageHint}
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={20}
                      maxLength={2000}
                      rows={5}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={step === "sending"}
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-semibold text-white transition-opacity",
                      step === "sending"
                        ? "cursor-not-allowed opacity-60"
                        : "hover:opacity-90",
                    )}
                  >
                    {step === "sending" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />{" "}
                        {t.contact.form.sending}
                      </>
                    ) : (
                      <>
                        <Send size={16} /> {t.contact.form.submit}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
