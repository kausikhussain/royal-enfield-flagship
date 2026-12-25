"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_ITEMS, ROUTE_LINKS, SITE_CONFIG } from "@/data/siteConfig";
import { getShowroomFlagships } from "@/data/bikes";
import { formatINR } from "@/lib/format";
import { scrollToAnchor } from "@/lib/scrollDirector";
import { showroomActions, useShowroomStore } from "@/state/showroomStore";

const FLAGSHIPS = getShowroomFlagships();

export function Header() {
  const pathname = usePathname();
  const store = useShowroomStore();
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastYRef = useRef(0);
  const programmaticScrollRef = useRef(false);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 24);
      if (programmaticScrollRef.current) {
        lastYRef.current = y;
        return;
      }
      if (y > 320 && y > lastYRef.current + 6) {
        setHidden(true);
        setMegaOpen(false);
      } else if (y < lastYRef.current - 4 || y <= 140) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll and manage focus trap / Escape on mobile sheet
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    anchor?: string,
  ) => {
    setMegaOpen(false);
    setMobileOpen(false);
    if (pathname === "/" && anchor) {
      e.preventDefault();
      programmaticScrollRef.current = true;
      setHidden(false);
      scrollToAnchor(`#${anchor}`, -12);
      window.setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 1150);
    } else if (href.startsWith("/#")) {
      setHidden(false);
    }
  };

  return (
    <>
      <header
        className={`re-header-wrap ${compact ? "is-compact" : ""} ${hidden ? "is-hidden" : ""}`}
      >
        <div
          className="re-header-pill"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <Link
            href="/"
            className="re-brand"
            onClick={(e) => handleNavClick(e, "/#home", "home")}
            aria-label="Royal Enfield Digital Flagship Home"
          >
            <span className="re-brand__crest" aria-hidden="true">
              RE
            </span>
            <span className="re-brand__text">
              <span className="re-brand__name">Royal Enfield</span>
              <span className="re-brand__sub">Pure Motorcycling · India</span>
            </span>
          </Link>

          <nav className="re-nav-desktop" aria-label="Primary Navigation">
            {MAIN_NAV_ITEMS.map((item) => {
              const isMoto = item.id === "motorcycles";
              const isActive =
                pathname === "/"
                  ? item.id === "home"
                  : pathname.startsWith("/models") && isMoto;

              if (isMoto) {
                return (
                  <div
                    key={item.id}
                    className="re-nav-item"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <Link
                      href={item.href}
                      className={`re-nav-link ${isActive ? "is-active" : ""}`}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={(e) => handleNavClick(e, item.href, item.sectionAnchor)}
                      onFocus={() => setMegaOpen(true)}
                    >
                      {item.label}
                    </Link>

                    {megaOpen && (
                      <div
                        className="re-megamenu"
                        role="region"
                        aria-label="Showroom Flagship Motorcycles"
                      >
                        {FLAGSHIPS.map((bike) => (
                          <Link
                            key={bike.slug}
                            href={`/models/${bike.slug}`}
                            className="re-megamenu__card"
                            onClick={() => setMegaOpen(false)}
                          >
                            <img
                              src={bike.heroImage}
                              alt={`${bike.name} studio profile`}
                              className="re-megamenu__thumb"
                              width={240}
                              height={150}
                            />
                            <span className="re-megamenu__name">{bike.name}</span>
                            <span className="re-megamenu__price tabular">
                              From {formatINR(bike.exShowroomMinINR)}*
                            </span>
                          </Link>
                        ))}
                        <div className="re-megamenu__footer">
                          <span>Ex-showroom {SITE_CONFIG.priceBaselineCity} · 17 active India models</span>
                          <div style={{ display: "flex", gap: "0.75rem" }}>
                            <Link
                              href={ROUTE_LINKS.models}
                              style={{ color: "var(--accent-brass-bright)", fontWeight: 700 }}
                              onClick={() => setMegaOpen(false)}
                            >
                              All 17 Motorcycles →
                            </Link>
                            <Link
                              href={ROUTE_LINKS.compare}
                              style={{ color: "var(--parchment)" }}
                              onClick={() => setMegaOpen(false)}
                            >
                              Compare
                            </Link>
                            <Link
                              href={ROUTE_LINKS.pricing}
                              style={{ color: "var(--parchment)" }}
                              onClick={() => setMegaOpen(false)}
                            >
                              India Pricing
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={item.id} className="re-nav-item">
                  <Link
                    href={item.href}
                    className={`re-nav-link ${isActive ? "is-active" : ""}`}
                    onClick={(e) => handleNavClick(e, item.href, item.sectionAnchor)}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="re-header-actions">
            <button
              type="button"
              className="re-garage-btn"
              onClick={() => showroomActions.toggleGarage(true)}
              aria-label={`Open Garage (${store.garage.length} saved motorcycles)`}
              data-testid="header-garage-btn"
            >
              <span>Garage</span>
              <span className="re-garage-count tabular">{store.garage.length}</span>
            </button>

            <button
              type="button"
              className="re-btn re-btn--crimson re-header-cta-desktop"
              onClick={() => showroomActions.openEnquiryModal({ enquiryType: "test_ride" })}
            >
              Book a Test Ride
            </button>

            <button
              ref={burgerRef}
              type="button"
              className="re-burger"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              data-testid="mobile-menu-trigger"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 6H21M3 12H21M3 18H21" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          ref={sheetRef}
          className="re-mobile-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          data-testid="mobile-nav-sheet"
        >
          <div>
            <div className="re-mobile-sheet__top">
              <span className="re-brand__name">Royal Enfield Pavilion</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="re-burger"
                style={{ display: "inline-flex" }}
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  burgerRef.current?.focus();
                }}
              >
                ✕
              </button>
            </div>

            <ul className="re-mobile-sheet__links">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="re-mobile-sheet__link"
                    onClick={(e) => handleNavClick(e, item.href, item.sectionAnchor)}
                  >
                    <span className="re-mobile-sheet__num">{item.number}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="re-mobile-sheet__routes">
              <Link href={ROUTE_LINKS.models} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                All 17 Models
              </Link>
              <Link href={ROUTE_LINKS.compare} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                Compare
              </Link>
              <Link href={ROUTE_LINKS.pricing} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                India Pricing
              </Link>
              <Link href={ROUTE_LINKS.dealers} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                Dealers
              </Link>
              <Link href={ROUTE_LINKS.ownership} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                Ownership
              </Link>
              <Link href={ROUTE_LINKS.experiences} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                Experiences
              </Link>
              <Link href={ROUTE_LINKS.archives} className="re-btn re-btn--ghost" onClick={() => setMobileOpen(false)}>
                Dispatches
              </Link>
            </div>

            <button
              type="button"
              className="re-btn re-btn--crimson"
              style={{ width: "100%" }}
              onClick={() => {
                setMobileOpen(false);
                showroomActions.openEnquiryModal({ enquiryType: "test_ride" });
              }}
            >
              Book a Test Ride
            </button>
          </div>
        </div>
      )}
    </>
  );
}
