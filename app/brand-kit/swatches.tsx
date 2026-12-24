"use client";

import { useEffect, useState } from "react";

export type Swatch = { name: string; hex: string; dark?: boolean };

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");

/* A strip of colours. Clicking one copies its HEX value. */
export function Swatches({ swatches, className }: { swatches: Swatch[]; className: string }) {
  const [result, setResult] = useState<{ hex: string; text: string } | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 1600);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setResult({ hex, text: "Copied" });
    } catch {
      setResult({ hex, text: "Couldn’t copy" });
    }
  };

  return (
    <>
      <ul className={`grid overflow-hidden rounded-3xl border border-line ${className}`}>
        {swatches.map(({ name, hex, dark }) => (
          <li key={hex} className="flex">
            <button
              type="button"
              onClick={() => copy(hex)}
              aria-label={`${name}, copy ${hex}`}
              style={{ backgroundColor: hex }}
              className={`group flex min-h-44 grow cursor-pointer flex-col justify-between gap-8 p-5 text-left text-sm -outline-offset-6 outline-current ${dark ? "text-white" : "text-ink"}`}
            >
              <span className="font-medium">{name}</span>
              <span className="tabular-nums">
                <span className="block font-medium underline-offset-4 group-hover:underline">{result?.hex === hex ? result.text : hex.toUpperCase()}</span>
                <span className="block">RGB {rgb(hex)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {result && `${result.text} ${result.hex}`}
      </p>
    </>
  );
}
