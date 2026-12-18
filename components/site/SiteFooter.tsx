import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "Platform",
    links: [
      { href: "/why-uvbrain", label: "Why UVBrain" },
      { href: "/platform", label: "Platform overview" },
      { href: "/platform#paths", label: "UVBrain Paths" },
      { href: "/platform#classroom", label: "UVBrain Classroom" },
      { href: "/platform#insights", label: "UVBrain Insights" },
      { href: "/subjects", label: "Subjects" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/k-12", label: "K–12 schools" },
      { href: "/higher-education", label: "Higher education" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About UVBrain" },
      { href: "/contact", label: "Schedule a demo" },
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
              The AI learning platform for schools, districts, colleges and
              universities.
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
          <span>Personalized learning for every stage of education.</span>
        </div>
        <div className="footer-wordmark" aria-hidden="true">UVBrain</div>
      </div>
    </footer>
  );
}
