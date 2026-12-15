"use client";

import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
import type { JadeScene } from "./scene";
import { createJadeState, type JadeInitialState, type JadeState } from "./state";

export type JadeCubeHandle = {
  /** Change these numbers at any time, directly or with GSAP. The cube redraws on the next frame. */
  state: JadeState;
};

type JadeCubeProps = {
  ref?: Ref<JadeCubeHandle>;
  /** Starting values. Read once, on mount. */
  initial?: JadeInitialState;
  className?: string;
  /** Describes the cube to screen readers. Leave out when it is decoration. */
  label?: string;
  /** Shown if the browser cannot run WebGL 2. */
  fallback?: ReactNode;
  maxPixelRatio?: number;
  onReady?: () => void;
};

/** A jade cube on a transparent canvas that fills its parent. */
export function JadeCube({
  ref,
  initial,
  className = "",
  label,
  fallback = null,
  maxPixelRatio = 2,
  onReady,
}: JadeCubeProps) {
  const host = useRef<HTMLDivElement>(null);
  const [state] = useState(() => createJadeState(initial));
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);
  const ready = useRef(onReady);

  useEffect(() => {
    ready.current = onReady;
  }, [onReady]);

  useImperativeHandle(ref, () => ({ state }), [state]);

  useEffect(() => {
    const parent = host.current;
    if (!parent) return;
    // Each run gets a fresh canvas, because a released WebGL context cannot be used again.
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    parent.append(canvas);

    let cancelled = false;
    let scene: JadeScene | undefined;
    const sizes = new ResizeObserver(() => scene?.resize(parent.clientWidth, parent.clientHeight));
    const visibility = new IntersectionObserver(([entry]) => scene?.setActive(entry.isIntersecting));
    const lost = (event: Event) => event.preventDefault();
    const restored = () => setAttempt((n) => n + 1);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);

    (async () => {
      const { createJadeScene } = await import("./scene");
      if (cancelled) return;
      const compact = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
      const created = await createJadeScene(canvas, state, {
        compact,
        maxPixelRatio: compact ? Math.min(maxPixelRatio, 1.75) : maxPixelRatio,
      });
      if (cancelled) return created.dispose();
      scene = created;
      scene.resize(parent.clientWidth, parent.clientHeight);
      sizes.observe(parent);
      visibility.observe(parent);
      setStatus("ready");
      ready.current?.();
    })().catch((error) => {
      if (cancelled) return;
      console.error("The jade cube could not start.", error);
      setStatus("failed");
    });

    return () => {
      cancelled = true;
      sizes.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      scene?.dispose();
      canvas.remove();
    };
  }, [state, maxPixelRatio, attempt]);

  return (
    <div
      className={`pointer-events-none relative size-full ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <div
        ref={host}
        className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
      {status === "failed" && fallback}
    </div>
  );
}
