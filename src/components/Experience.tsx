import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

type Row = { n: string; was?: string; u: string; t: string; d: string };

function Job({ k, name, className, muted, line }: { k: "wow" | "vivo" | "graviq"; name: string; className: string; muted: string; line: string }) {
  const t = useTranslations(`Exp.${k}`);
  const rows = t.raw("rows") as Row[];
  const lead = <p className={`max-w-[34rem] font-medium ${rows.length ? "mt-6 text-[21px] leading-[30px] md:mt-8 md:text-[26px] md:leading-9" : "self-end text-[26px] leading-9 md:text-[40px] md:leading-[50px]"}`}>{t("lead")}</p>;
  return (
    <article className={className}>
      <div className={`wrap grid gap-10 ${rows.length ? "py-20 md:py-32" : "py-16 md:py-20"} lg:grid-cols-[5fr_7fr] lg:gap-20`}>
        <header className="self-start lg:sticky lg:top-16">
          <h3 className="poster text-[clamp(88px,25vw,120px)] md:text-[clamp(120px,12.5vw,190px)]">{name}</h3>
          {rows.length > 0 && lead}
          <p className="mt-5 text-[17px] leading-7">{t("role")}<span className={`block ${muted}`}>{t("period")}</span></p>
        </header>
        {rows.length === 0 && lead}
        {rows.length > 0 && <ul>
          {rows.map((r) => (
            <li key={r.t} className={`row border-t-2 py-7 last:border-b-2 md:py-10 ${line}`}>
              <p className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
                {r.was && <span className={`poster flex items-center gap-3 text-[40px] md:text-[64px] ${muted}`}>{r.was}<ArrowRight role="img" aria-label="→" className="size-7 md:size-9" strokeWidth={2.5} /></span>}
                <span className="poster text-[76px] md:text-[clamp(96px,9.4vw,144px)]">{r.n}</span>
                <span className="max-w-[17rem] text-[21px] font-medium leading-7 md:text-[26px] md:leading-8">{r.u}</span>
              </p>
              <h4 className="mt-5 text-[20px] font-semibold leading-7 md:text-[22px]">{r.t}</h4>
              <p className="mt-1 max-w-[38rem] text-[17px] leading-[26px] md:text-[18px] md:leading-7">{r.d}</p>
            </li>
          ))}
        </ul>}
      </div>
    </article>
  );
}

export default function Experience() {
  const t = useTranslations("Exp");
  return (
    <section id="experience">
      <h2 className="sr-only">{t("title")}</h2>
      <Job k="wow" name="WOW Lavacar" className="bg-white" muted="text-ink-2" line="border-ink" />
      <Job k="vivo" name="Vivo" className="bg-violet text-white" muted="text-[#d3cbff]" line="border-white/40" />
      <Job k="graviq" name="Graviq" className="bg-ink text-white" muted="text-[#aebbd8]" line="border-white/30" />
      <div id="about" className="bg-sky py-20 md:py-32">
        <div className="wrap">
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
