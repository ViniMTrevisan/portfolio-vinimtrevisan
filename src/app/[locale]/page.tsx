import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import AgentRun from "@/components/AgentRun";
import BeforeAfter from "@/components/BeforeAfter";
import CopyButton from "@/components/CopyButton";
import Header from "@/components/Header";
import { cvFor, site } from "@/site";

type Job = { company: string; role: string; period: string; summary: string; stack: string[]; items: { t: string; d: string }[] };
type Other = { name: string; d: string; stack: string; href: string };
type Group = { t: string; i: string };

const h2 = "text-[34px] leading-[1.1] tracking-[-0.02em] md:text-[48px]";

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-8 items-center gap-1 font-medium text-leaf">
      {children}
      <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} />
    </a>
  );
}

function Groups({ title, groups }: { title: string; groups: Group[] }) {
  return (
    <div>
      <h3 className="text-xl">{title}</h3>
      <dl className="mt-4">
        {groups.map((g) => (
          <div key={g.t} className="grid grid-cols-[96px_1fr] gap-4 border-t py-4 text-[17px] leading-6 rule">
            <dt className="text-ink-3">{g.t}</dt>
            <dd>{g.i}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();
  const cv = cvFor(locale);
  const money = (n: number) => n.toLocaleString(locale === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: 2 });

  return (
    <div id="top">
      <div className="on-night bg-night text-mist">
        <Header />
      </div>

      <main id="main">
        <div className="on-night bg-night text-mist">
        <section className="wrap grid items-center gap-12 pb-16 pt-10 md:pb-24 md:pt-12 lg:min-h-[min(calc(100svh-80px),760px)] lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-[40px] leading-[1.05] tracking-[-0.025em] sm:text-[52px] xl:text-[64px]">{t("Hero.title")}</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-7 text-mist-2 md:text-xl md:leading-[30px]">{t("Hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#experience" className="btn bg-mist text-ink hover:bg-white">{t("Hero.cta_work")}</a>
              <a href={cv} download className="btn border edge-night hover:bg-night-raised">
                <Download aria-hidden size={18} strokeWidth={1.5} />
                {t("Hero.cta_cv")}
              </a>
            </div>
            <div className="mt-4 flex gap-6 text-mist-2">
              {[["GitHub", site.github], ["LinkedIn", site.linkedin]].map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 transition-colors hover:text-mist">{name}<ArrowUpRight aria-hidden size={16} strokeWidth={1.5} /></a>
              ))}
            </div>
          </div>
          <AgentRun />
        </section>
        </div>

        <section id="experience" className="wrap py-14 md:py-28">
          <h2 className={h2}>{t("Experience.title")}</h2>
          {(t.raw("Experience.jobs") as Job[]).map((job, i) => (
            <article key={job.company} className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <div className="self-start lg:sticky lg:top-8">
                <h3 className="text-[26px] leading-8">{job.company}</h3>
                <p className="mt-1 text-[17px] leading-6 text-ink-2">{job.role}</p>
                <p className="text-[17px] leading-6 text-ink-3">{job.period}</p>
                <p className="mt-4 text-[15px] leading-6 text-ink-3">{job.stack.join(", ")}</p>
              </div>
              <div>
                <p className="text-xl leading-[30px] md:text-[22px] md:leading-8">{job.summary}</p>
                {i === 0 && <BeforeAfter />}
                <dl className="mt-8">
                  {job.items.map((item) => (
                    <div key={item.t} className="grid gap-1 border-t py-5 rule sm:grid-cols-[200px_1fr] sm:gap-6">
                      <dt className="text-[17px] font-semibold leading-6">{item.t}</dt>
                      <dd className="text-[17px] leading-[26px] text-ink-2">{item.d}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </section>

        <section id="work" className="bg-raised py-14 md:py-28">
          <div className="wrap">
            <h2 className={h2}>{t("Work.title")}</h2>

            <article className="mt-10 grid items-center gap-8 rounded-2xl bg-card p-5 sm:p-8 md:mt-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-[28px] leading-9">Kybernus</h3>
                <p className="text-[17px] text-ink-3">{t("Work.kybernus.tag")}</p>
                <p className="mt-4 text-[17px] leading-[26px] text-ink-2">{t("Work.kybernus.d")}</p>
                <p className="mt-4 text-[17px] font-semibold leading-6">{t("Work.kybernus.fact")}</p>
                <div className="mt-5 flex gap-6">
                  <Out href={site.kybernus}>{t("Work.site")}</Out>
                  <Out href={site.kybernusCode}>{t("Work.code")}</Out>
                </div>
              </div>
              <div className="on-night flex flex-col gap-6 rounded-xl bg-night p-5 text-mist sm:p-6">
                <code className="block overflow-x-auto font-mono text-[17px] sm:text-xl"><span className="text-mist-2">$ </span>npx kybernus@latest init</code>
                <CopyButton value="npx kybernus@latest init" label={t("Work.copy")} done={t("Work.copied")} className="btn min-h-11 self-start bg-night-raised px-4 text-[15px] hover:bg-[#25403a]" />
              </div>
            </article>

            <article className="mt-6 grid items-center gap-8 rounded-2xl bg-card p-5 sm:p-8 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-[28px] leading-9">Vanguarda</h3>
                <p className="text-[17px] text-ink-3">{t("Work.vanguarda.tag")}</p>
                <p className="mt-4 text-[17px] leading-[26px] text-ink-2">{t("Work.vanguarda.d")}</p>
                <p className="mt-4 text-[17px] font-semibold leading-6">{t("Work.vanguarda.fact")}</p>
                <div className="mt-5"><Out href={site.vanguarda}>{t("Work.code")}</Out></div>
              </div>
              <div className="rounded-xl bg-page p-5 sm:p-6">
                <table className="w-full text-[15px] tabular-nums sm:text-[17px]">
                  <caption className="mb-3 text-left font-semibold">{t("Work.vanguarda.ledger")}</caption>
                  <thead className="text-ink-3">
                    <tr><th scope="col" className="py-2 text-left font-normal">{t("Work.vanguarda.account")}</th><th scope="col" className="py-2 text-right font-normal">{t("Work.vanguarda.debit")}</th><th scope="col" className="py-2 text-right font-normal">{t("Work.vanguarda.credit")}</th></tr>
                  </thead>
                  <tbody>
                    <tr className="border-t rule"><td className="py-3 font-mono text-[15px]">0184-2</td><td className="text-right">{money(250)}</td><td /></tr>
                    <tr className="border-t rule"><td className="py-3 font-mono text-[15px]">0391-7</td><td /><td className="text-right">{money(250)}</td></tr>
                  </tbody>
                  <tfoot><tr className="border-t-2 border-ink font-semibold"><th scope="row" className="py-3 text-left">{t("Work.vanguarda.sum")}</th><td /><td className="text-right">{money(0)}</td></tr></tfoot>
                </table>
                <p className="mt-2 text-sm text-ink-3">{t("Work.vanguarda.sample")}</p>
              </div>
            </article>

            <h3 className="mt-16 text-[26px] leading-8">{t("Work.more")}</h3>
            <ul className="mt-6">
              {(t.raw("Work.others") as Other[]).map((p) => (
                <li key={p.name} className="grid gap-2 border-t py-6 rule lg:grid-cols-[220px_1fr_260px] lg:gap-8">
                  <h4 className="text-[17px] font-semibold leading-6">{p.name}</h4>
                  <p className="text-[17px] leading-[26px] text-ink-2">{p.d}</p>
                  <div className="text-[15px] leading-6 text-ink-2">
                    <p>{p.stack}</p>
                    {p.href ? <Out href={p.href}>{t("Work.code")}<span className="sr-only">: {p.name}</span></Out> : <p className="leading-8">{t("Work.private")}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="stack" className="wrap py-14 md:py-28">
          <h2 className={h2}>{t("Stack.title")}</h2>
          <div className="mt-10 grid gap-12 md:mt-12 lg:grid-cols-2 lg:gap-16">
            <Groups title={t("Stack.work")} groups={t.raw("Stack.work_groups")} />
            <Groups title={t("Stack.own")} groups={t.raw("Stack.own_groups")} />
          </div>
        </section>

        <section id="about" className="wrap grid items-center gap-10 pb-14 md:grid-cols-[320px_1fr] md:gap-16 md:pb-28">
          <Image src="/vinicius.jpg" alt={t("About.alt")} width={368} height={460} sizes="320px" className="aspect-[4/5] w-full max-w-[220px] md:max-w-[320px] rounded-2xl object-cover" />
          <div>
            <h2 className={h2}>{t("About.title")}</h2>
            {(t.raw("About.p") as string[]).map((p) => <p key={p} className="mt-6 max-w-[38rem] text-lg leading-7 text-ink-2">{p}</p>)}
            <dl className="mt-8">
              {(t.raw("About.facts") as { l: string; v: string }[]).map((f) => (
                <div key={f.l} className="grid grid-cols-[96px_1fr] gap-4 border-t py-3 text-[17px] leading-6 rule"><dt className="text-ink-3">{f.l}</dt><dd>{f.v}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="on-night bg-night text-mist">
        <div className="wrap pb-8 pt-20 md:pt-28">
          <h2 className={`${h2} max-w-[18ch]`}>{t("Contact.title")}</h2>
          <p className="mt-4 text-lg text-mist-2">{t("Contact.sub")}</p>
          <a href={`mailto:${site.email}`} className="mt-10 inline-block break-all text-[24px] font-medium underline decoration-mist/30 underline-offset-8 transition-colors hover:decoration-mist sm:text-[32px]">{site.email}</a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyButton value={site.email} label={t("Contact.copy")} done={t("Contact.copied")} className="btn bg-mist text-ink hover:bg-white" />
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn border edge-night hover:bg-night-raised">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn border edge-night hover:bg-night-raised">GitHub</a>
            <a href={cv} download className="btn border edge-night hover:bg-night-raised">{t("Contact.cv")}</a>
          </div>
          <p className="mt-20 border-t pt-6 text-[15px] text-mist-2 rule-night">{t("Contact.rights", { year: new Date().getFullYear() })}</p>
        </div>
      </footer>
    </div>
  );
}
