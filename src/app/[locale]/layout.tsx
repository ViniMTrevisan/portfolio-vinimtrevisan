import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { site } from "@/site";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const title = t("title");
  const description = t("description");
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "Vinicius Trevisan" }];
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: "Vinicius Meier Trevisan" }],
    alternates: { canonical: `/${locale}`, languages: { en: "/en", pt: "/pt" } },
    openGraph: { title, description, type: "website", url: `/${locale}`, locale: locale === "pt" ? "pt_BR" : "en_US", siteName: "Vinicius Trevisan", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const viewport: Viewport = { themeColor: "#10201c" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <html lang={locale === "pt" ? "pt-BR" : "en"} className={`${figtree.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
