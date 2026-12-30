"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav, site } from "@/content/site";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu whenever navigation changes the route, including
  // browser back and forward. Derived during render instead of in an
  // effect so state resets before the new route paints.
  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleLabel = menuOpen ? "Close menu" : "Open menu";

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-page/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold text-ink md:text-xl"
          aria-label="Imiwak Jumbo, home"
        >
          Imiwak Jumbo<span aria-hidden="true" className="text-rose">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-[0.9375rem] transition-colors duration-150 ${
                      active
                        ? "text-rose-heading"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.9375rem] text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={`mailto:${site.email}`}
            className="rounded-md bg-rose-action px-4 py-2 text-[0.9375rem] font-semibold text-white transition-colors duration-150 hover:bg-rose"
          >
            Email me
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-md border border-line text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={toggleLabel}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{toggleLabel}</span>
          <span
            aria-hidden="true"
            className={`block h-[2px] w-5 bg-ink transition-transform duration-150 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`block h-[2px] w-5 bg-ink transition-opacity duration-150 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`block h-[2px] w-5 bg-ink transition-transform duration-150 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`border-t border-line/70 bg-section lg:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <nav aria-label="Mobile">
          <ul className="mx-auto max-w-[1200px] px-5 py-4 md:px-8">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-11 items-center rounded-md px-3 py-2 text-base text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 flex flex-wrap gap-3 border-t border-line/70 pt-4">
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-11 items-center rounded-md bg-rose-action px-4 py-2 text-base font-semibold text-white"
              >
                Email me
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center rounded-md border border-line px-4 py-2 text-base text-ink"
              >
                GitHub
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center rounded-md border border-line px-4 py-2 text-base text-ink"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
