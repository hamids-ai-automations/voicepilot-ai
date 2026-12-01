import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import {
  AUTHOR_GITHUB_URL,
  AUTHOR_PORTFOLIO_URL,
  LANDING_FAQS,
  REPO_URL,
  getSiteUrl,
} from "@/lib/seo-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VoicePilot AI — AI Voice Calling Agents & Lead Intelligence",
    template: "%s | VoicePilot AI",
  },
  description:
    "Open-source AI voice calling platform for automated outbound campaigns, 24/7 inbound AI receptionist, RAG knowledge base, and real-time lead scoring.",
  keywords: [
    "AI voice calling platform",
    "AI voice agents",
    "self-hosted voice AI",
    "open source voice AI",
    "automated outbound calling",
    "AI receptionist",
    "conversational AI",
    "lead intelligence engine",
    "real-time lead scoring",
    "call center automation",
    "RAG knowledge base",
    "Next.js AI SaaS boilerplate",
    "Muhammad Hamid",
  ],
  authors: [{ name: "Muhammad Hamid", url: AUTHOR_GITHUB_URL }],
  creator: "Muhammad Hamid",
  publisher: "Muhammad Hamid",
  applicationName: "VoicePilot AI",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "VoicePilot AI",
    title: "VoicePilot AI — Open-Source AI Voice Calling Agents & Lead Intelligence",
    description:
      "Automate outbound sales campaigns, run a 24/7 inbound AI receptionist, and score leads in real time. Self-hosted Next.js 16, TypeScript, Prisma & Tailwind CSS.",
    images: [
      {
        url: "/og-image.png",
        width: 1280,
        height: 640,
        alt: "VoicePilot AI — Open-Source AI Voice Calling Agents & Lead Intelligence Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VoicePilot AI — AI Voice Calling Agents & Lead Intelligence",
    description:
      "Open-source AI voice calling platform that qualifies leads, books appointments, and runs outbound campaigns 24/7.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#052e1b",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "VoicePilot AI",
      description:
        "Open-source AI voice calling agents and lead intelligence platform.",
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#author`,
      name: "Muhammad Hamid",
      jobTitle: "AI Automation & Full-Stack Engineer",
      url: AUTHOR_GITHUB_URL,
      sameAs: [AUTHOR_GITHUB_URL, AUTHOR_PORTFOLIO_URL],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "VoicePilot AI",
      url: siteUrl,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Linux, macOS, Windows",
      softwareVersion: "1.0.0",
      isAccessibleForFree: true,
      license: "https://opensource.org/licenses/MIT",
      codeRepository: REPO_URL,
      screenshot: `${siteUrl}/og-image.png`,
      description:
        "Self-hosted AI voice calling agents and lead intelligence platform for automating outbound campaigns, 24/7 inbound reception, RAG knowledge answering, and real-time lead qualification.",
      featureList: [
        "Natural, flow-based, and inbound AI voice agents",
        "Real-time 0–100 lead scoring and sentiment analysis",
        "CSV outbound campaign automation and scheduling",
        "RAG Knowledge Base document chunking and indexing",
        "Full call transcripts, AI summaries, and 30-day analytics",
        "Live interactive AI voice call simulator with text-to-speech",
      ],
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0",
        highPrice: "399",
        priceCurrency: "USD",
        offerCount: "4",
      },
      author: {
        "@id": `${siteUrl}/#author`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: LANDING_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
