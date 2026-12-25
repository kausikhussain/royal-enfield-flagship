"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function Preloader() {
  const pathname = usePathname();
  // On non-root routes, mount directly in settled hidden state so no curtain flashes over content
  const [done, setDone] = useState(() => pathname !== "/");
  const [instant, setInstant] = useState(() => pathname !== "/");

  const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

  useIsoLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("re_preloader_seen") === "1";
    } catch {
      seen = false;
    }

    if (reduced || pathname !== "/" || seen) {
      setInstant(true);
      setDone(true);
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("re_preloader_seen") === "1";
    } catch {
      seen = false;
    }

    if (reduced || pathname !== "/" || seen) {
      setInstant(true);
      setDone(true);
      return;
    }

    try {
      window.sessionStorage.setItem("re_preloader_seen", "1");
    } catch {
      // Ignore storage error
    }

    const timer = window.setTimeout(() => setDone(true), 80);
    const hardCap = window.setTimeout(() => setDone(true), 220);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hardCap);
    };
  }, [pathname]);

  return (
    <div
      className={`re-preloader ${done ? "is-done" : ""} ${instant ? "is-instant" : ""}`}
      aria-hidden={done ? "true" : undefined}
      data-testid="re-preloader"
    >
      <span className="re-preloader__sub">Since 1901 · Redditch &amp; Madras</span>
      <div className="re-preloader__wordmark">Royal Enfield</div>
      <div className="re-preloader__stripe">
        <div className="re-preloader__stripe-fill" />
      </div>
      <span className="re-preloader__sub">Made Like a Gun · Pure Motorcycling</span>
    </div>
  );
}
