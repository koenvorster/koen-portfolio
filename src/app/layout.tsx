import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import AuthProvider from "@/components/common/AuthProvider";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { WebVitals } from "@/components/common/WebVitals";
import { Analytics } from "@vercel/analytics/next";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { LocaleProvider } from "@/components/common/LocaleProvider";
import { getServerLocale } from "@/lib/locale";
import { getPersonJsonLd, getRootMetadata } from "@/lib/metadata";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return getRootMetadata(locale);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();
  const personJsonLd = getPersonJsonLd(locale);

  return (
    <html lang={locale} className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.className} min-h-full flex flex-col bg-secondary text-text-main`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            <LocaleProvider initialLocale={locale}>
              <WebVitals />
              <Analytics />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </LocaleProvider>
          </AuthProvider>
        </ThemeProvider>
        <ChatWidget />
      </body>
    </html>
  );
}
