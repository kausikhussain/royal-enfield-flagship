"use client";

import { useEffect, useRef } from "react";

interface LightboxModalProps {
  open: boolean;
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  onClose: () => void;
}

export function LightboxModal({
  open,
  src,
  alt,
  caption,
  credit,
  onClose,
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="re-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen photograph viewer: ${alt}`}
      data-testid="lightbox-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="re-modal-panel" style={{ width: "min(1120px, 96vw)", padding: "1.1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
          <span className="eyebrow-label">{caption ?? alt}</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="re-burger"
            style={{ display: "inline-flex" }}
            aria-label="Close image lightbox"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <div style={{ background: "#090807", borderRadius: "4px", padding: "0.5rem", textAlign: "center" }}>
          <img
            src={src}
            alt={alt}
            style={{
              maxHeight: "72vh",
              width: "100%",
              objectFit: "contain",
              marginInline: "auto",
            }}
          />
        </div>
        {credit && (
          <p style={{ margin: "0.75rem 0 0", fontSize: "0.8rem", color: "var(--text-on-dark-muted)" }}>
            Credit &amp; License: {credit}
          </p>
        )}
      </div>
    </div>
  );
}
