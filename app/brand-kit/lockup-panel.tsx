"use client";

import { useState } from "react";
import { BackgroundSwitch } from "./background-switch";

const surfaces = [
  { label: "White", version: "colour", panel: "bg-white text-ink" },
  { label: "Ink", version: "white", panel: "bg-ink text-white" },
];

/* Partner logo to the right, as tall as the letters, with the same half-height gap either side of the rule.
   The lines and the placeholder take the panel's text colour. */
export function LockupPanel() {
  const [selected, setSelected] = useState(1);
  const surface = surfaces[selected];
  return (
    <div
      data-reveal
      className={`flex min-h-80 flex-col gap-10 rounded-3xl p-5 ring-1 ring-line transition-colors duration-300 ring-inset md:min-h-[28rem] md:p-7 ${surface.panel}`}
    >
      <BackgroundSwitch
        id="partner-lockup"
        legend="Background for the partner logo example"
        options={surfaces.map((s) => s.label)}
        selected={selected}
        onSelect={setSelected}
      />
      {/* The bottom padding balances the switch, so the logos sit in the middle of the panel. */}
      <div className="flex grow items-center pb-23 md:px-9">
        <svg viewBox="0 0 5337 726" role="img" aria-label="The Jaide logo, a thin vertical line, then the partner logo at the same height" className="w-full">
          <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="5 5">
            <path d="M0 0H5337M0 710H5337" vectorEffect="non-scaling-stroke" />
          </g>
          <image href={`/brand/logo/jaide-logo-${surface.version}.svg`} width="2611" height="726" />
          <path d="M2974 0V710" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <rect x="3337" width="2000" height="710" fill="currentColor" fillOpacity="0.14" />
          <text x="4337" y="355" fill="currentColor" fontSize="250" fontWeight="500" textAnchor="middle" dominantBaseline="central">
            Partner logo
          </text>
        </svg>
      </div>
    </div>
  );
}
