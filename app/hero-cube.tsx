"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JadeCube, type JadeCubeHandle } from "./jade-cube/jade-cube";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The jade cube in the landing page hero, turned once by scrolling through the #top section. */
export function HeroCube() {
  const cube = useRef<JadeCubeHandle>(null);

  useGSAP(() => {
    const jade = cube.current?.state;
    if (!jade) return;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "sine.inOut", duration: 0.5 },
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom 30%", scrub: 0.8 },
        })
        .to(jade.rotation, { y: "+=360", ease: "none", duration: 1 }, 0)
        .to(jade.rotation, { x: 10, z: -5 }, 0)
        .to(jade.rotation, { x: 0, z: 0 }, 0.5)
        .to(jade.position, { y: 0.06 }, 0)
        .to(jade.position, { y: 0 }, 0.5)
        .to(jade.light, { glow: 1.25 }, 0)
        .to(jade.light, { glow: 1 }, 0.5)
        .to(jade, { scale: 0.9 }, 0)
        .to(jade, { scale: 1.05 }, 0.5);
    });
  });

  return (
    <JadeCube
      ref={cube}
      fallback={
        <div className="absolute top-1/2 left-1/2 aspect-square h-1/2 -translate-1/2 rounded-3xl bg-[linear-gradient(150deg,#d9f2e6_0%,#6fc19a_45%,#1f6b4a_100%)]" />
      }
    />
  );
}
