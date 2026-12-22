import { useTranslations } from "next-intl";

type Metric = { label: string; note: string; before: string; after: string; ratio: number };

function Bar({ name, value, ratio, strong }: { name: string; value: string; ratio: number; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[56px_1fr_76px] items-center gap-3 text-[15px] leading-6">
      <dt className="text-ink-3">{name}</dt>
      <dd className="contents">
        <span aria-hidden className="block h-4 rounded-[4px] bg-raised">
          {ratio > 0 && <span className={`block h-full rounded-[4px] ${strong ? "bg-leaf" : "bg-[#aebdb5]"}`} style={{ width: `${ratio * 100}%` }} />}
        </span>
        <span className={`text-right tabular-nums ${strong ? "font-semibold" : "text-ink-2"}`}>{value}</span>
      </dd>
    </div>
  );
}

export default function BeforeAfter() {
  const t = useTranslations("Experience");
  return (
    <figure className="mt-8 rounded-2xl bg-card p-5 sm:p-6">
      <figcaption className="text-xl font-semibold">{t("chart")}</figcaption>
      <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {(t.raw("metrics") as Metric[]).map((m) => (
          <div key={m.label}>
            <h3 className="text-[17px] leading-6">{m.label}</h3>
            <p className="text-[15px] leading-6 text-ink-3">{m.note}</p>
            <dl className="mt-3 grid gap-1">
              <Bar name={t("before")} value={m.before} ratio={1} />
              <Bar name={t("after")} value={m.after} ratio={m.ratio} strong />
            </dl>
          </div>
        ))}
      </div>
    </figure>
  );
}
