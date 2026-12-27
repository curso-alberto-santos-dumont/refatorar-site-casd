"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 2000;

/**
 * Animates from 0 to `value` when it enters the viewport. The server already
 * sends the final value, and frames are written straight to the DOM, without
 * re-rendering.
 */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();

      const animate = (now: number) => {
        const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
        node.textContent = String(Math.round(value * progress));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
