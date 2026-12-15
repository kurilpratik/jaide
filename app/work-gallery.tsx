"use client";

import { useEffect, useRef } from "react";
import { caseStudies } from "./content";
import { workMedia } from "./work-media";

// Must match the `pin` custom variant in globals.css.
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)";

/* The one sideways part of the page. On desktop the section pins and vertical scrolling
   moves the projects across; elsewhere it is a plain swipeable strip. The pinned height is
   one viewport plus the strip's overflow: every card, the gaps between them and two gutters. Cards keep a
   minimum width so a short, wide window still has something to scroll. */
export function WorkGallery({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = runway.current;
    const s = strip.current;
    if (!r || !s) return;
    const mq = window.matchMedia(PIN_QUERY);
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!mq.matches) {
        s.style.transform = "";
        return;
      }
      const runwayLength = r.offsetHeight - window.innerHeight;
      const overflow = s.offsetWidth - r.clientWidth;
      const progress = runwayLength > 0 ? -r.getBoundingClientRect().top / runwayLength : 0;
      s.style.transform = `translate3d(${-Math.min(1, Math.max(0, progress)) * overflow}px, 0, 0)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // A sideways swipe over the pinned row should move it too, not trigger browser back/forward.
    const onWheel = (e: WheelEvent) => {
      if (!mq.matches || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      window.scrollBy({ top: e.deltaX, behavior: "instant" });
    };

    update();
    r.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    mq.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(raf);
      r.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      mq.removeEventListener("change", queue);
    };
  }, []);

  // While pinned, tabbing to a project has to scroll the page to bring it on screen.
  function reveal(card: HTMLElement) {
    const r = runway.current;
    const s = strip.current;
    if (!r || !s || !window.matchMedia(PIN_QUERY).matches || !card.matches(":focus-visible")) return;
    const overflow = s.offsetWidth - r.clientWidth;
    if (overflow <= 0) return;
    const centred = card.offsetLeft - (r.clientWidth - card.offsetWidth) / 2;
    const progress = Math.min(1, Math.max(0, centred / overflow));
    const top = r.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (r.offsetHeight - window.innerHeight) });
  }

  function step(direction: 1 | -1) {
    const r = runway.current;
    const s = strip.current;
    const card = s?.querySelector<HTMLElement>("button");
    if (!r || !s || !card) return;
    const distance = direction * (card.offsetWidth + parseFloat(getComputedStyle(s).columnGap));
    if (!window.matchMedia(PIN_QUERY).matches) {
      s.scrollBy({ left: distance });
      return;
    }
    const overflow = s.offsetWidth - r.clientWidth;
    if (overflow <= 0) return;
    const runwayLength = r.offsetHeight - window.innerHeight;
    const start = r.getBoundingClientRect().top + window.scrollY;
    const target = window.scrollY - start + (distance / overflow) * runwayLength;
    window.scrollTo({ top: start + Math.min(runwayLength, Math.max(0, target)) });
  }

  function open(index: number) {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    d.querySelector<HTMLElement>(`[data-project="${index}"]`)?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <div
        ref={runway}
        style={{ "--cards": caseStudies.items.length } as React.CSSProperties}
        className="[--card-h:max(14rem,100vh-17rem)] [--card-w:max(var(--card-h)*1.4,50vw)] pin:h-[calc(100vh+max(0px,var(--card-w)*var(--cards)+1.25rem*(var(--cards)-1)+12vw-100vw))]"
      >
        <div className="flex flex-col gap-10 pin:sticky pin:top-0 pin:h-screen pin:justify-center pin:overflow-x-clip pin:pt-20 pin:pb-6">
          <div className="flex flex-col gap-5 px-6 md:px-12 lg:flex-row lg:items-end lg:gap-10 lg:px-[6vw]">
            {children}
            <div className="flex gap-2 lg:ml-auto pointer-coarse:hidden">
              {([-1, 1] as const).map((direction) => (
                <button
                  key={direction}
                  type="button"
                  onClick={() => step(direction)}
                  aria-label={direction === 1 ? "Next project" : "Previous project"}
                  className="grid size-11 cursor-pointer place-items-center rounded-full text-ink ring-1 ring-line transition hover:ring-ink"
                >
                  <svg viewBox="0 0 16 16" fill="none" className={`size-4 ${direction === -1 ? "rotate-180" : ""}`} aria-hidden>
                    <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div
            ref={strip}
            className="relative flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 py-2 md:scroll-px-12 md:px-12 lg:scroll-px-[6vw] lg:px-[6vw] pin:w-max pin:snap-none pin:gap-5 pin:overflow-visible pin:will-change-transform"
          >
            {caseStudies.items.map((item, i) => {
              const Media = workMedia[item.client];
              return (
                <button
                  key={item.client}
                  type="button"
                  onClick={() => open(i)}
                  onFocus={(e) => reveal(e.currentTarget)}
                  className="relative aspect-[1.4] w-[86vw] max-w-3xl shrink-0 snap-start cursor-zoom-in overflow-hidden rounded-3xl bg-tile text-left outline-offset-4 pin:aspect-auto pin:h-(--card-h) pin:w-(--card-w) pin:max-w-none"
                  aria-label={`Open ${item.client} project`}
                >
                  {Media && <Media />}
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow-sm backdrop-blur">
                    {item.tags[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 backdrop:bg-ink/40"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white/90 px-6 py-4 backdrop-blur md:px-10">
          <p className="text-sm font-semibold text-ink">
            {caseStudies.eyebrow}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
          >
            Close
          </button>
        </div>
        <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-16 px-6 py-12 md:grid-cols-2 md:px-10 md:py-16">
          {caseStudies.items.map((item, i) => {
            const Media = workMedia[item.client];
            return (
              <article key={item.client} data-project={i} className="scroll-mt-24">
                <div className="aspect-[1.4] overflow-hidden rounded-3xl bg-tile">{Media && <Media />}</div>
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink">{item.client}</h3>
                  {item.meta && <p className="text-sm text-muted">{item.meta}</p>}
                </div>
                <p className="mt-2 text-sm font-medium text-terracotta-600">{item.tags.join(" · ")}</p>
                <p className="mt-4 leading-relaxed">{item.body}</p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-ink"
                  >
                    Visit site ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
