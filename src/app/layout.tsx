import type { Metadata } from "next";
import { I18nProvider } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adolfo Hernandez — Senior Engineer & AI Consultant",
  description:
    "Portfolio de Adolfo Hernandez Aponte. Senior Software Engineer con +5 años de experiencia. Servicios y asesorías de IA, Full Stack development, automatización.",
  keywords: [
    "AI consulting",
    "software engineer",
    "LLM integration",
    "Colombia",
    "Bogotá",
    "Full Stack",
  ],
  authors: [{ name: "Adolfo Hernandez Aponte" }],
  openGraph: {
    title: "Adolfo Hernandez — Senior Engineer & AI Consultant",
    description:
      "Servicios y asesorías de IA. +5 años en Mercado Libre. Bogotá, Colombia.",
    type: "website",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adolfo Hernandez — Senior Engineer & AI Consultant",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
