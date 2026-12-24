"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useRef } from "react";
import { contact, nav } from "./content";

const bar = "flex h-11 items-center justify-between";
const roundButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-4";

const details = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "WhatsApp", value: "Chat with us", href: contact.whatsapp },
  { label: "Instagram", value: "@jaideecotech", href: contact.instagram },
];

/* The bar is hidden until barShown, so the JAIDE wordmark has the top edge to itself on load.
   Top bar plus a slide-in panel covering two thirds of the page (all of it on phones).
   The panel is a modal <dialog>, so focus trapping, Escape and focus return are native. */
export function SiteMenu({
  active,
  barShown,
  overWordmark,
  home = "",
}: {
  active: string;
  barShown: boolean;
  overWordmark: boolean;
  home?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <header
        className={`${bar} pointer-events-none fixed inset-x-0 top-4 z-40 px-6 transition-[opacity,visibility] duration-300 md:px-12 lg:px-[6vw] ${barShown ? "" : "invisible opacity-0"}`}
      >
        <Link
          href={`${home}/#top`}
          aria-label="Jaide Ecotech, back to top"
          className={`pointer-events-auto flex h-11 items-center rounded-full px-4 text-ink transition-[color,background-color,translate] duration-300 ${overWordmark ? "max-md:-translate-x-4 max-md:text-white md:bg-white/90 md:backdrop-blur-md" : "bg-white/90 backdrop-blur-md"}`}
        >
          <span className="font-display text-xl leading-none font-bold tracking-[0.02em] uppercase">
            Jaide Ecotech
          </span>
        </Link>
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className={`${roundButton} pointer-events-auto bg-ink text-white ring-1 ring-white/40 outline-ink`}
        >
          <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <path d="M2.5 7h15" />
            <path d="M2.5 13h15" />
          </svg>
        </button>
      </header>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-none translate-x-full overflow-y-auto overscroll-contain bg-ink p-0 text-white transition-[translate,display,overlay] transition-discrete duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop:bg-transparent open:translate-x-0 motion-reduce:transition-none md:w-2/3 starting:open:translate-x-full"
      >
        <div className="flex min-h-full flex-col gap-10 px-6 pt-4 pb-8 md:px-12 lg:pr-[6vw] lg:pl-[5vw]">
          <div className={bar}>
            <p className="text-sm text-white/90">Menu</p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className={`${roundButton} bg-white text-ink outline-white hover:bg-peach`}
            >
              <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
              </svg>
            </button>
          </div>

          <div className="flex grow flex-col justify-between gap-12 lg:flex-row lg:items-end lg:gap-10">
            <nav aria-label="Main">
              <ul className="group/list">
                {nav.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <Link
                      href={home + l.href}
                      onClick={close}
                      aria-current={active === l.href.replace(/^\/#?/, "") ? "true" : undefined}
                      style={{ transitionDelay: `0ms, 0ms, ${120 + i * 45}ms` }}
                      className="block w-fit py-[0.06em] pr-4 text-[clamp(2.5rem,min(5vw,7.5vh),5.5rem)] leading-[1.12] font-semibold tracking-[-0.04em] transition-[color,opacity,translate] duration-[200ms,200ms,700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-has-[a:hover]/list:opacity-50 hover:text-peach hover:opacity-100! focus-visible:text-peach focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-8 focus-visible:outline-none aria-[current]:text-peach motion-reduce:transition-none starting:translate-y-full"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:w-56 lg:shrink-0 lg:pb-3">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm lg:grid-cols-1">
                {details.map((d) => (
                  <div key={d.label} className="first:col-span-full">
                    <dt className="text-white/90">{d.label}</dt>
                    <dd className="mt-0.5">
                      <a
                        href={d.href}
                        onClick={() => posthog.capture("contact_link_clicked", { channel: d.label.toLowerCase() })}
                        {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="break-words underline-offset-4 hover:text-peach hover:underline"
                      >
                        {d.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`${home}/#contact`}
                onClick={() => {
                  posthog.capture("consultation_cta_clicked", { location: "menu" });
                  close();
                }}
                className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium text-ink transition hover:bg-peach hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
