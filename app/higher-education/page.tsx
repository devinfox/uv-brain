import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";
import { InstructorDashboard } from "@/components/site/Screens";

export const metadata: Metadata = {
  title: "Higher education",
  description: "UVBrain helps colleges and universities personalize learning across courses and programs, from introductory sections to graduate study.",
};

const roles = [
  {
    icon: "campus",
    who: "Academic leaders",
    title: "Support student success at scale.",
    points: [
      "Mastery insight across courses and programs",
      "Early signals for students at risk of falling behind",
      "Consistent support across sections and instructors",
    ],
  },
  {
    icon: "users",
    who: "Faculty and instructors",
    title: "Reach every student, in any section size.",
    points: [
      "See which concepts a section has mastered",
      "Know who to check in with before the exam",
      "Adaptive practice that extends your teaching",
    ],
  },
  {
    icon: "spark",
    who: "Students",
    title: "Support that fits how they learn.",
    points: [
      "A personal path through each course",
      "Clear explanations when they get stuck",
      "Practice and review on their own schedule",
    ],
  },
] as const;

const useCases = [
  { icon: "target", title: "Gateway and introductory courses", body: "Help large sections master foundational concepts in math, science and writing." },
  { icon: "path", title: "Readiness and bridge programs", body: "Close gaps quickly with adaptive practice that starts where each student is." },
  { icon: "layers", title: "Online and hybrid learning", body: "Keep students engaged and on track between sessions, wherever they study." },
  { icon: "book", title: "Graduate and professional programs", body: "Reinforce advanced material and prepare students for qualifying and licensing exams." },
] as const;

export default function HigherEducation() {
  return (
    <>
      <PageHero eyebrow="Higher education" title={<>Personalized learning for <span className="text-brand">every course on campus.</span></>}>
        <p>
          UVBrain gives colleges and universities an AI learning platform that
          adapts to each student, from first-year courses to graduate programs,
          and shows instructors where their students stand.
        </p>
        <div className="actions">
          <Link href="/contact" className="btn btn-primary">Schedule a demo</Link>
          <Link href="/platform" className="btn btn-secondary">Explore the platform</Link>
        </div>
      </PageHero>

      <section className="band band-tight">
        <div className="shell role-grid three">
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
        <div className="shell">
          <SectionIntro eyebrow="Where it helps" title="Built for the courses that matter most." center />
          <div className="feature-grid four">
            {useCases.map((u) => (
              <article key={u.title} className="feature">
                <span className="feature-icon"><Icon name={u.icon} /></span>
                <h3>{u.title}</h3>
                <p>{u.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro eyebrow="Insight for faculty" title="Spend class time where it counts." center>
            UVBrain shows instructors which concepts a section has mastered and
            which need another pass, so lectures, office hours and discussion
            sections go where students need them most.
          </SectionIntro>
          <div className="wide-screen"><InstructorDashboard /></div>
        </div>
      </section>

      <CtaBand title="Bring UVBrain to your campus." />
    </>
  );
}
