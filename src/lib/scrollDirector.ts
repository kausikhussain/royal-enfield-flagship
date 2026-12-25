"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerBound = false;
let initialized = false;
const sleepCallbacks = new Map<Element, (sleeping: boolean) => void>();
let sleepObserver: IntersectionObserver | null = null;

function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
}

function handleTicker(time: number) {
  if (lenisInstance) {
    lenisInstance.raf(time * 1000);
  }
}

export function initScrollDirector(): () => void {
  if (typeof window === "undefined" || initialized) {
    return () => {};
  }
  initialized = true;

  const reduced = isReducedMotion();
  const touch = isTouchDevice();

  // Desktop non-reduced-motion: single GSAP ticker driving Lenis + ScrollTrigger
  if (!reduced && !touch) {
    lenisInstance = new Lenis({
      lerp: 0.088,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisInstance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(handleTicker);
    gsap.ticker.lagSmoothing(0);
    tickerBound = true;
  }

  // Shared IntersectionObserver for sleeping off-screen 3D & marquee stages
  if ("IntersectionObserver" in window) {
    sleepObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = sleepCallbacks.get(entry.target);
          if (cb) {
            cb(!entry.isIntersecting);
          }
        }
      },
      { rootMargin: "220px 0px" },
    );
    for (const el of sleepCallbacks.keys()) {
      sleepObserver.observe(el);
    }
  }

  return () => {
    destroyScrollDirector();
  };
}

export function destroyScrollDirector(): void {
  if (tickerBound) {
    gsap.ticker.remove(handleTicker);
    tickerBound = false;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  if (sleepObserver) {
    sleepObserver.disconnect();
    sleepObserver = null;
  }
  initialized = false;
}

export function observeSectionSleep(
  element: Element,
  onSleepChange: (sleeping: boolean) => void,
): () => void {
  sleepCallbacks.set(element, onSleepChange);
  sleepObserver?.observe(element);

  return () => {
    sleepObserver?.unobserve(element);
    sleepCallbacks.delete(element);
  };
}

export function scrollToAnchor(target: string | number, offset = 0): void {
  if (typeof window === "undefined") return;
  const reduced = isReducedMotion();

  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.05,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target + offset, behavior: reduced ? "auto" : "smooth" });
    return;
  }

  const el = document.querySelector(target);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
}

export function getMotionPreferences(): { reduced: boolean; touch: boolean } {
  return { reduced: isReducedMotion(), touch: isTouchDevice() };
}
