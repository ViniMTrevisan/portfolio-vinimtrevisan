"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const sections = ["experience", "work", "about"] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const other = useLocale() === "pt" ? "en" : "pt";
  const language = (
    <Link href={`/${other}`} hrefLang={other} lang={other} aria-label={t("language")} className="inline-flex min-h-11 items-center px-3 uppercase font-medium underline-offset-4 hover:underline">{other}</Link>
  );
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex h-20 items-center justify-between gap-4">
      <a href="#main" className="sr-only focus:not-sr-only">{t("skip")}</a>
      <Link href="#top" className="text-lg font-semibold">Vinicius Trevisan</Link>
      <nav className="hidden items-center text-[15px] md:flex">
        {sections.map((id) => (
          <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-3 font-medium underline-offset-4 hover:underline">{t(id)}</a>
        ))}
        {language}
        <a href="#contact" className="btn ml-3 min-h-10 bg-white px-4 text-[15px] hover:bg-[#eef3fa]">{t("contact")}</a>
      </nav>
      <div className="flex items-center text-[15px] md:hidden">
        {language}
        <details
          onClick={(e) => { if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false; }}
          onKeyDown={(e) => { if (e.key === "Escape") e.currentTarget.open = false; }}
          className="group relative">
          <summary className="btn min-h-11 list-none bg-white px-4 text-[15px] [&::-webkit-details-marker]:hidden">{t("menu")}</summary>
          <nav className="absolute right-0 top-13 z-10 w-52 rounded-2xl bg-white p-2">
            {[...sections, "contact" as const].map((id) => (
              <a key={id} href={`#${id}`} className="flex min-h-11 items-center rounded-lg px-3">{t(id)}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
