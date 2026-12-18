import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Icon, SectionIntro } from "@/components/site/Blocks";
import { FeedbackScreen, PlacementScreen } from "@/components/site/Screens";

export const metadata: Metadata = {
  title: "Why UVBrain",
  description: "Why schools and universities choose UVBrain: personalized learning powered by AI, guided by educators, across every level and subject.",
};

const challenges = [
  {
    icon: "target",
    title: "Every learner is different.",
    body: "One pace never fits a whole class. UVBrain gives each student a path that adjusts to them.",
  },
  {
    icon: "chart",
    title: "Insight comes too late.",
    body: "By the time an exam shows a gap, the unit has moved on. UVBrain shows mastery as it happens.",
  },
  {
    icon: "users",
    title: "Educators are stretched.",
    body: "Personalizing for every student by hand isn’t possible. UVBrain does the adapting so educators can teach.",
  },
] as const;

const promises = [
  { title: "Personal, not generic", body: "AI adapts the path, the practice and the explanations to each learner." },
  { title: "Guided by educators", body: "Courses, goals and standards come from your educators. UVBrain personalizes the route." },
  { title: "One platform, every level", body: "The same approach works from early grades to graduate programs." },
  { title: "Responsible by design", body: "Privacy, age-appropriate experiences and institutional control are built in." },
];

export default function WhyUVBrain() {
  return (
    <>
      <section className="hero-dark slim" data-ground="cosmos">
        <div className="hero-rays" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow light">Why UVBrain</p>
            <h1 className="font-display hero-title">
              More than software. <span className="text-lumen-grad">A guide for every learner.</span>
            </h1>
            <p className="lede">
              UVBrain combines personalized learning, teaching tools and live
              insight in one platform, so every student gets the support they
              need and every educator can see it working.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-lumen">Partner with us</Link>
            </div>
          </div>
          <div className="phone-pair hero-phones">
            <PlacementScreen />
            <FeedbackScreen />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell narrow center-text">
          <p className="statement font-display">
            Every student can learn anything, given the right path. Our job is
            to find it for each of them.
          </p>
        </div>
      </section>

      <section className="band band-dark" data-ground="cosmos">
        <div className="shell split">
          <h2 className="section-title">Our mission</h2>
          <div>
            <p className="section-copy">
              Make personalized learning possible for every student, at every
              level, in every subject, and give educators the insight to guide
              each one.
            </p>
            <Link href="/about" className="btn btn-ghost-light mt">About us</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro eyebrow="Your partner in learning" title="Education is changing. We’re here to help." center />
          <div className="feature-grid">
            {challenges.map((c) => (
              <article key={c.title} className="feature">
                <span className="feature-icon"><Icon name={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro title="What you can count on." center />
          <div className="feature-grid four">
            {promises.map((p) => (
              <article key={p.title} className="feature">
                <h3 className="no-icon">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="band-spacer" />
      <CtaBand title="Let’s get to know each other.">
        Want to learn more about UVBrain and see the platform for yourself?
        We’ll walk you through it.
      </CtaBand>
    </>
  );
}
