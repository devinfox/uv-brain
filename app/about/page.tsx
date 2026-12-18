import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "About",
  description: "UVBrain is an education technology company building an AI learning platform for schools, districts, colleges and universities.",
};

const values = [
  {
    icon: "target",
    title: "Learning should be personal",
    body: "No two students need the same path. Good learning technology should notice and adjust, at every level.",
  },
  {
    icon: "chat",
    title: "Explanations over scores",
    body: "A score says what happened. An explanation helps a student understand why, and that’s what helps them improve.",
  },
  {
    icon: "users",
    title: "Educators stay in charge",
    body: "Teachers and faculty decide what is taught. UVBrain gives them the insight and support to reach every student.",
  },
  {
    icon: "shield",
    title: "Built responsibly",
    body: "Student privacy, age-appropriate design and institutional control are part of the product from the start.",
  },
] as const;

export default function About() {
  return (
    <>
      <PageHero eyebrow="About UVBrain" title={<>We build learning technology <span className="text-brand">for every stage of education.</span></>}>
        <p>
          UVBrain is an education technology company. Our AI learning platform
          helps schools, districts, colleges and universities personalize
          learning for every student and gives educators a clear view of
          progress.
        </p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell split">
          <SectionIntro eyebrow="Our mission" title="Make every hour of learning count." />
          <div className="prose">
            <p>
              In most classrooms and lecture halls, one pace has to fit
              everyone. Some students are ready to move on while others need
              more time, and educators rarely have a clear picture of who is
              where until the test.
            </p>
            <p>
              UVBrain changes that. Learning adapts to each student, mistakes
              come with explanations, and educators can see what has been
              mastered and what needs attention, from a single class to an
              entire institution.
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
            <div><dt>What we make</dt><dd>An AI learning platform</dd></div>
            <div><dt>Who it’s for</dt><dd>Schools, districts, colleges and universities</dd></div>
            <div><dt>Levels</dt><dd>Elementary through graduate</dd></div>
            <div><dt>Subjects</dt><dd>Every subject across the curriculum</dd></div>
          </dl>
          <p className="facts-contact">
            Institutions, partners, press and event organizers can reach us on{" "}
            <Link href="/contact" className="text-link inline">our demo and contact page</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
