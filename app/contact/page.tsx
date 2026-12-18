import type { Metadata } from "next";
import { Icon, PageHero } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "Schedule a demo",
  description: "Schedule a UVBrain demo for your school, district, college or university, or contact us about partnerships and press.",
};

const email = "info@uvbrain.com";

const reasons = [
  {
    icon: "school",
    title: "K–12 schools and districts",
    body: "See how UVBrain personalizes learning across classrooms and gives teachers and leaders real-time insight.",
    subject: "Demo request: K–12",
    cta: "Schedule a K–12 demo",
  },
  {
    icon: "campus",
    title: "Colleges and universities",
    body: "See how UVBrain supports students and faculty across courses, programs and sections.",
    subject: "Demo request: Higher education",
    cta: "Schedule a higher ed demo",
  },
  {
    icon: "chat",
    title: "Partners, press and events",
    body: "Partnership inquiries, media requests, interviews and event invitations.",
    subject: "Partnership, press or event inquiry",
    cta: "Get in touch",
  },
] as const;

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Schedule a demo" title={<>See UVBrain <span className="text-brand">in action.</span></>}>
        <p>
          Tell us about your institution and we’ll set up a personalized
          walkthrough of the platform. Choose the option that fits and your
          email app will open with a message ready to go.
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
          <p className="muted">Include your institution’s name, your role and roughly how many learners you serve.</p>
        </div>
      </section>
    </>
  );
}
