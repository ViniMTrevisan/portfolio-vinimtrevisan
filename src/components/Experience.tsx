import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import Chat from "./Chat";

const cars = ["#ff5a36", "#5b3df0", "#ffc21f", "#dce5f2", "#1fae8b", "#ff9ed2", "#8ea4d6", "#ff5a36"];

function Tile({ className, title, children }: { className: string; title: string; children: ReactNode }) {
  return (
    <article className={`in flex flex-col overflow-hidden rounded-[32px] p-6 md:p-8 ${className}`}>
      <h4 className="font-display text-[26px] font-bold leading-8 tracking-[-0.02em] md:text-[30px] md:leading-9">{title}</h4>
      {children}
    </article>
  );
}

function Job({ name, k }: { name: string; k: "wow" | "vivo" }) {
  const t = useTranslations(`Exp.${k}`);
  return (
    <header>
      <h3 className="poster text-[clamp(84px,25vw,120px)] md:text-[clamp(120px,20vw,296px)]">{name}</h3>
      <div className="mt-6 grid gap-4 md:mt-12 md:grid-cols-[2fr_1fr] md:gap-12">
        <p className="max-w-[44rem] text-[22px] font-medium leading-[30px] md:text-[32px] md:leading-[42px]">{t("lead")}</p>
        <p className="text-[18px] font-semibold leading-7 md:text-right md:text-[20px]">{t("role")}<span className="block font-normal text-ink-2">{t("period")}</span></p>
      </div>
    </header>
  );
}

const body = "mt-2 max-w-[34rem] text-[17px] leading-[26px]";

export default function Experience() {
  const t = useTranslations("Exp");
  return (
    <section id="experience" className="overflow-x-clip bg-sky pb-20 pt-20 md:pb-32 md:pt-32">
      <div className="wrap">
        <h2 className="poster mb-6 text-[36px] md:mb-10 md:text-[56px]">{t("title")}</h2>
        <Job name="WOW Lavacar" k="wow" />
        <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-12 lg:gap-5">
          <Tile title={t("chat.t")} className="bg-mint pb-0! lg:col-span-5 lg:row-span-2">
            <p className={body}>{t("chat.d")}</p>
            <div className="mt-8 flex flex-1 items-end"><Chat /></div>
          </Tile>

          <Tile title={t("platform.t")} className="bg-violet text-white lg:col-span-7">
            <p className={body}>{t("platform.d")}</p>
            <figure className="mt-auto pt-8">
              <figcaption className="mb-3 text-[15px]">{t("platform.chart")}</figcaption>
              <dl className="grid gap-2">
                {([["before", "b", 1], ["after", "a", 0.264]] as const).map(([when, v, w]) => (
                  <div key={when} className="relative flex h-16 items-center gap-3 md:h-20">
                    <dd className={`relative ${when === "after" ? "pl-[calc(26.4%+16px)]" : "pl-4"}`} style={{ position: "static" }}>
                      <span aria-hidden className={`grow absolute inset-y-0 left-0 rounded-2xl ${when === "after" ? "bg-sun" : "bg-[#8069ff]"}`} style={{ width: `${w * 100}%`}} />
                      <span className="poster relative text-[40px] md:text-[56px]">{t(`platform.${v}`)}</span>
                    </dd>
                    <dt className="relative text-[16px] font-medium">{t(when)}</dt>
                  </div>
                ))}
              </dl>
            </figure>
          </Tile>

          <Tile title={t("photo.t")} className="bg-ink text-white lg:col-span-7">
            <div className="mt-4 grid flex-1 items-end gap-6 sm:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="poster whitespace-nowrap text-[104px] md:text-[128px]"><s className="text-[0.5em] text-white/60 decoration-[6px]">56%</s> 0%</p>
                <p className={body}>{t("photo.d")}</p>
              </div>
              <div role="img" aria-label={t("photo.alt")} className="grid grid-cols-4 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {cars.map((c, k) => (
                  <svg key={k} viewBox="0 0 80 72" className={`pop w-full rounded-xl ${k === 5 ? "bg-[#7c2413]" : "bg-[#26365c]"}`} style={{ "--k": k } as CSSProperties}>
                    <rect y="50" width="80" height="22" fill="#fff" opacity=".08" />
                    <path d="M12 48v-9q0-4 5-5l8-2 8-10q2-2 5-2h13q3 0 5 3l6 10 6 2q4 1 4 5v8z" fill={c} />
                    <path d="M31 32l6-8h7v8zM47 24h5l5 8H47z" fill="#111a2e" opacity=".7" />
                    <circle cx="25" cy="49" r="6" fill="#060a14" /><circle cx="58" cy="49" r="6" fill="#060a14" />
                    <path d={k === 5 ? "M66 8l8 8M74 8l-8 8" : "M65 12l4 4 7-8"} fill="none" stroke={k === 5 ? "#ffc21f" : "#4fd0ad"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ))}
              </div>
            </div>
          </Tile>

          <Tile title={t("flow.t")} className="bg-sun lg:col-span-4">
            <p className="poster mt-10 text-[150px] md:mt-14 md:text-[180px]">5<span aria-hidden className="mx-4 inline-block text-[0.55em]">→</span><span className="sr-only"> → </span>1</p>
            <p className={`${body} mt-auto! pt-6`}>{t("flow.d")}</p>
          </Tile>
          <Tile title={t("nfe.t")} className="bg-coral lg:col-span-4">
            <p className="poster mt-10 text-[150px] md:mt-14 md:text-[180px]">90%+</p>
            <p className={`${body} mt-auto! pt-6`}>{t("nfe.d")}</p>
          </Tile>
          <Tile title={t("voucher.t")} className="bg-white lg:col-span-4">
            <p className="poster mt-10 text-[64px] md:mt-14 md:text-[76px]"><s className="decoration-coral decoration-[4px]">{t("voucher.price")}</s></p>
            <p className="mt-4 text-[18px] font-medium leading-[26px]">{t("voucher.d")}</p>
            <p className={`${body} mt-auto! pt-6`}>{t("voucher.more")}</p>
          </Tile>
        </div>

        <div className="mt-24 md:mt-40"><Job name="Vivo" k="vivo" /></div>
        <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-5">
          {(t.raw("vivo.tiles") as { n: string; d: string }[]).map((x, i) => (
            <article key={x.n} className={`in rounded-[32px] p-6 md:p-8 ${["bg-pink", "bg-white", "bg-ink text-white"][i]}`}>
              <p className="poster whitespace-nowrap text-[128px] md:text-[clamp(120px,13vw,190px)]">{x.n}</p>
              <p className="mt-6 max-w-[26rem] text-[18px] font-medium leading-[26px] md:mt-10">{x.d}</p>
            </article>
          ))}
        </div>

        <div className="mt-24 grid items-end gap-4 rounded-[32px] bg-violet p-6 text-white md:mt-32 md:grid-cols-[auto_1fr_auto] md:gap-12 md:p-10">
          <h3 className="poster text-[80px] md:text-[128px]">Graviq</h3>
          <p className="max-w-[28rem] text-[20px] font-medium leading-7 md:text-[24px] md:leading-8">{t("graviq.d")}</p>
          <p className="text-[18px] font-semibold md:text-[20px]">{t("graviq.role")}</p>
        </div>

        <div id="about" className="mt-24 md:mt-40">
          <h3 className="poster text-[52px] md:text-[80px]">{t("bg.title")}</h3>
          <dl className="mt-8">
            {(t.raw("bg.rows") as { a: string; b: string; c: string }[]).map((r) => (
              <div key={r.a} className="grid gap-1 border-t-2 border-ink py-5 md:grid-cols-[1fr_1.4fr_160px] md:items-baseline md:gap-8">
                <dt className="font-display text-[24px] font-bold leading-8 tracking-[-0.02em]">{r.a}</dt>
                <dd className="text-[18px] leading-7">{r.b}</dd>
                {r.c && <dd className="text-[17px] text-ink-2 md:text-right">{r.c}</dd>}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
