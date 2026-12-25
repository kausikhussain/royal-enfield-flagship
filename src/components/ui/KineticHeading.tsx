"use client";

import { useRef } from "react";

interface KineticHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function KineticHeading({
  text,
  as: Tag = "h2",
  className = "",
}: KineticHeadingProps) {
  const words = text.trim().split(/\s+/);
  const lastWordRef = useRef<HTMLSpanElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = lastWordRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const rel = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const widthVal = Math.round(82 + rel * 28);
    el.style.setProperty("--kw", String(widthVal));
  };

  const handleLeave = () => {
    lastWordRef.current?.style.setProperty("--kw", "82");
  };

  return (
    <Tag
      className={`display-heading ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => {
          const isLast = idx === words.length - 1;
          return (
            <span key={`${word}-${idx}`}>
              {isLast ? (
                <span
                  ref={lastWordRef}
                  className="kinetic-word"
                  style={{ minWidth: `${Math.max(word.length * 0.52, 2)}ch` }}
                >
                  {word}
                </span>
              ) : (
                <span>{word}</span>
              )}
              {idx < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
