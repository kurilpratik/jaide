"use client";

import { useEffect, useRef, useState } from "react";
import { SiteMenu } from "./site-menu";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function SiteShell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
    let raf = 0;

    // Tracks the section in view and gives each one its scroll progress (0 to 1) as --p.
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let current = "top";
      for (const p of panels) {
        const r = p.getBoundingClientRect();
        const pinned = r.height - vh;
        const progress = pinned > vh * 0.5 ? -r.top / pinned : (vh * 0.85 - r.top) / (vh * 0.7);
        if (r.top <= vh * 0.5) current = p.id;
        p.style.setProperty("--p", clamp(progress, 0, 1).toFixed(3));
      }
      setActive(current);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <>
      <div ref={root}>{children}</div>

      <SiteMenu active={active} />
    </>
  );
}
