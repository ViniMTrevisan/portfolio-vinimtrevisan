"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

export default function Chat() {
  const t = useTranslations("Exp.chat");
  const [choice, setChoice] = useState<"ok" | "ko" | null>(null);
  const first = useRef<HTMLButtonElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  // Keep keyboard focus in the phone when the buttons swap
  const pick = (next: typeof choice) => {
    setChoice(next);
    requestAnimationFrame(() => (next ? again : first).current?.focus({ preventScroll: true }));
  };
  const them = "w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-[#202c33] px-4 py-2.5";
  const me = "ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-[#0b6b52] px-4 py-2.5";
  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-t-[44px] border-[8px] border-b-0 border-[#060a14] bg-[#0b141a] text-[16px] leading-[22px] text-white">
      <div className="flex items-center gap-3 bg-[#1f2c33] px-5 pb-3 pt-5 font-medium"><span aria-hidden className="grid size-9 place-items-center rounded-full bg-coral font-semibold text-ink">W</span>{t("name")}</div>
      <div className="grid gap-2 p-4 pb-8">
        <p className={them}>{t("m1")}</p>
        <p className={me}>{t("m2")}</p>
        <p className={them}>{t("m3")}</p>
        <div className="my-3 rounded-[20px] bg-white p-4 text-ink">
          <p className="text-[14px] text-ink-2">{t("need")}</p>
          <p className="mb-4 mt-1 text-[18px] font-semibold">{t("ask")}</p>
          <div className="flex gap-2">
            {choice ? (
              <button ref={again} type="button" onClick={() => pick(null)} className="btn min-h-12 flex-1 bg-[#e3eaf5] hover:bg-sky">{t("again")}</button>
            ) : (
              <>
                <button ref={first} type="button" onClick={() => pick("ok")} className="btn min-h-12 flex-1 bg-sun hover:bg-[#ffd35c]">{t("yes")}</button>
                <button type="button" onClick={() => pick("ko")} className="btn min-h-12 flex-1 bg-[#e3eaf5] hover:bg-sky">{t("no")}</button>
              </>
            )}
          </div>
        </div>
        <div aria-live="polite" className="min-h-[66px]">{choice && <p className={me}>{t(choice)}</p>}</div>
        <p className="text-center text-[13px] text-[#a3b3bd]">{t("sample")}</p>
      </div>
    </div>
  );
}
