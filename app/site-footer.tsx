import Link from "next/link";
import { clients, contact, footer } from "./content";

type FooterLink = { label: string; href: string };

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/* Outlined label with a pointed right edge. */
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex h-7 w-fit items-stretch text-ink">
      <span className="flex items-center rounded-l-md border border-r-0 border-current pr-1 pl-2 font-display text-sm font-semibold tracking-[0.08em] uppercase">
        {children}
      </span>
      <svg viewBox="0 0 9 28" className="h-7 w-[9px]" fill="none" aria-hidden>
        <path d="M0 .5h1.5L8.4 14 1.5 27.5H0" stroke="currentColor" strokeLinejoin="round" />
      </svg>
    </h3>
  );
}

function LinkGroup({ title, links, home = "" }: { title: string; links: FooterLink[]; home?: string }) {
  return (
    <div>
      <Tag>{title}</Tag>
      <ul className="mt-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href.startsWith("/") ? home + l.href : l.href}
              {...external(l.href)}
              className="inline-block py-1.5 text-ink underline-offset-4 hover:text-terracotta-600 hover:underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* `home` is the main site's address, for a page served from another domain. */
export function SiteFooter({ home }: { home?: string }) {
  return (
    <footer
      id="footer"
      data-panel
      className="flex flex-col gap-2.5 bg-[linear-gradient(115deg,#b5532b_0%,#d2692f_22%,#e59a5c_48%,#e8cfae_74%,#efeddc_100%)] px-6 pt-32 pb-4 md:px-12 lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(17rem,25%)] lg:px-[6vw] lg:pt-[24vh]"
    >
      <div data-reveal="grow" className="flex flex-col justify-between gap-14 rounded-3xl bg-white p-6 md:p-10">
        <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_auto] lg:gap-x-6 xl:gap-x-10">
          <div className="space-y-8">
            <LinkGroup title="Company" links={footer.company} home={home} />
          </div>
          <LinkGroup title="Services" links={footer.offerings.map((label) => ({ label, href: "/#services" }))} home={home} />
          <div className="space-y-8">
            <LinkGroup title="Products" links={footer.products} home={home} />
            <LinkGroup
              title="Contact"
              links={[
                { label: contact.phone, href: contact.phoneHref },
                { label: "WhatsApp", href: contact.whatsapp },
                { label: contact.email, href: `mailto:${contact.email}` },
              ]}
            />
          </div>
        </nav>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-ink">
          <Tag>Office</Tag>
          <address className="not-italic">{contact.address}</address>
        </div>
      </div>

      {/* Two cards split by a slanted gap. Each is a straight block joined to a skewed one,
          so the slanted edge keeps its rounded corners at any width. */}
      <div data-reveal="grow" className="flex flex-col">
        <div className="relative z-0 px-6 pt-8 pb-16 md:px-10 lg:px-8">
          <span aria-hidden className="absolute inset-x-0 top-0 bottom-1/2 -z-10 rounded-t-3xl bg-white" />
          <span aria-hidden className="absolute inset-x-0 top-[45%] bottom-0 -z-10 origin-left -skew-y-2 rounded-b-3xl bg-white lg:-skew-y-[3.5deg]" />
          <p className="font-display text-4xl leading-none lg:text-3xl xl:text-4xl font-bold tracking-[0.01em] whitespace-nowrap text-ink uppercase">
            Jaide Ecotech
          </p>
        </div>
        <div className="relative z-0 mt-2.5 flex grow flex-col justify-between gap-12 px-6 pt-10 pb-8 md:px-10 lg:px-8">
          <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 origin-left -skew-y-2 rounded-t-3xl bg-white -z-10 lg:-skew-y-[3.5deg]" />
          <span aria-hidden className="absolute inset-x-0 top-1/4 bottom-0 -z-10 rounded-b-3xl bg-white" />
          <div>
            <ul className="flex flex-wrap gap-x-5">
              {footer.legal.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...external(l.href)}
                    className="inline-block py-1.5 text-ink underline-offset-4 hover:text-terracotta-600 hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 text-sm">
              {clients.registrations.map((r) => (
                <div key={r.label}>
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-center justify-between gap-4 text-ink">
            <p className="text-sm text-balance">© 2026 Jaide Ecotech Pvt Ltd</p>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-11 shrink-0 place-items-center rounded-lg bg-tile transition hover:bg-sand"
            >
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <rect x="2.5" y="2.5" width="15" height="15" rx="4.5" />
                <circle cx="10" cy="10" r="3.6" />
                <circle cx="14.4" cy="5.6" r=".6" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
