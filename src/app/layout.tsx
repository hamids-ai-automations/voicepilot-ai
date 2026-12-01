import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://voicepilot-ai.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VoicePilot AI — AI Voice Calling Agents & Lead Intelligence Platform",
    template: "%s | VoicePilot AI",
  },
  description:
    "VoicePilot AI is an open-source AI voice calling platform that automates outbound campaigns, inbound reception and lead qualification with human-sounding AI voice agents. Built with Next.js 16, TypeScript, Prisma and Tailwind CSS.",
  keywords: [
    "AI voice calling platform",
    "AI voice agents",
    "voice AI SaaS",
    "lead intelligence",
    "automated outbound calling",
    "AI receptionist",
    "conversational AI",
    "call center automation",
    "lead qualification software",
    "AI cold calling",
    "Next.js SaaS boilerplate",
    "open source voice AI",
    "Muhammad Hamid",
  ],
  authors: [{ name: "Muhammad Hamid" }],
  creator: "Muhammad Hamid",
  publisher: "Muhammad Hamid",
  applicationName: "VoicePilot AI",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "VoicePilot AI",
    title: "VoicePilot AI — AI Voice Calling Agents & Lead Intelligence Platform",
    description:
      "Automate outbound campaigns, inbound reception and lead qualification with human-sounding AI voice agents. Open source, self-hosted, production-ready.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoicePilot AI — AI Voice Calling Agents & Lead Intelligence",
    description:
      "Human-sounding AI voice agents that qualify leads, book appointments and run calling campaigns 24/7. Open source and self-hosted.",
    creator: "@muhammadhamid",
  },
  icons: {
    icon: "/icon.png",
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VoicePilot AI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "AI voice calling agents and lead intelligence platform for automating outbound campaigns, inbound reception and lead qualification.",
  offers: {
    "@type": "Offer",
    price: "49",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Muhammad Hamid",
    url: "https://github.com/muhammadhamid",
  },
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
