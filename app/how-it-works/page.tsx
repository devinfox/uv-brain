import type { Metadata } from "next";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "How it works",
  description: "From a short starting check to a personalized learning path: how UVBrain adapts K–12 learning in every subject to each student.",
};

const journey = [
  {
    title: "A parent sets up the family",
    body: "A parent or guardian creates the UVBrain account, then adds each child with their name and grade. The account stays in an adult’s hands.",
  },
  {
    title: "The student takes a starting check",
    body: "A short, low-pressure placement asks questions that get easier or harder based on each answer. It isn’t a test to pass. It just finds the right place to begin.",
  },
  {
    title: "UVBrain builds a personal path",
    body: "Results become a learning path organized by skill, from phonics and fractions to the water cycle, ancient civilizations and beyond.",
  },
  {
    title: "Short lessons, then practice",
    body: "Each skill starts with a short lesson, followed by practice and a quick quiz. Explanations are written at the student’s level, and every answer helps decide what comes next.",
  },
  {
    title: "Progress keeps the path current",
    body: "As students master skills, the path moves forward. When something needs more work, UVBrain brings it back for review. Parents see the same picture.",
  },
];

const ai = [
  {
    icon: "target",
    title: "Finds the right level",
    body: "Adjusts the difficulty of questions as a student answers, so they stay challenged without getting stuck.",
  },
  {
    icon: "path",
    title: "Chooses what’s next",
    body: "Uses each student’s results to decide which skill to practice next and when to come back for review.",
  },
  {
    icon: "chat",
    title: "Explains mistakes clearly",
    body: "Turns a wrong answer into a short explanation that fits the student’s grade and the mistake they made.",
  },
  {
    icon: "book",
    title: "Keeps practice fresh",
    body: "Offers new practice on the same skill, so students build understanding instead of memorizing answers.",
  },
] as const;

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title={<>A learning path that keeps up with <span className="text-brand">your child.</span></>}>
        <p>
          UVBrain combines a short starting check, focused lessons and adaptive
          practice into one simple routine. Here’s what that looks like at home.
        </p>
      </PageHero>

      <section className="band band-tight">
        <div className="shell">
          <ol className="journey">
            {journey.map((step, i) => (
              <li key={step.title}>
                <span className="step-num">{i + 1}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band-dark" data-ground="cosmos">
        <div className="shell">
          <SectionIntro eyebrow="Personalized with AI" title="Where AI helps, and where it stays out of the way.">
            UVBrain uses AI to personalize learning for each student. It’s there
            to adapt practice and explain ideas clearly, not to replace parents,
            teachers or real practice.
          </SectionIntro>
          <div className="feature-grid four">
            {ai.map((f) => (
              <article key={f.title} className="feature">
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell split">
          <SectionIntro eyebrow="Ready for test day" title="Know what to practice before test day.">
            Quizzes check skills the way classroom tests do. Students and parents
            can see which skills are solid and which need another look, so review
            time goes where it counts.
          </SectionIntro>
          <ul className="checks big">
            <li><Icon name="check" /> Grade-level skills in every subject</li>
            <li><Icon name="check" /> Quick quizzes at the end of each skill</li>
            <li><Icon name="check" /> Review that comes back when a skill needs it</li>
            <li><Icon name="check" /> A clear list of what to practice next</li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
