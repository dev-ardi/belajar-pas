"use client";

import { useEffect, useState } from "react";

interface TextTypeProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  showCursor?: boolean;
  className?: string;
}

export function TextType({
  text,
  speedMs = 24,
  startDelayMs = 0,
  showCursor = true,
  className = "",
}: TextTypeProps) {
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [visibleLength, setVisibleLength] = useState(() => (reducedMotion ? text.length : 0));

  useEffect(() => {
    if (reducedMotion) return undefined;

    let intervalId: number | null = null;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setVisibleLength((prev) => {
          if (prev >= text.length) {
            if (intervalId !== null) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs, reducedMotion]);

  const isDone = visibleLength >= text.length;

  return (
    <span className={className}>
      {text.slice(0, visibleLength)}
      {showCursor && !isDone && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[2px] animate-pulse bg-primary align-baseline"
        />
      )}
    </span>
  );
}
