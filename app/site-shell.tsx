"use client";

import { useEffect, useRef, useState } from "react";
import { startReveals } from "./reveal";
import { SiteMenu } from "./site-menu";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* Pages without the hero wordmark pass `barAlwaysShown`, so the top bar is there from the start.
   Pages with their own menu item pass its name as `page`, which marks it as current.
   A page served from another domain passes the main site's address as `home`, so the menu links lead back there. */
type Props = { children: React.ReactNode; barAlwaysShown?: boolean; page?: string; home?: string };

export function SiteShell({ children, barAlwaysShown = false, page, home }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");
  // The top bar waits until a quarter of a screen has been scrolled, then stays for the rest of the visit.
  const [barShown, setBarShown] = useState(barAlwaysShown);
  // Whether the bar sits over the hero's wordmark, which on phones is a colour panel.
  const [overWordmark, setOverWordmark] = useState(!barAlwaysShown);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel], [data-progress]"));
    const wordmark = el.querySelector("[data-wordmark]");
    let raf = 0;

    // Tracks the section in view and gives each one its scroll progress (0 to 1) as --p.
    // [data-progress] marks a block inside a section that only needs its own --p.
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let current = "top";
      for (const p of panels) {
        const r = p.getBoundingClientRect();
        const pinned = r.height - vh;
        const progress = pinned > vh * 0.5 ? -r.top / pinned : (vh * 0.85 - r.top) / (vh * 0.7);
        if (p.id && r.top <= vh * 0.5) current = p.id;
        p.style.setProperty("--p", clamp(progress, 0, 1).toFixed(3));
      }
      setActive(current);
      if (window.scrollY > vh * 0.25) setBarShown(true);
      // 60px is the bottom edge of the bar.
      setOverWordmark(!!wordmark && wordmark.getBoundingClientRect().bottom > 60);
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

  useEffect(() => (root.current ? startReveals(root.current) : undefined), []);

  return (
    <>
      <div ref={root}>{children}</div>

      <SiteMenu active={page ?? active} barShown={barShown} overWordmark={overWordmark} home={home} />
    </>
  );
}
