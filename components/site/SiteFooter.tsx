import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/families", label: "For families" },
      { href: "/subjects", label: "What kids learn" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About UVBrain" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" data-ground="cosmos">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo size={34} ground="cosmos" />
            <p>
              Personalized learning in every subject for K–12 students, with family
              accounts that keep parents in the loop.
            </p>
            <a className="footer-email" href="mailto:info@uvbrain.com">
              info@uvbrain.com
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="footer-col">
              <h2>{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} UVBrain. All rights reserved.</span>
          <span>Learning software for K–12 students and families.</span>
        </div>
      </div>
    </footer>
  );
}
