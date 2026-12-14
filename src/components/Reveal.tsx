"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Fades its content in the first time it scrolls into view.
 * The hidden state lives in CSS and only applies when scripts run.
 */
export const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Tells the inline gate in layout.tsx that reveals are being handled.
    window.__revealReady = true;
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal data-visible={visible ? "true" : undefined} className={className}>
      {children}
    </div>
  );
};
