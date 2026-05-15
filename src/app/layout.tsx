import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import AuthProvider from "@/components/common/AuthProvider";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { WebVitals } from "@/components/common/WebVitals";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Koen Vorsters | Developer, Engineer & Innovator',
    template: '%s | Koen Vorsters',
  },
  description: 'Product Engineer specialising in AI agents, IoT systems, and full-stack development. Building high-quality digital solutions with Next.js, Python, and modern cloud infrastructure.',
  keywords: ['Koen Vorsters', 'software engineer', 'AI developer', 'IoT', 'Next.js', 'TypeScript', 'full-stack', 'Belgium'],
  authors: [{ name: 'Koen Vorsters', url: 'https://koenvorsters.dev' }],
  creator: 'Koen Vorsters',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://koenvorsters.dev',
    siteName: 'Koen Vorsters Portfolio',
    title: 'Koen Vorsters | Developer, Engineer & Innovator',
    description: 'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
    images: [
      {
        url: 'https://koenvorsters.dev/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Koen Vorsters — Developer, Engineer & Innovator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koen Vorsters | Developer, Engineer & Innovator',
    description: 'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
    images: ['https://koenvorsters.dev/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Koen Vorsters',
    url: 'https://koenvorsters.dev',
    sameAs: [
      'https://github.com/koenvorsters',
      'https://linkedin.com/in/koenvorsters',
    ],
    jobTitle: 'Product Engineer',
    description:
      'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
    knowsAbout: ['AI Agents', 'IoT', 'Next.js', 'Python', 'TypeScript'],
    address: { '@type': 'PostalAddress', addressCountry: 'BE' },
  };

  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} min-h-full flex flex-col bg-secondary text-text-main`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            <WebVitals />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
