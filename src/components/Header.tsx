"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const sections = ["experience", "work", "stack", "about"] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const other = useLocale() === "pt" ? "en" : "pt";
  const language = (
    <Link href={`/${other}`} hrefLang={other} lang={other} aria-label={t("language")} className="inline-flex min-h-11 items-center px-3 uppercase text-mist-2 transition-colors hover:text-mist">{other}</Link>
  );
  return (
    <header className="wrap flex h-20 items-center justify-between gap-4">
      <a href="#main" className="sr-only focus:not-sr-only">{t("skip")}</a>
      <Link href="#top" className="text-lg font-semibold">Vinicius Trevisan</Link>
      <nav className="hidden items-center text-[15px] md:flex">
        {sections.map((id) => (
          <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-3 text-mist-2 transition-colors hover:text-mist">{t(id)}</a>
        ))}
        {language}
        <a href="#contact" className="btn ml-3 min-h-10 bg-night-raised px-4 text-[15px] hover:bg-[#25403a]">{t("contact")}</a>
      </nav>
      <div className="flex items-center text-[15px] md:hidden">
        {language}
        <details
          onClick={(e) => { if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false; }}
          onKeyDown={(e) => { if (e.key === "Escape") e.currentTarget.open = false; }}
          className="group relative">
          <summary className="btn min-h-11 list-none bg-night-raised px-4 text-[15px] [&::-webkit-details-marker]:hidden">{t("menu")}</summary>
          <nav className="absolute right-0 top-13 z-10 w-52 rounded-xl border bg-night-raised p-2 rule-night">
            {[...sections, "contact" as const].map((id) => (
              <a key={id} href={`#${id}`} className="flex min-h-11 items-center rounded-lg px-3 text-mist">{t(id)}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
