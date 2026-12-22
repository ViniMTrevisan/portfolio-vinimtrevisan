import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import CopyButton from "@/components/CopyButton";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Stack from "@/components/Stack";
import { cvFor, site } from "@/site";

type Other = { name: string; d: string; href: string };

const out = { target: "_blank", rel: "noopener noreferrer" };
const h3 = "poster text-[64px] md:text-[clamp(80px,8vw,116px)]";

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();

  return (
    <div id="top" className="relative">
      <Header />
      <main id="main">
        <Stack />
        <Experience />

        <section id="work" className="bg-white py-20 md:py-32">
          <div className="wrap">
            <h2 className="poster text-[clamp(72px,20vw,96px)] md:text-[clamp(110px,12vw,176px)]">{t("Work.title")}</h2>
            <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-2 lg:gap-5">
              <article className="in flex flex-col rounded-[32px] bg-ink p-6 text-white md:p-10">
                <h3 className={h3}>Kybernus</h3>
                <p className="mt-5 max-w-[32rem] text-[18px] leading-7">{t("Work.kybernus")}</p>
                <p className="mt-10"><span className="poster block text-[128px] text-pink md:text-[200px]">40+</span><span className="mt-4 block text-[18px] font-medium">{t("Work.kfact")}</span></p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#26365c] p-2 pl-5">
                  <code className="font-mono text-[15px]">npx kybernus@latest init</code>
                  <CopyButton value="npx kybernus@latest init" label={t("Work.copy")} done={t("Work.copied")} className="btn min-h-11 rounded-xl bg-white px-4 text-[15px] text-ink hover:bg-sky" />
                </div>
                <div className="mt-6 flex gap-3">
                  <a href={site.kybernus} {...out} className="btn bg-[#26365c] hover:bg-[#33456f]">{t("Work.site")}<ArrowUpRight aria-hidden size={18} /></a>
                  <a href={site.kybernusCode} {...out} className="btn bg-[#26365c] hover:bg-[#33456f]">{t("Work.code")}<ArrowUpRight aria-hidden size={18} /></a>
                </div>
              </article>
              <article className="in flex flex-col rounded-[32px] bg-mint p-6 md:p-10">
                <h3 className={h3}>Vanguarda</h3>
                <p className="mt-5 max-w-[32rem] text-[18px] leading-7">{t("Work.vanguarda")}</p>
                <p className="mt-10"><span className="poster block text-[128px] md:text-[200px]">100</span><span className="mt-4 block text-[18px] font-medium">{t("Work.vfact")}</span></p>
                <div aria-hidden className="mt-8 grid grid-cols-[repeat(20,1fr)] gap-1 md:gap-1.5">
                  {Array.from({ length: 100 }, (_, i) => <span key={i} className="aspect-square rounded-[3px] bg-ink" />)}
                </div>
                <div className="mt-auto pt-6"><a href={site.vanguarda} {...out} className="btn bg-ink text-white hover:bg-[#26365c]">{t("Work.code")}<ArrowUpRight aria-hidden size={18} /></a></div>
              </article>
            </div>
            <ul className="mt-12 md:mt-20">
              {(t.raw("Work.others") as Other[]).map((p) => {
                const row = "grid gap-1 border-t-2 border-ink py-5 md:grid-cols-[1fr_1.4fr_160px] md:items-baseline md:gap-8";
                const inner = (
                  <>
                    <h3 className="font-display text-[28px] font-bold leading-9 tracking-[-0.02em]">{p.name}</h3>
                    <p className="text-[18px] leading-7">{p.d}</p>
                    <span className="inline-flex items-center gap-1 text-[17px] font-medium md:justify-end">{p.href ? <>{t("Work.code")}<ArrowUpRight aria-hidden size={18} /></> : t("Work.private")}</span>
                  </>
                );
                return <li key={p.name}>{p.href ? <a href={p.href} {...out} className={`${row} transition-colors hover:bg-sun`}>{inner}</a> : <div className={row}>{inner}</div>}</li>;
              })}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="overflow-hidden bg-coral pt-20 md:pt-32">
        <div className="wrap">
          <h2 className="max-w-[24rem] text-[26px] font-semibold leading-8 md:max-w-[34rem] md:text-[36px] md:leading-[44px]">{t("Contact.title")}</h2>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={`mailto:${site.email}`} className="btn bg-ink text-white hover:bg-[#26365c]">{site.email}</a>
            <CopyButton value={site.email} label={t("Contact.copy")} done={t("Contact.copied")} className="btn bg-white hover:bg-sky" />
            <a href={site.linkedin} {...out} className="btn bg-white hover:bg-sky">LinkedIn</a>
            <a href={site.github} {...out} className="btn bg-white hover:bg-sky">GitHub</a>
            <a href={cvFor(locale)} download className="btn bg-white hover:bg-sky">{t("Contact.cv")}</a>
          </div>
          <p aria-hidden className="poster mt-16 text-[31vw] md:mt-24 md:text-[33vw] 2xl:text-[490px]">Vinicius<br />Trevisan</p>
          <p className="py-6 text-[15px]">{t("Contact.rights", { year: new Date().getFullYear() })}</p>
        </div>
      </footer>
    </div>
  );
}
