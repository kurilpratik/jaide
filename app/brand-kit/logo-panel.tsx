"use client";

import Image from "next/image";
import { useState } from "react";
import { BackgroundSwitch } from "./background-switch";
import { Downloads, svgAndPng } from "./downloads";

/* Which version of the logo goes on which background. The gradient has near-black purple in it, so it only works on white. */
const surfaces = [
  { label: "White", version: "colour", logo: "Colour logo", panel: "bg-white text-ink" },
  { label: "Cream", version: "ink", logo: "Ink logo", panel: "bg-cream text-ink" },
  { label: "Ink", version: "white", logo: "White logo", panel: "bg-ink text-white" },
];

type Props = { file: string; name: string; alt: string; width: number; height: number };

export function LogoPanel({ file, name, alt, width, height }: Props) {
  const [selected, setSelected] = useState(0);
  const surface = surfaces[selected];
  const path = `/brand/logo/${file}-${surface.version}`;
  return (
    <div className={`flex flex-col gap-10 rounded-3xl p-5 ring-1 ring-line transition-colors duration-300 ring-inset md:p-7 ${surface.panel}`}>
      <BackgroundSwitch
        id={file}
        legend={`Background for the ${name}`}
        options={surfaces.map((s) => s.label)}
        selected={selected}
        onSelect={setSelected}
      />
      <div className="flex min-h-52 items-center justify-center md:min-h-80">
        <Image src={`${path}.svg`} alt={alt} width={width} height={height} className="h-auto w-[min(30rem,78%)]" />
      </div>
      <Downloads label={surface.logo} name={`${name}, ${surface.version}`} files={svgAndPng(path)} />
    </div>
  );
}
