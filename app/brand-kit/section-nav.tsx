"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

/* The page index beside the sections on desktop. The current one is the last to pass the upper part of the screen. */
export function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const update = () => {
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight * 0.4;
      });
      setActive((passed.at(-1) ?? sections[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav aria-label="Brand kit sections" className="sticky top-28 hidden self-start lg:block">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className="inline-block py-1.5 text-muted underline-offset-4 outline-offset-4 outline-ink transition-colors hover:text-terracotta-600 aria-[current]:font-semibold aria-[current]:text-ink"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
