# Jade cube

One jade cube on a transparent canvas. It fills its parent, draws nothing else apart from a soft halo, and never animates itself: the parent moves it by changing plain numbers.

Demo: `npm run dev`, then open `/jade-cube-demo`.

## Place it

```tsx
const cube = useRef<JadeCubeHandle>(null);

<div className="h-[60vh] w-full">
  <JadeCube ref={cube} initial={{ scale: 0.9 }} fallback={<img src="/jade.png" alt="" />} />
</div>
```

The parent needs a height. Use it in a Client Component. Everything is optional:

| Prop | Purpose |
| --- | --- |
| `initial` | Starting state, read once on mount |
| `label` | Description for screen readers; without it the cube is treated as decoration |
| `fallback` | Shown if WebGL 2 is unavailable (supply your own image) |
| `maxPixelRatio` | Upper limit for high-density screens, default 2 (1.75 on phones) |
| `onReady` | Called after the first draw |

## Control it

`cube.current.state` is available from the parent's first effect, before the 3D code has loaded. Change any number and the cube redraws on the next frame.

| State | Default | Unit |
| --- | --- | --- |
| `rotation.x/y/z` | 0, 42, 0 | degrees |
| `position.x/y/z` | 0, 0, 0 | cube widths |
| `scale` | 1 | multiplier |
| `camera.x/y/z` | 0, 2.5, 6.8 | cube widths; always looks at the centre |
| `camera.zoom` | 1 | multiplier |
| `light.glow` | 1 | light inside the stone; 0 switches it off |
| `light.halo` | 1 | soft light around the cube; 0 removes it |
| `light.intensity`, `back`, `ambient` | 1 | multiplier; `intensity` scales everything except `ambient`, `back` is the lamp behind |
| `material.translucency`, `clouds`, `veins`, `warmth`, `polish` | 1 | multiplier; `warmth` is the amber staining |

## Connect it to GSAP ScrollTrigger

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JadeCube, type JadeCubeHandle } from "./jade-cube/jade-cube";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const cube = useRef<JadeCubeHandle>(null);

  useGSAP(() => {
    const jade = cube.current?.state;
    if (!jade) return;

    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
        })
        .to(jade.rotation, { y: "+=360" }, 0)
        .to(jade.position, { x: 0.5 }, 0)
        .to(jade, { scale: 0.85 }, 0);
    });
  }, { scope: section });

  return (
    <section ref={section} className="relative h-[300vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <JadeCube ref={cube} />
      </div>
    </section>
  );
}
```

- Tween the nested object (`jade.rotation`), not a path such as `"rotation.y"`.
- The trailing `0` starts every tween together, so they share one scroll range.
- `scrub: true` follows the scrollbar exactly; `0.8` takes 0.8 seconds to catch up, which hides mouse-wheel steps.
- Keep `ease: "none"` on the rotation so the turn stays even. Section height sets its speed.
- `useGSAP` removes the timeline and ScrollTrigger when the component unmounts.

`app/jade-cube-demo/demo.tsx` has a two-stage version with separate desktop and mobile movement.

## Files

| File | Contents |
| --- | --- |
| `jade-cube.tsx` | React component, loading, resize and cleanup |
| `state.ts` | Controllable values and their defaults |
| `scene.ts` | Renderer, camera and frame loop |
| `shaders.ts` | Jade material, cloud noise and halo; each entry in `EMBERS` is one pocket of light |
| `veins.ts` | Generated vein textures; the numbers passed to `fromTop` and `within` place each vein |
| `geometry.ts` | Cube with uneven, hand-cut bevels |

It only draws when a value changes, pauses off screen, and lowers its resolution while moving on slow devices, then sharpens again at rest.
