"use client";

import Link from "next/link";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Container } from "@/components/common/Container";
import { useI18n } from "@/i18n";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center pt-16">
        <Container>
          <div className="py-20 text-center">
            <p className="font-heading text-8xl font-bold text-accent">404</p>
            <h1 className="mt-4 font-heading text-2xl font-semibold text-text-primary">
              {t.notFound.title}
            </h1>
            <p className="mt-2 text-text-secondary">{t.notFound.description}</p>
            <Link
              href="/"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {t.notFound.back}
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
