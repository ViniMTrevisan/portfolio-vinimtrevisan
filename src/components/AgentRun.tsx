"use client";

import { useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";

type Decision = "waiting" | "approved" | "declined";

function Step({ i, label, last, human, children }: { i: number; label: string; last?: boolean; human?: boolean; children: ReactNode }) {
  return (
    <li className="step relative flex gap-4 pb-6 last:pb-0" style={{ "--i": i } as React.CSSProperties}>
      {!last && <span aria-hidden className="absolute bottom-0 left-[7px] top-6 w-0.5 bg-ink/15" />}
      <span aria-hidden className={`mt-1 size-4 shrink-0 rounded-full border-2 ${human ? "border-human bg-human" : "border-leaf bg-card"}`} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium leading-6 text-ink-3">{label}</p>
        {children}
      </div>
    </li>
  );
}

export default function AgentRun() {
  const t = useTranslations("Run");
  const [decision, setDecision] = useState<Decision>("waiting");
  const again = useRef<HTMLButtonElement>(null);
  const approve = useRef<HTMLButtonElement>(null);

  // Keep keyboard focus inside the panel when the buttons swap
  const decide = (next: Decision) => {
    setDecision(next);
    requestAnimationFrame(() => (next === "waiting" ? approve : again).current?.focus({ preventScroll: true }));
  };

  return (
    <section aria-label={t("title")} className="w-full rounded-2xl bg-card p-5 text-ink sm:p-6">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-lg">{t("title")}</h2>
        <span className="flex shrink-0 items-center gap-2 text-sm font-medium text-ink">
          {decision === "waiting" && <span aria-hidden className="size-2 rounded-full bg-human" />}
          {t(decision)}
        </span>
      </div>
      <ol>
        <Step i={0} label={t("message")}><p className="text-[17px] leading-6">{t("message_body")}</p></Step>
        <Step i={1} label={t("route")}><p className="text-[17px] leading-6">{t("route_body")}</p></Step>
        <Step i={2} label={t("tools")}><p className="text-[17px] leading-6">{t("tools_body")}</p></Step>
        <Step i={3} label={t("human")} last human>
          <div className="mt-2 flex min-h-[148px] flex-col justify-between gap-4 rounded-xl bg-raised p-4 sm:min-h-[128px]">
            <p aria-live="polite" className="text-[17px] font-medium leading-6">
              {decision === "waiting" ? t("ask") : decision === "approved" ? t("ok") : t("no")}
            </p>
            <div className="flex flex-wrap gap-2">
              {decision === "waiting" ? (
                <>
                  <button ref={approve} type="button" onClick={() => decide("approved")} className="btn min-h-11 bg-human text-ink hover:bg-[#e5a932]">{t("approve")}</button>
                  <button type="button" onClick={() => decide("declined")} className="btn min-h-11 border border-ink/20 hover:bg-card">{t("decline")}</button>
                </>
              ) : (
                <button ref={again} type="button" onClick={() => decide("waiting")} className="btn min-h-11 border border-ink/20 hover:bg-card">{t("again")}</button>
              )}
            </div>
          </div>
        </Step>
      </ol>
      <p className="mt-5 text-sm text-ink-3">{t("sample")}</p>
    </section>
  );
}
