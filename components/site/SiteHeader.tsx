"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

export const navLinks = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/families", label: "For families" },
  { href: "/subjects", label: "What kids learn" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : undefined);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand-link" aria-label="UVBrain home">
          <Logo size={34} />
        </Link>

        <nav aria-label="Main" className="nav-desktop">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn-primary btn-sm header-cta">
          Get early access
        </Link>

        {/* Keyed by path so the menu closes after navigating. */}
        <details className="nav-mobile" key={path}>
          <summary aria-label="Open menu">
            <span className="burger" aria-hidden="true" />
            Menu
          </summary>
          <nav aria-label="Main" className="nav-mobile-panel">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link" aria-current={current(link.href)}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary">
              Get early access
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
