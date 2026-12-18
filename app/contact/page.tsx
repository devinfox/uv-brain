import type { Metadata } from "next";
import { Icon, PageHero } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact UVBrain about early access for your family, partnerships, press or events.",
};

const email = "info@uvbrain.com";

const reasons = [
  {
    icon: "family",
    title: "Families",
    body: "Ask about early access for your children. Let us know their grades and what you’d like help with.",
    subject: "Early access for my family",
    cta: "Request early access",
  },
  {
    icon: "path",
    title: "Partners",
    body: "Tutors, learning centers and companies interested in working with UVBrain.",
    subject: "Partnership inquiry",
    cta: "Talk partnerships",
  },
  {
    icon: "chat",
    title: "Press & events",
    body: "Media requests, interviews, demos and event invitations.",
    subject: "Press or event inquiry",
    cta: "Get in touch",
  },
] as const;

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>We’d love to <span className="text-brand">hear from you.</span></>}>
        <p>
          Whether you’re a parent, a partner or planning an event, the UVBrain
          team reads every message. Pick the option that fits and your email app
          will open with a message ready to go.
        </p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell contact-grid">
          {reasons.map((r) => (
            <article key={r.title} className="contact-card">
              <span className="feature-icon"><Icon name={r.icon} /></span>
              <h2>{r.title}</h2>
              <p>{r.body}</p>
              <a className="btn btn-primary" href={`mailto:${email}?subject=${encodeURIComponent(r.subject)}`}>
                {r.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell narrow center-text">
          <p className="eyebrow">Email us directly</p>
          <a className="big-email" href={`mailto:${email}`}>{email}</a>
        </div>
      </section>
    </>
  );
}
