import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";
import { ProgressScreen, StudentHomeScreen } from "@/components/site/Screens";

export const metadata: Metadata = {
  title: "K–12 schools and districts",
  description: "UVBrain helps K–12 schools and districts personalize learning in every subject, give teachers real-time insight and keep families informed.",
};

const roles = [
  {
    icon: "school",
    who: "District and school leaders",
    title: "See progress across every classroom.",
    points: [
      "Mastery across grades, schools and subjects",
      "Early signals for students who need support",
      "One platform for personalized learning district-wide",
    ],
  },
  {
    icon: "users",
    who: "Teachers",
    title: "Meet every student where they are.",
    points: [
      "Each student starts at the right level",
      "Class insight on which skills to reteach",
      "Personalized practice without extra prep",
    ],
  },
  {
    icon: "spark",
    who: "Students",
    title: "A path that’s built for them.",
    points: [
      "Short lessons and practice at their level",
      "Kid-friendly explanations and retries",
      "Progress they can see skill by skill",
    ],
  },
  {
    icon: "family",
    who: "Families",
    title: "Stay connected to learning.",
    points: [
      "A simple view of what their child is working on",
      "Strengths and skills to practice next",
      "Support for learning at home",
    ],
  },
] as const;

const benefits = [
  { title: "Every subject, every grade", body: "Math, English, science, history and more, from kindergarten through 12th grade." },
  { title: "Built around skills", body: "Learning is organized skill by skill, following the grade-level topics students meet in class." },
  { title: "Ready for test season", body: "Skill-based quizzes show what students have mastered and what to review before assessments." },
  { title: "Age-appropriate by design", body: "Experiences sized for each age, with accounts managed by the school, not the student." },
];

export default function K12() {
  return (
    <>
      <PageHero eyebrow="K–12 schools and districts" title={<>Help every student grow, <span className="text-brand">in every classroom.</span></>}>
        <p>
          UVBrain gives districts and schools an AI learning platform that
          personalizes practice for each student, gives teachers clear insight
          and keeps families in the loop.
        </p>
        <div className="actions">
          <Link href="/contact" className="btn btn-primary">Schedule a demo</Link>
          <Link href="/platform" className="btn btn-secondary">Explore the platform</Link>
        </div>
      </PageHero>

      <section className="band band-tight">
        <div className="shell role-grid">
          {roles.map((role) => (
            <article key={role.who} className="role-card">
              <span className="feature-icon"><Icon name={role.icon} /></span>
              <p className="eyebrow">{role.who}</p>
              <h2>{role.title}</h2>
              <ul className="checks">
                {role.points.map((p) => (
                  <li key={p}><Icon name="check" /> {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="Why UVBrain for K–12" title="Personalized learning that works at the scale of a district." />
            <div className="benefit-list">
              {benefits.map((b) => (
                <div key={b.title}>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="phone-pair"><StudentHomeScreen /><ProgressScreen /></div>
        </div>
      </section>

      <div className="band-spacer" />
      <CtaBand title="Bring UVBrain to your district." />
    </>
  );
}
