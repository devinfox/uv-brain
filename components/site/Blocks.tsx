import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display page-title">{title}</h1>
        {children && <div className="lede">{children}</div>}
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  children,
  center,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "section-intro center" : "section-intro"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-copy">{children}</p>}
    </div>
  );
}

export function CtaBand({
  title = "See UVBrain in action.",
  children = "Schedule a personalized walkthrough for your school, district or campus, and see how UVBrain fits the way you teach.",
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <section className="cta-band-wrap">
      <div className="shell">
        <div className="cta-band" data-ground="cosmos">
          <div className="cta-glow" aria-hidden="true" />
          <div className="cta-copy">
            <h2 className="font-display">{title}</h2>
            <p>{children}</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-lumen">
              Schedule a demo
            </Link>
            <Link href="/platform" className="btn btn-ghost-light">
              Explore the platform
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Icon({ name }: { name: "spark" | "book" | "path" | "chat" | "family" | "shield" | "check" | "chart" | "clock" | "target" | "school" | "campus" | "layers" | "users" }) {
  const paths: Record<string, ReactNode> = {
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
    book: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />,
    path: <path d="M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6" />,
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8.5 12h.01M12 12h.01M15.5 12h.01" />,
    family: <path d="M9 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM1.5 21v-1.5A4.5 4.5 0 0 1 6 15a4.5 4.5 0 0 1 4.5 4.5V21M14 21v-1a4.5 4.5 0 0 1 8.5-2" />,
    shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5" />,
    check: <path d="M4 12.5 9 17.5 20 6.5" />,
    chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
    clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />,
    target: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01" />,
    school: <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-5h6v5M12 9.5h.01" />,
    campus: <path d="M2 9 12 4l10 5-10 5zM6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6" />,
    layers: <path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
    users: <path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM22 20v-1.5a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
