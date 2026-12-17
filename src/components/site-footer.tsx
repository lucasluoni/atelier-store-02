import Link from "next/link";

import { ChevronRightIcon } from "@/components/icons";

const helpLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Shipping & Returns", href: "/shipping" },
  { label: "Sitemap", href: "/sitemap" },
];

const companyLinks = [
  { label: "About Atelier", href: "/about" },
  { label: "Craftsmanship", href: "/craftsmanship" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Careers", href: "/careers" },
  { label: "Legal", href: "/legal" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Settings", href: "/cookies" },
];

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="label text-muted">{title}</h2>
      <ul className="mt-6 stack gap-5">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="link text-small">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Inline field with trailing arrow. Submission is not wired yet, so the submit
 * button stays disabled (which also blocks implicit Enter submission).
 */
function LineField({ id, label, type, placeholder }: { id: string; label: string; type: string; placeholder: string }) {
  return (
    <form className="relative" aria-label={label}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input id={id} name={id} type={type} placeholder={placeholder} className="field-line" />
      <button
        type="submit"
        disabled
        aria-label={`Submit ${label.toLowerCase()} (coming soon)`}
        className="absolute top-1/2 right-0 -translate-y-1/2 disabled:cursor-not-allowed"
      >
        <ChevronRightIcon width={16} height={16} />
      </button>
    </form>
  );
}

export function SiteFooter() {
  return (
    <footer className="surface-night overflow-hidden">
      <div className="container-page section">
        <div className="grid-footer">
          <LinkColumn title="May we help you?" links={helpLinks} />
          <LinkColumn title="The Company" links={companyLinks} />

          <div className="stack gap-12 md:col-span-2 lg:col-span-1">
            <div>
              <h2 className="label text-muted">Boutique Locator</h2>
              <div className="mt-4">
                <LineField id="store-search" label="Boutique search" type="search" placeholder="Country/Region, City" />
              </div>
            </div>

            <div id="newsletter">
              <h2 className="label text-muted">Letters from the Atelier</h2>
              <p className="mt-4 text-small">
                Early access to new collections, private events and stories from our workshops.
              </p>
              <div className="mt-4">
                <LineField id="newsletter-email" label="Newsletter email" type="email" placeholder="Email" />
              </div>
            </div>

            <div>
              <h2 className="label text-muted">Language</h2>
              <p className="mt-4 text-small">English</p>
            </div>
          </div>
        </div>

        <p className="mt-16 text-caption text-muted">© Atelier. All rights reserved.</p>
      </div>

      <p aria-hidden="true" className="wordmark-giant -mb-[0.12em] select-none">
        Atelier
      </p>
    </footer>
  );
}
