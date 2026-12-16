const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/* Brings [data-reveal] elements in gently, once, as they scroll into view. Ones that arrive together
   are staggered. The default fades and rises, "grow" fades and scales up slightly (for images, and
   where a vertical shift would cause a scrollbar), and "stacked" is the default but only below
   desktop, for blocks with their own desktop motion.
   Anything already on screen is left alone. Without JavaScript, or with reduced motion, nothing is hidden. */
export function startReveals(root: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const waiting = new Map<Element, Animation>();
  const all: Animation[] = [];

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        const animation = waiting.get(entry.target);
        if (!entry.isIntersecting || !animation) continue;
        animation.effect?.updateTiming({ delay: order++ * 80 });
        animation.play();
        waiting.delete(entry.target);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  for (const el of root.querySelectorAll<HTMLElement>("[data-reveal]")) {
    const kind = el.dataset.reveal;
    if (kind === "stacked" && desktop) continue;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) continue;
    // `translate` and `scale` rather than `transform`, so elements keep any transform of their own.
    const from = kind === "grow" ? { opacity: 0, scale: "0.97" } : { opacity: 0, translate: "0 1.5rem" };
    const animation = el.animate([from, {}], { duration: 800, easing: EASE, fill: "backwards" });
    animation.pause();
    waiting.set(el, animation);
    all.push(animation);
    observer.observe(el);
  }

  return () => {
    observer.disconnect();
    all.forEach((a) => a.cancel());
  };
}
