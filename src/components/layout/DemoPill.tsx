"use client";

import { useEffect, useState, type CSSProperties } from "react";
import clsx from "clsx";
import { agencyName, agencyUrl } from "@/lib/site";
import { useBiz } from "@/components/preview/BizContext";

const KEY = "lustro-demo-pill-dismissed";

/**
 * Small pill that marks the site as a Scale by Noon concept. Dismissible for the session. Fixed on
 * desktop (SiteChrome). On phones it's `inline`: a line in the hero's own flow under its buttons
 * (Hero.tsx), so it never sits on the car or covers anything, and scrolls away with the hero.
 */
export function DemoPill({ inline }: { inline?: boolean }) {
  const biz = useBiz();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(KEY) === "1";
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is client-only
    if (!dismissed) setShow(true);
  }, []);
  if (!show) return null;
  const sr = biz.lang === "sr";
  return (
    <div
      className={clsx(
        "items-center rounded-full border border-line-strong text-pearl",
        inline
          ? "order-2 mt-3 hidden w-fit max-w-full bg-carbon pl-3.5 text-[0.72rem] phone:flex"
          : "anim-fade fixed bottom-4 left-4 z-[66] flex bg-carbon pl-4 text-[0.78rem] shadow-lg phone:hidden",
      )}
      style={inline ? undefined : ({ "--d": "2.5s" } as CSSProperties)}
      data-no-translate
    >
      <a href={agencyUrl} className="inline-flex min-h-10 min-w-0 items-center gap-1.5 pr-1 hover:text-volt">
        <span className="inline-block max-w-[calc(100vw-6.75rem)] truncate align-bottom sm:max-w-none">
          {biz.preview ? (sr ? `Pregled za ${biz.shortName} · ` : `Preview for ${biz.shortName} · by `) : sr ? "Koncept sajt · " : "Concept site by "}
          <strong className="font-semibold">{agencyName}</strong> <span aria-hidden>↗</span>
        </span>
      </a>
      <button
        type="button"
        onClick={() => {
          setShow(false);
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
        }}
        aria-label={sr ? "Zatvori obaveštenje" : "Dismiss concept site notice"}
        className="flex h-10 w-10 items-center justify-center rounded-full text-pearl/70 hover:text-pearl"
      >
        <span aria-hidden className="text-base leading-none">
          ×
        </span>
      </button>
    </div>
  );
}
