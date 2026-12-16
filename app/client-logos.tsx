"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import aegis from "../public/clients/aegis.png";
import colorVibes from "../public/clients/color-vibes.png";
import envisage from "../public/clients/envisage.png";
import heatWave from "../public/clients/heat-wave.png";
import lucknowGolfClub from "../public/clients/lucknow-golf-club.png";
import nestory from "../public/clients/nestory.png";
import travways from "../public/clients/travways.png";
import upTourism from "../public/clients/up-tourism.png";
import { clients } from "./content";

type Card = {
  src: StaticImageData;
  /** Logo height as a share of the card's width, so wide wordmarks and tall crests carry similar visual weight. */
  size: number;
  tone: string;
  /** Dark cards show the logo reversed to white. */
  reversed?: boolean;
  /** Resting centre, in % of the section: [x, y] on phones and tablets, then on desktop. */
  small: [number, number];
  large: [number, number];
  tilt: number;
};

const cards: Record<string, Card> = {
  "AEGIS Financial Services": { src: aegis, size: 0.24, tone: "bg-sand", small: [26, 15], large: [27, 24], tilt: -5 },
  "Envisage Communique": { src: envisage, size: 0.2, tone: "bg-ink", reversed: true, small: [73, 17], large: [42, 18], tilt: 3 },
  "Lucknow Golf Club": { src: lucknowGolfClub, size: 0.42, tone: "bg-tile", small: [29, 30], large: [57, 21], tilt: -3 },
  "Uttar Pradesh Tourism": { src: upTourism, size: 0.26, tone: "bg-sand", small: [76, 32], large: [73, 23], tilt: 6 },
  "Nestory Real Estate": { src: nestory, size: 0.36, tone: "bg-tile", small: [25, 70], large: [26, 77], tilt: 4 },
  "Travways Tours": { src: travways, size: 0.16, tone: "bg-sand", small: [72, 71], large: [42, 82], tilt: -4 },
  "Heat Wave Solutions": { src: heatWave, size: 0.25, tone: "bg-terracotta-600", reversed: true, small: [28, 85], large: [58, 79], tilt: 5 },
  "Color Vibes": { src: colorVibes, size: 0.22, tone: "bg-tile", small: [75, 86], large: [74, 78], tilt: -6 },
};

const TRAIL_SCALE = 1.3;

/* Every client rests around the headline. Sweeping the pointer pulls the cards out one by one
   to follow it, then each returns to its place. Without JavaScript, or with reduced motion,
   the resting layout is the whole design. */
export function ClientLogos() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const trail = useRef<{ x: number; y: number } | null>(null);
  const next = useRef(0);
  const layer = useRef(20);

  // Deals the cards out from behind the headline, once, when the section first comes into view.
  useEffect(() => {
    const s = section.current;
    const l = list.current;
    if (!s || !l || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (s.getBoundingClientRect().top < window.innerHeight * 0.6) return;

    const deal = Array.from(l.children as HTMLCollectionOf<HTMLElement>).map((card, i) => {
      const x = s.clientWidth / 2 - card.offsetLeft;
      const y = s.clientHeight / 2 - card.offsetTop;
      const animation = card.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(0.4)`, opacity: 0 },
          { opacity: 1, offset: 0.3 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 900, delay: i * 70, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" },
      );
      animation.pause();
      return animation;
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        deal.forEach((a) => a.play());
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(s);
    return () => {
      observer.disconnect();
      deal.forEach((a) => a.cancel());
    };
  }, []);

  function drop(x: number, y: number, dx: number, dy: number) {
    const s = section.current;
    const l = list.current;
    if (!s || !l) return;
    const card = l.children[next.current++ % l.children.length] as HTMLElement;

    // Keep the enlarged card inside the section.
    const halfW = (card.offsetWidth * TRAIL_SCALE) / 2;
    const halfH = (card.offsetHeight * TRAIL_SCALE) / 2;
    const cx = Math.min(s.clientWidth - halfW, Math.max(halfW, x)) - card.offsetLeft;
    const cy = Math.min(s.clientHeight - halfH, Math.max(halfH, y)) - card.offsetTop;
    const at = (ox: number, oy: number, scale: number) => `translate(${cx + ox}px, ${cy + oy}px) scale(${scale})`;

    card.getAnimations().forEach((a) => a.cancel());
    card.style.zIndex = String(layer.current++);
    const animation = card.animate(
      [
        { transform: at(-dx, -dy, 0.5), easing: "cubic-bezier(0.2, 0.9, 0.3, 1)" },
        { transform: at(0, 0, TRAIL_SCALE), offset: 0.2 },
        { transform: at(0, 0, TRAIL_SCALE), offset: 0.6, easing: "cubic-bezier(0.7, 0, 0.2, 1)" },
        { transform: "none" },
      ],
      { duration: 2400 },
    );
    animation.onfinish = () => {
      card.style.zIndex = "";
    };
  }

  function follow(e: React.PointerEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const from = (trail.current ??= { x, y });
    const dx = x - from.x;
    const dy = y - from.y;
    if (Math.hypot(dx, dy) < Math.min(150, box.width * 0.22)) return;
    drop(x, y, dx / 2, dy / 2);
    trail.current = { x, y };
  }

  const stop = () => {
    trail.current = null;
  };

  return (
    <section
      id="clients"
      data-panel
      ref={section}
      aria-labelledby="clients-title"
      onPointerMove={follow}
      onPointerLeave={stop}
      onPointerCancel={stop}
      className="relative isolate my-24 grid h-[64svh] min-h-[26rem] touch-pan-y place-content-center overflow-hidden [--card:min(25vw,11svh)] lg:my-40 lg:h-[60svh] lg:[--card:min(8.5vw,14svh)]"
    >
      <h2
        id="clients-title"
        className="pointer-events-none relative z-10 text-center text-[min(8.5vw,7svh)] leading-[0.98] font-semibold tracking-[-0.045em] lg:text-[min(4.5vw,9svh)]"
      >
        <span className="block text-ghost">{clients.title[0]}</span>
        <span className="block text-ink">{clients.title[1]}</span>
      </h2>
      <ul ref={list} aria-label="Clients">
        {clients.names.map((name) => {
          const card = cards[name];
          return (
            <li
              key={name}
              className={`absolute top-(--sy) left-(--sx) isolate grid aspect-3/2 w-(--card) -translate-1/2 place-items-center rounded-2xl select-none lg:top-(--ly) lg:left-(--lx) lg:rounded-[1.25rem] ${card.tone}`}
              style={
                {
                  "--sx": `${card.small[0]}%`,
                  "--sy": `${card.small[1]}%`,
                  "--lx": `${card.large[0]}%`,
                  "--ly": `${card.large[1]}%`,
                  rotate: `${card.tilt}deg`,
                } as React.CSSProperties
              }
            >
              <Image
                src={card.src}
                alt={name}
                sizes="320px"
                draggable={false}
                className={`w-auto max-w-none ${card.reversed ? "mix-blend-screen [filter:grayscale(1)_invert(1)_brightness(1.35)_contrast(1.5)]" : "mix-blend-multiply"}`}
                style={{ height: `calc(var(--card) * ${card.size})` }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
