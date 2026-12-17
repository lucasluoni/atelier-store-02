import Link from "next/link";

import { BagIcon, CloseIcon, MenuIcon, PlusIcon, SearchIcon } from "@/components/icons";

const MENU_ID = "site-menu";

const menuLinks = [
  { label: "New Arrivals", href: "/new" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Handbags", href: "/women/handbags" },
  { label: "Jewelry & Watches", href: "/jewelry" },
  { label: "Gifts", href: "/gifts" },
];

const serviceLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Book an Appointment", href: "/services/appointment" },
  { label: "Find a Boutique", href: "/stores" },
];

type SiteHeaderProps = {
  /** "overlay" sits transparently on a hero image; "solid" is sticky and white. */
  variant?: "overlay" | "solid";
};

export function SiteHeader({ variant = "solid" }: SiteHeaderProps) {
  return (
    <>
      <header className={variant === "overlay" ? "header-overlay" : "header-solid"}>
        <div className="justify-self-start">
          <Link href="/contact" className="link-nav inline-flex items-center gap-2">
            <PlusIcon width={16} height={16} />
            <span className="hidden md:inline">Contact Us</span>
            <span className="sr-only md:hidden">Contact Us</span>
          </Link>
        </div>

        <Link
          href="/"
          className="font-display text-lg tracking-[0.2em] uppercase md:text-2xl md:tracking-[0.3em] lg:text-[1.75rem]"
          aria-label="Atelier, home"
        >
          Atelier
        </Link>

        <nav aria-label="Utility" className="flex items-center justify-self-end">
          <Link href="/search" className="btn-icon max-sm:hidden" aria-label="Search">
            <SearchIcon />
          </Link>
          <Link href="/cart" className="btn-icon" aria-label="Shopping bag">
            <BagIcon />
          </Link>
          <button
            type="button"
            popoverTarget={MENU_ID}
            className="link-nav ml-2 inline-flex cursor-pointer items-center gap-2 uppercase"
          >
            <MenuIcon />
            <span className="hidden md:inline">Menu</span>
            <span className="sr-only md:hidden">Menu</span>
          </button>
        </nav>
      </header>

      {/* Native popover: opens/closes without client JS, Esc and backdrop click close it. */}
      <div id={MENU_ID} popover="auto" className="drawer">
        <div className="flex h-header items-center justify-between px-gutter">
          <span className="label">Menu</span>
          <button
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            className="btn-icon -mr-3"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Main" className="px-gutter pb-10">
          <ul className="stack gap-5 py-6">
            {menuLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-quiet text-title font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <hr className="divider my-6" />
          <ul className="stack gap-4">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link text-small">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
