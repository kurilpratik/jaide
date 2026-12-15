"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JadeCube, type JadeCubeHandle } from "../jade-cube/jade-cube";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const backgrounds = {
  Checkerboard: "bg-[repeating-conic-gradient(#e6e6e6_0_25%,#ffffff_0_50%)] bg-[length:32px_32px]",
  White: "bg-white",
  Purple: "bg-ink",
  Black: "bg-black",
};
type Background = keyof typeof backgrounds;

export function JadeCubeDemo() {
  const section = useRef<HTMLElement>(null);
  const cube = useRef<JadeCubeHandle>(null);
  const [background, setBackground] = useState<Background>("Checkerboard");

  useGSAP(
    () => {
      const jade = cube.current?.state;
      if (!jade) return;
      gsap.matchMedia().add(
        { wide: "(min-width: 768px)", motion: "(prefers-reduced-motion: no-preference)" },
        ({ conditions }) => {
          if (!conditions?.motion) return;
          const side = conditions.wide ? 0.7 : 0.12;
          gsap
            .timeline({
              defaults: { ease: "sine.inOut", duration: 0.5 },
              scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
            })
            .to(jade.rotation, { y: "+=360", ease: "none", duration: 1 }, 0)
            .to(jade.rotation, { x: 14, z: -6 }, 0)
            .to(jade.rotation, { x: 0, z: 0 }, 0.5)
            .to(jade.position, { x: side, y: 0.06 }, 0)
            .to(jade.position, { x: 0, y: 0 }, 0.5)
            .to(jade, { scale: 0.86 }, 0)
            .to(jade, { scale: 1.04 }, 0.5);
        },
      );
    },
    { scope: section },
  );

  return (
    <main>
      <h1 className="sr-only">Jade cube demo</h1>
      <section ref={section} className={`relative h-[400vh] ${backgrounds[background]}`}>
        <div className="sticky top-0 h-svh overflow-hidden">
          <JadeCube ref={cube} label="A cube of polished green jade with brown and gold veins" />
        </div>
      </section>
      <fieldset className="fixed bottom-5 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white p-1 text-sm text-ink ring-1 ring-line">
        <legend className="sr-only">Page background</legend>
        {(Object.keys(backgrounds) as Background[]).map((name) => (
          <label
            key={name}
            className="cursor-pointer rounded-full px-3 py-2 has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name="background"
              className="sr-only"
              checked={background === name}
              onChange={() => setBackground(name)}
            />
            {name}
          </label>
        ))}
      </fieldset>
    </main>
  );
}
