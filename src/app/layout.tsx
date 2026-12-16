import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQS, INSTAGRAM_URL, SITE_URL } from "@/data/siteData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101411",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Beatriz Alcaças | Psicóloga Clínica Online — Abordagem Fenomenológico-Existencial",
  description:
    "Psicoterapia 100% online para adolescentes e adultos com Beatriz Alcaças (CRP 06/223068). Atendimento acolhedor na abordagem Fenomenológico-Existencial para ansiedade, autoconhecimento, autoestima e relações.",
  keywords: [
    "psicóloga online",
    "terapia online",
    "psicologia fenomenológico-existencial",
    "psicologia humanista",
    "Beatriz Alcaças",
    "psicóloga CRP 06/223068",
    "terapia para ansiedade",
    "autoconhecimento",
    "psicoterapia adolescentes e adultos",
  ],
  authors: [{ name: "Beatriz Alcaças — Psicóloga Clínica (CRP 06/223068)" }],
  icons: {
    icon: "/beatriz-logo-mark.png",
    apple: "/beatriz-logo-mark.png",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Beatriz Alcaças — Psicologia Clínica",
    title: "Beatriz Alcaças | Psicóloga Clínica Online — CRP 06/223068",
    description:
      "Um espaço para você ser, sentir e se compreender, sem precisar ter todas as respostas. Psicoterapia online na abordagem Fenomenológico-Existencial & Humanista.",
    url: SITE_URL,
    images: [
      {
        url: "/beatriz.jpg",
        alt: "Beatriz Alcaças — Psicóloga Clínica CRP 06/223068",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beatriz Alcaças | Psicóloga Clínica Online — CRP 06/223068",
    description:
      "Psicoterapia 100% online na abordagem Fenomenológico-Existencial para adolescentes e adultos.",
    images: ["/beatriz.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Psychologist", "ProfessionalService"],
        "@id": `${SITE_URL}/#psychologist`,
        name: "Beatriz Alcaças — Psicóloga Clínica",
        alternateName: "Psi Beatriz Alcaças",
        description:
          "Psicóloga clínica (CRP 06/223068) com atuação 100% online para adolescentes e adultos, fundamentada na abordagem Fenomenológico-Existencial.",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/beatriz.jpg`,
        identifier: "CRP 06/223068",
        medicalSpecialty: "Psychotherapy",
        knowsAbout: [
          "Psicologia Fenomenológico-Existencial",
          "Psicologia Humanista",
          "Ansiedade",
          "Autoconhecimento",
          "Autoestima",
          "Depressão",
          "Relacionamentos e Vínculos Afetivos",
          "Luto e Elaboração Emocional",
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Universidade Anhembi Morumbi" },
          { "@type": "CollegeOrUniversity", name: "Universidade Anhanguera" },
        ],
        areaServed: { "@type": "Country", name: "Brasil" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceType: "Psicoterapia Online por Videochamada",
          availableLanguage: "Portuguese",
        },
        sameAs: [INSTAGRAM_URL],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${cormorant.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
