import Link from "next/link";

// Button hovers. Vertical on purpose: a horizontal skew leaves it unchanged, so the two
// blocks of a button still match where they overlap.
export const ctaGradient =
  "bg-[linear-gradient(to_bottom,var(--color-indigo-700),var(--color-purple-500))]";
const sandGradient = "bg-[linear-gradient(to_bottom,var(--color-sand),var(--color-peach))]";

// WhatsApp's greens are too light for white text, so the label is a very dark green.
const whatsappGradient = "bg-[linear-gradient(to_bottom,#5cf27f,#1fbf57)]";
const whatsappHover = "bg-[linear-gradient(to_bottom,#86f8a0,#25d366)]";

const slantTones = {
  dark: { text: "text-white", fill: "bg-ink", layer: "", hoverFill: ctaGradient },
  sand: { text: "text-terracotta-700", fill: "bg-sand", layer: "", hoverFill: sandGradient },
  light: { text: "text-ink", fill: "bg-white group-hover:bg-sand", layer: "", hoverFill: "" },
  whatsapp: { text: "text-[#04291a]", fill: whatsappGradient, layer: "", hoverFill: whatsappHover },
  ghost: { text: "text-white", fill: "bg-white", layer: "opacity-20 transition-opacity group-hover:opacity-30", hoverFill: "" },
};

type SlantLink = { href: string; label: string; tone: keyof typeof slantTones; icon?: React.ReactNode };

/* A straight block joined to a skewed one, the same construction as the footer cards. `slant` is
   the side that leans. The fade sits on the layer, so the overlap never shows. */
export function SlantButton({ href, label, tone, icon, slant = "right", large = false }: SlantLink & { slant?: "left" | "right"; large?: boolean }) {
  const size = large ? "h-13 px-4 text-sm sm:h-15 sm:px-7 sm:text-lg lg:h-13 lg:px-6 lg:text-base" : "h-12 px-4 text-sm sm:px-5";
  const t = slantTones[tone];
  const [straight, slanted] = slant === "right" ? ["left-0 rounded-l-xl", "right-0 rounded-r-xl"] : ["right-0 rounded-r-xl", "left-0 rounded-l-xl"];
  return (
    <Link
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative isolate inline-flex items-center gap-2 rounded-xl font-medium whitespace-nowrap outline-offset-4 transition-transform motion-safe:active:scale-[0.97] ${size} ${t.text}`}
    >
      <span aria-hidden className={`absolute inset-0 -z-10 ${t.layer}`}>
        <span className={`absolute inset-y-0 w-3/4 transition-colors ${straight} ${t.fill}`} />
        <span className={`absolute inset-y-0 w-1/2 -skew-x-12 transition-colors ${slanted} ${t.fill}`} />
      </span>
      {t.hoverFill && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <span className={`absolute inset-y-0 w-3/4 ${straight} ${t.hoverFill}`} />
          <span className={`absolute inset-y-0 w-1/2 -skew-x-12 ${slanted} ${t.hoverFill}`} />
        </span>
      )}
      {icon}
      {label}
    </Link>
  );
}

/* Two buttons split by a slanted gap. */
export function SlantPair({ links, large = false }: { links: [SlantLink, SlantLink]; large?: boolean }) {
  return (
    <div className="flex gap-1.5">
      {links.map((link, i) => (
        <SlantButton key={link.href} {...link} slant={i === 0 ? "right" : "left"} large={large} />
      ))}
    </div>
  );
}
