"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Download } from "lucide-react";
import { cvFor } from "@/site";

type Item = { name: string; text: string; work: string; own: string };
type Look = { id: string; bg: string; top: string; side: string; dark?: boolean; from: number; to: number; pre?: string; post: string };

const looks: Look[] = [
  { id: "interface", bg: "#ff5a36", top: "#ff8063", side: "#b8330f", from: 0, to: 1200, post: "+" },
  { id: "agents", bg: "#5b3df0", top: "#8069ff", side: "#2c169c", dark: true, from: 0, to: 140, post: "+" },
  { id: "services", bg: "#ffc21f", top: "#ffd970", side: "#b87d00", from: 1628, to: 249, post: " ms" },
  { id: "data", bg: "#1fae8b", top: "#4fd0ad", side: "#0b5f4c", from: 0, to: 800, post: "k+" },
  { id: "cloud", bg: "#111a2e", top: "#33456f", side: "#060a14", dark: true, from: 60, to: 60, pre: "<", post: " s" },
];

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

// `at` is the reader's depth: 0 is the hero, 1 the first layer, 5 the last
function place(i: number, at: number) {
  const depth = at - 1;
  const opened = clamp(at);
  const passed = clamp(depth - i);
  const y = i - (at < 1 ? 2 * (1 - at) : depth) + 0.7 * opened * clamp(i - depth) - 0.5 * opened - passed * 4;
  return { y, o: 1 - clamp(passed * 1.7), p: i === 0 ? 1 : clamp((at - i - 0.3) / 0.6) };
}

const ld = (k: number, n: number) => ({ "--k": k, "--n": n }) as CSSProperties;

const code = ["@Post('visits')", "async book(dto) {", "  await this.policy", "    .requireHuman(dto)", "  return this.visits", "    .create(dto)", "}"];
const nodes: [number, number, string][] = [[60, 188, "#fff"], [188, 188, "#1d0f6b"], [316, 70, "#fff"], [316, 188, "#ffc21f"], [316, 306, "#fff"]];

const contents: ReactNode[] = [
  <div key="i" className="flex h-full flex-col rounded-[18px] bg-white p-6">
    <div className="ld h-6 w-1/2 rounded-lg bg-ink" style={ld(0, 9)} />
    <div className="ld mt-4 h-3.5 w-4/5 rounded-lg bg-[#c9d4e8]" style={ld(1, 9)} />
    <div className="ld mt-2.5 h-3.5 w-3/5 rounded-lg bg-[#c9d4e8]" style={ld(2, 9)} />
    <div className="my-6 grid flex-1 grid-cols-4 gap-2.5">
      {Array.from({ length: 12 }, (_, k) => <div key={k} className="ld rounded-lg" style={{ ...ld(3 + k / 3, 9), background: k === 6 ? "#ff5a36" : "#e3eaf5" }} />)}
    </div>
    <div className="ld h-13 rounded-xl bg-ink" style={ld(7.5, 9)} />
  </div>,
  <svg key="a" viewBox="0 0 376 376" className="size-full">
    {[70, 188, 306].map((y, k) => <path key={y} className="ld" style={ld(2 + k, 6)} d={`M188 188L316 ${y}`} stroke="#fff" strokeWidth="8" />)}
    <path className="ld" style={ld(0.5, 6)} d="M60 188H188" stroke="#fff" strokeWidth="8" />
    {nodes.map(([x, y, fill], k) => <circle key={k} className="ld" style={ld(k, 6)} cx={x} cy={y} r={k === 1 ? 50 : 36} fill={fill} />)}
  </svg>,
  <pre key="s" className="font-mono text-[21px] leading-[50px] text-ink">{code.map((line, k) => <span key={k} className="ld block" style={ld(k, 8)}>{line}</span>)}</pre>,
  <div key="d" className="grid h-full grid-cols-4 gap-2">
    {Array.from({ length: 28 }, (_, k) => <div key={k} className="ld rounded-md" style={{ ...ld(k, 29), background: k < 4 ? "#0b5f4c" : k % 5 === 2 ? "#ffc21f" : "#d9fff3" }} />)}
  </div>,
  <div key="c" className="grid h-full grid-cols-3 gap-4">
    {Array.from({ length: 9 }, (_, k) => (
      <div key={k} className="flex flex-col justify-between rounded-2xl bg-[#111a2e] p-4">
        <div className="ld h-2.5 rounded-full bg-[#8ea4d6]" style={ld(k, 10)} />
        <div className="ld size-6 rounded-full" style={{ ...ld(k, 10), background: k === 4 ? "#ffc21f" : "#4fd0ad" }} />
      </div>
    ))}
  </div>,
];

export default function Stack() {
  const t = useTranslations();
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const items = t.raw("Layers.items") as Item[];
  const format = (l: Look, n: number) => `${l.pre ?? ""}${Math.round(n).toLocaleString(locale === "pt" ? "pt-BR" : "en-US")}${locale === "pt" && l.id === "data" ? " mil+" : l.post}`;

  useEffect(() => {
    const el = root.current!;
    const panels = [...el.querySelectorAll<HTMLElement>("[data-panel]")];
    const layers = [...el.querySelectorAll<HTMLElement>("[data-layer]")].reverse();
    const counts = [...el.querySelectorAll<HTMLElement>("[data-count]")];
    const dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")];
    const links = [...el.querySelectorAll<HTMLElement>("[data-link]")];
    const rail = el.querySelector<HTMLElement>("[data-rail]")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let at = -1;
    let frame = 0;

    const target = () => {
      const mid = innerHeight / 2;
      const centers = panels.map((p) => { const r = p.getBoundingClientRect(); return r.top + r.height / 2 - mid; });
      const next = centers.findIndex((c) => c > 0);
      if (next === 0) return 0;
      if (next === -1) return panels.length - 1;
      const f = -centers[next - 1] / (centers[next] - centers[next - 1]);
      if (calm.matches) return next - 1 + Math.round(f);
      // Hold still while a panel is centred, travel in between
      const g = clamp((f - 0.15) / 0.7);
      return next - 1 + g * g * (3 - 2 * g);
    };

    const paint = () => {
      layers.forEach((node, i) => {
        const { y, o, p } = place(i, at);
        node.style.setProperty("--y", y.toFixed(4));
        node.style.setProperty("--o", o.toFixed(3));
        node.style.setProperty("--p", p.toFixed(3));
        const l = looks[i];
        const text = format(l, calm.matches ? l.to : l.from + (l.to - l.from) * clamp((at - i - 0.3) / 0.6));
        if (counts[i].textContent !== text) counts[i].textContent = text;
        if (Math.round(at) === i + 1) links[i].setAttribute("aria-current", "true");
        else links[i].removeAttribute("aria-current");
        dots[i].style.transform = `scaleX(${clamp(at - i)})`;
      });
      panels.forEach((panel, i) => panel.style.setProperty("--t", clamp(1 - (i - at - 0.1) * 2.5).toFixed(3)));
      el.style.setProperty("--hero", clamp(1 - at * 3).toFixed(3));
      rail.style.opacity = String(clamp(at * 2 - 0.6));
      rail.style.visibility = at < 0.3 ? "hidden" : "visible";
    };

    const tick = () => {
      const goal = target();
      at = at < 0 || calm.matches ? goal : at + (goal - at) * 0.18;
      if (Math.abs(goal - at) < 0.001) at = goal;
      paint();
      frame = at === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    wake();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", wake); removeEventListener("resize", wake); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return (
    <div ref={root} className="relative">
      <div className="pointer-events-none absolute inset-0 z-10">
      <div className="stage sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="stack">
          {looks.map((l, i) => {
            const { y, o, p } = place(i, 0);
            return (
              <div key={l.id} data-layer className="layer" style={{ "--y": y, "--o": o, "--p": p } as CSSProperties}>
                <div className="face" style={{ background: l.side, translate: "0 22px" }} />
                <div className="edge" style={{ background: l.side }} />
                <div className="face p-8" style={{ background: l.top }}>{contents[i]}</div>
                <div className="absolute left-[540px] top-[196px] hidden whitespace-nowrap text-[23px] font-semibold text-ink xl:block" style={{ opacity: "var(--hero, 1)" }}>{items[i].name}</div>
              </div>
            );
          }).reverse()}
        </div>
        <nav data-rail aria-label={t("Layers.nav")} className="pointer-events-auto absolute bottom-5 left-1/2 flex -translate-x-1/2 rounded-2xl bg-white px-2 text-ink opacity-0 md:bottom-8" style={{ visibility: "hidden" }}>
          {looks.map((l, i) => (
            <a key={l.id} data-link href={`#${l.id}`} className="group flex h-11 flex-col justify-center gap-1.5 px-1.5 text-[13px] font-medium md:px-2.5">
              <span className="hidden md:block">{items[i].name}</span>
              <span className="sr-only group-aria-[current]:not-sr-only md:hidden">{items[i].name}</span>
              <span className="block h-1.5 w-9 group-aria-[current]:w-full overflow-hidden rounded-full bg-ink/15 md:w-full"><span data-dot className="block h-full origin-left rounded-full bg-ink" style={{ transform: "scaleX(0)" }} /></span>
            </a>
          ))}
        </nav>
      </div>
      </div>

      <section data-panel className="h-svh min-h-[600px] bg-sky">
        <div className="wrap fade flex h-full flex-col pt-24 md:justify-center md:pt-16">
          <h1 className="poster text-[clamp(68px,19vw,92px)] md:max-w-[52%] md:text-[clamp(88px,11.4vw,176px)]">{t("Hero.title")}</h1>
          <p className="mt-5 max-w-[30rem] text-[17px] leading-6 text-ink-2 md:mt-8 md:max-w-[44%] md:text-[21px] md:leading-8 lg:max-w-[30rem]">{t("Hero.sub")}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 md:mt-8">
            <a href="#experience" className="btn bg-ink text-white hover:bg-[#26365c] max-[380px]:px-4 max-[380px]:text-[16px]">{t("Hero.cta")}</a>
            <a href={cvFor(locale)} download className="btn bg-white hover:bg-[#eef3fa] max-[380px]:px-4 max-[380px]:text-[16px]"><Download aria-hidden size={18} />{t("Hero.cv")}</a>
          </div>
        </div>
      </section>

      {looks.map((l, i) => (
        <section key={l.id} id={l.id} data-panel className={`h-[115svh] min-h-[640px] ${l.dark ? "text-white" : "text-ink"}`} style={{ background: l.bg }}>
          {/* On phones the text stays put until the next colour arrives. The last layer leaves together with the stack */}
          <div className={`wrap fade layer-text flex flex-col md:h-full md:justify-center ${i === looks.length - 1 ? "max-md:pt-[16svh]" : "max-md:sticky max-md:top-0 max-md:pt-[9svh]"}`}>
            <h2 className="poster text-[36px] md:text-[56px]">{items[i].name}</h2>
            <p className="mt-3 md:mt-6 md:max-w-[50%]">
              <span aria-hidden data-count className="poster block whitespace-nowrap text-[min(30vw,17svh)] tabular-nums md:text-[clamp(110px,min(17.5vw,27svh),268px)]">{format(l, l.to)}</span>
              <span className="sr-only">{format(l, l.to)} </span>
              <span className="mt-4 block max-w-[28rem] text-[17px] font-medium leading-[23px] md:mt-8 md:text-[24px] md:leading-8">{items[i].text}</span>
            </p>
            <dl className="mt-3 grid max-w-[30rem] gap-1 text-[14px] leading-5 md:leading-6 md:mt-8 md:max-w-[46%] md:text-[17px] lg:max-w-[32rem]">
              <div className="flex gap-3"><dt className="w-24 shrink-0 font-semibold md:w-36">{t("Layers.work")}</dt><dd>{items[i].work}</dd></div>
              <div className="flex gap-3"><dt className="w-24 md:w-36 shrink-0 font-semibold">{t("Layers.own")}</dt><dd>{items[i].own}</dd></div>
            </dl>
          </div>
        </section>
      ))}
    </div>
  );
}
