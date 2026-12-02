"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ART } from "@/lib/site-art";
import { StartLearning } from "./Buttons";

export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/download", label: "Download" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

/** Everything behind the open phone menu: made inert so Tab cannot reach it and screen readers skip it. */
const BEHIND_MENU = ["#main-content", ".foot"];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const behind = BEHIND_MENU.flatMap((s) =>
      Array.from(document.querySelectorAll<HTMLElement>(s)),
    );
    if (open) {
      wasOpen.current = true;
      behind.forEach((el) => el.setAttribute("inert", ""));
      document.body.style.overflow = "hidden";
      menu.current?.querySelector<HTMLElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        behind.forEach((el) => el.removeAttribute("inert"));
        document.body.style.overflow = "";
      };
    }
    // Closed after being open (Escape, the burger, or a link to the same page): focus goes back to the burger,
    // unless a navigation already moved it.
    if (wasOpen.current) {
      wasOpen.current = false;
      if (!document.activeElement || document.activeElement === document.body)
        burger.current?.focus();
    }
  }, [open]);

  return (
    <>
      <div className="nav-shell">
        <header className="nav">
          <Link className="brand" href="/" aria-label="Learn With Alphonso, home">
            <Image src={ART.pose.happy} alt="" width={44} height={44} priority />
            Alphonso
          </Link>
          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname.startsWith(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <StartLearning slot="nav" />
          <button
            ref={burger}
            className="burger"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </header>
      </div>
      {open && (
        <nav className="menu" id="site-menu" aria-label="Menu" ref={menu}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              className="big"
              href={l.href}
              aria-current={pathname.startsWith(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <StartLearning slot="menu" />
        </nav>
      )}
    </>
  );
}
