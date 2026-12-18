import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "About",
  description: "UVBrain is an education technology company building AI-powered learning software for K–12 students and their families.",
};

const values = [
  {
    icon: "target",
    title: "Practice should be personal",
    body: "Two kids in the same grade rarely need the same practice. Good learning software should notice and adjust.",
  },
  {
    icon: "chat",
    title: "Explanations over scores",
    body: "A score says what happened. An explanation helps a student understand why, and that’s what helps them improve.",
  },
  {
    icon: "family",
    title: "Families stay in charge",
    body: "Parents hold the account, decide who learns and see what their kids are working on. Technology supports the family, not the other way around.",
  },
  {
    icon: "shield",
    title: "Built carefully for kids",
    body: "We design for young learners from the start, with clear interfaces, age-appropriate content and accounts held by adults.",
  },
] as const;

export default function About() {
  return (
    <>
      <PageHero eyebrow="About UVBrain" title={<>We build learning software <span className="text-brand">for kids and the families behind them.</span></>}>
        <p>
          UVBrain is an education technology company. Our app uses AI to
          personalize learning in every subject for students in kindergarten
          through 12th grade, and gives parents a clear view of how their children
          are doing.
        </p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell split">
          <SectionIntro eyebrow="Our mission" title="Make the time kids spend practicing count." />
          <div className="prose">
            <p>
              Practice at home often means a worksheet that’s too easy for one
              child and too hard for another. Families are left guessing what to
              work on and whether it’s helping.
            </p>
            <p>
              UVBrain changes that. Learning adapts to each student, mistakes come
              with explanations, and parents can see what has been mastered and
              what comes next. The goal is simple: less guessing, and more
              confident learners.
            </p>
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro eyebrow="What we believe" title="The principles behind UVBrain." center />
          <div className="feature-grid four">
            {values.map((v) => (
              <article key={v.title} className="feature">
                <span className="feature-icon"><Icon name={v.icon} /></span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <dl className="facts">
            <div><dt>What we make</dt><dd>Consumer learning software</dd></div>
            <div><dt>Who it’s for</dt><dd>K–12 students and families</dd></div>
            <div><dt>Subjects</dt><dd>Math, English, science, history and the arts</dd></div>
            <div><dt>Platform</dt><dd>Web app for computers and tablets</dd></div>
          </dl>
          <p className="facts-contact">
            Partners, press and event organizers can reach us at{" "}
            <Link href="/contact" className="text-link inline">our contact page</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
