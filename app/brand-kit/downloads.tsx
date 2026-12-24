type File = { href: string; format: string };

/* The name of an asset with its download links, along the bottom of a panel. `name` completes each link for screen readers. */
export function Downloads({ label, name, files }: { label: string; name: string; files: File[] }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <p className="text-sm font-medium">{label}</p>
      <ul className="-mx-2 flex">
        {files.map((f) => (
          <li key={f.href}>
            <a
              href={f.href}
              download
              aria-label={`Download ${name}, ${f.format}`}
              className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium underline decoration-1 underline-offset-4 outline-current hover:decoration-2"
            >
              {f.format}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const svgAndPng = (path: string): File[] => [
  { href: `${path}.svg`, format: "SVG" },
  { href: `${path}.png`, format: "PNG" },
];
