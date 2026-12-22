"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDown, Download } from "lucide-react";
import { cvFor } from "@/site";

type Item = { name: string; text: string; work: string; own: string };
type Look = { id: string; bg: string; dark?: boolean; from: number; to: number; pre?: string; post: string };

const looks: Look[] = [
  { id: "interface", bg: "#ff5a36", from: 0, to: 1200, post: "+" },
  { id: "agents", bg: "#5b3df0", dark: true, from: 0, to: 140, post: "+" },
  { id: "services", bg: "#ffc21f", from: 1628, to: 249, post: " ms" },
  { id: "data", bg: "#1fae8b", from: 0, to: 800, post: "k+" },
  { id: "cloud", bg: "#111a2e", dark: true, from: 60, to: 60, pre: "<", post: " s" },
];
const SCREENS = 2; // scroll distance between two layers
const LAST = 6;

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

// One frame of each scene, for before the 3D loads and for when it never does
function Still({ n }: { n: number }) {
  return (
    <picture className="film-still">
      <source media="(max-aspect-ratio: 9/10)" srcSet={`/film/${n}-m.webp`} />
      <img src={`/film/${n}.webp`} alt="" loading={n ? "lazy" : "eager"} fetchPriority={n ? "auto" : "high"} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

// Without WebGL, or with reduced motion, the layers are plain coloured sections.
// `data-live` pins the stage and hands the picture over to the 3D scene.
export default function Stack() {
  const t = useTranslations();
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const items = t.raw("Layers.items") as Item[];
  const format = (l: Look, n: number) => `${l.pre ?? ""}${Math.round(n).toLocaleString(locale === "pt" ? "pt-BR" : "en-US")}${locale === "pt" && l.id === "data" ? " mil+" : l.post}`;

  useEffect(() => {
    const el = root.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let gone = false;
    import("./world").then(({ createWorld }) => {
      if (gone) return;
      let world: ReturnType<typeof createWorld>;
      try { world = createWorld(canvas.current!); } catch { return; }
      setLive(true);
      el.dataset.live = "";
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

      const panels = [...el.querySelectorAll<HTMLElement>("[data-panel]")];
      const counts = [...el.querySelectorAll<HTMLElement>("[data-count]")];
      const links = [...el.querySelectorAll<HTMLElement>("[data-link]")];
      const dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")];
      const rail = el.querySelector<HTMLElement>("[data-rail]")!;
      const stage = canvas.current!;
      let at = -1;
      let frame = 0;
      let onScreen = true;

      const target = () => clamp(-el.getBoundingClientRect().top / (stage.clientHeight * SCREENS), 0, LAST);
      const size = () => world.resize(stage.clientWidth, stage.clientHeight);
      const tick = (now: number) => {
        frame = onScreen ? requestAnimationFrame(tick) : 0;
        const goal = target();
        at = at < 0 || Math.abs(goal - at) > 1.5 ? goal : at + (goal - at) * 0.12;
        world.render(at, now / 1000);
        panels.forEach((panel, i) => {
          const d = at - i;
          const seen = i === LAST ? clamp((d + 0.22) * 6) : d < 0 ? clamp((d + 0.2) * 7) : clamp((i === 0 ? 0.26 - d : 0.46 - d) * 7);
          panel.style.opacity = seen.toFixed(3);
          panel.style.visibility = seen > 0.01 ? "visible" : "hidden";
          // Words sharpen in from depth, then leave past the reader
          panel.style.setProperty("--far", (d < 0 ? 1 - seen : 0).toFixed(3));
          panel.style.setProperty("--near", (d > 0 ? 1 - seen : 0).toFixed(3));
        });
        looks.forEach((l, i) => {
          const text = format(l, l.from + (l.to - l.from) * clamp((at - i - 0.76) / 0.18));
          if (counts[i].textContent !== text) counts[i].textContent = text;
          dots[i].style.transform = `scaleX(${clamp((at - i - 0.6) / 0.76)})`;
          if (Math.round(at) === i + 1) links[i].setAttribute("aria-current", "true");
          else links[i].removeAttribute("aria-current");
        });
        rail.style.opacity = String(clamp((at - 0.66) * 6) * clamp((5.6 - at) * 5));
        rail.style.visibility = at > 0.66 && at < 5.6 ? "visible" : "hidden";
      };
      size();
      frame = requestAnimationFrame(tick);
      const ro = new ResizeObserver(size);
      ro.observe(stage);
      const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen && !frame) frame = requestAnimationFrame(tick); });
      io.observe(stage);
      stop = () => { cancelAnimationFrame(frame); onScreen = false; ro.disconnect(); io.disconnect(); world.dispose(); };
    });
    return () => { gone = true; stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  return (
    <div ref={root} className="film" style={{ "--film": LAST * SCREENS + 1 } as React.CSSProperties}>
      {looks.map((l, i) => <span key={l.id} id={l.id} aria-hidden className="film-mark" style={{ "--k": (i + 1.04) * SCREENS } as React.CSSProperties} />)}
      <div className="film-stage">
        <canvas ref={canvas} aria-hidden className={`film-canvas transition-opacity duration-500 ${live ? "" : "opacity-0"}`} />

        <section data-panel className="film-panel relative min-h-svh bg-sky">
          <Still n={0} />
          <div className="wrap relative flex h-full flex-col pt-24 wide:justify-center wide:pt-16 short:pt-14">
            <h1 className="words poster text-[clamp(68px,19vw,118px)] wide:max-w-[52%] wide:text-[min(11.4vw,22svh,176px)] short:text-[17svh]">{t("Hero.title")}</h1>
            <p className="mt-5 max-w-[30rem] text-[17px] leading-6 text-ink-2 md:text-[21px] md:leading-8 wide:mt-8 wide:max-w-[42%] wide:text-[21px] wide:leading-8 short:mt-3 short:text-[15px] short:leading-5 lg:max-w-[30rem]">{t("Hero.sub")}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 wide:mt-8 short:mt-3">
              <a href="#experience" className="btn bg-ink text-white hover:bg-[#26365c] max-[380px]:px-4 max-[380px]:text-[16px]">{t("Hero.cta")}</a>
              <a href={cvFor(locale)} download className="btn bg-white hover:bg-[#eef3fa] max-[380px]:px-4 max-[380px]:text-[16px]"><Download aria-hidden size={18} />{t("Hero.cv")}</a>
            </div>
          </div>
        </section>

        {looks.map((l, i) => (
          <section key={l.id} data-panel className={`film-panel relative min-h-svh py-24 short:py-5 ${l.dark ? "text-white" : "text-ink"}`} style={{ background: l.bg }}>
            <Still n={i + 1} />
            <div className="wrap relative flex h-full flex-col not-wide:pt-[1svh] wide:justify-center">
              <h2 className="words poster text-[36px] wide:text-[56px] short:text-[28px]">{items[i].name}</h2>
              <p className="mt-3 wide:mt-6 wide:max-w-[46%] short:mt-2">
                <span aria-hidden data-count className="words poster block whitespace-nowrap text-[min(30vw,15svh)] tabular-nums wide:text-[min(16vw,27svh,250px)]">{format(l, l.to)}</span>
                <span className="sr-only">{format(l, l.to)} </span>
                <span className="mt-4 block max-w-[26rem] text-[17px] font-medium leading-[23px] md:text-[24px] md:leading-8 wide:mt-7 wide:text-[24px] wide:leading-8 short:mt-3 short:text-[16px] short:leading-5">{items[i].text}</span>
              </p>
              <dl className="mt-3 grid max-w-[30rem] gap-1 text-[14px] leading-5 md:text-[16px] md:leading-6 wide:mt-7 wide:max-w-[40%] wide:text-[16px] wide:leading-6 short:mt-2 short:text-[13px] short:leading-[18px] lg:max-w-[27rem]">
                <div className="flex gap-3"><dt className="w-24 shrink-0 font-semibold wide:w-28">{t("Layers.work")}</dt><dd>{items[i].work}</dd></div>
                <div className="flex gap-3"><dt className="w-24 shrink-0 font-semibold wide:w-28">{t("Layers.own")}</dt><dd>{items[i].own}</dd></div>
              </dl>
            </div>
          </section>
        ))}

        <section data-panel className="film-panel bg-sky py-24 short:py-4">
          <div className="wrap flex h-full flex-col justify-start text-center">
            <p className="words poster mx-auto text-[56px] wide:text-[min(8.4vw,14svh,132px)]">{t("Layers.end")}</p>
          </div>
        </section>

        <nav data-rail aria-label={t("Layers.nav")} className="absolute bottom-5 left-1/2 hidden short:invisible! -translate-x-1/2 items-center rounded-2xl bg-white pl-2 pr-1.5 text-ink md:bottom-8">
          {looks.map((l, i) => (
            <a key={l.id} data-link href={`#${l.id}`} className="group flex h-12 flex-col justify-center gap-1.5 px-1.5 text-[13px] font-medium md:px-2.5">
              <span className="hidden md:block">{items[i].name}</span>
              <span className="sr-only group-aria-[current]:not-sr-only md:hidden">{items[i].name}</span>
              <span className="block h-1.5 w-6 overflow-hidden rounded-full bg-ink/15 group-aria-[current]:w-full md:w-full"><span data-dot className="block h-full origin-left rounded-full bg-ink" style={{ transform: "scaleX(0)" }} /></span>
            </a>
          ))}
          <a href="#experience" className="ml-1.5 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-ink px-3 text-[13px] font-medium text-white">{t("Exp.title")}<ArrowDown aria-hidden size={14} /></a>
        </nav>
      </div>
    </div>
  );
}
