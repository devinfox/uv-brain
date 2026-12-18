import type { Metadata } from "next";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";
import { ParentPreview } from "@/components/site/ProductPreview";

export const metadata: Metadata = {
  title: "For families",
  description: "How UVBrain works for parents and students: one family account, a learner profile for each child, and progress parents can follow.",
};

const roles = [
  {
    icon: "family",
    who: "Parents & guardians",
    title: "You hold the account.",
    points: [
      "Create one family account and add each child as a student",
      "Set each child’s grade and learning preferences",
      "Hand the device over and let your child work in their own space",
      "Return to your overview with your own password",
      "Review finished work, strengths and what to practice next",
    ],
  },
  {
    icon: "spark",
    who: "Students",
    title: "A space that’s all theirs.",
    points: [
      "Their own learner profile, sized for their age and grade",
      "A daily plan of short lessons and practice",
      "Friendly explanations and a chance to try again",
      "Progress they can see as they master each skill",
      "Every subject, from kindergarten to 12th grade",
    ],
  },
] as const;

const routine = [
  { title: "Sign in", body: "A parent signs in and picks which child is learning." },
  { title: "Hand off", body: "The student works in their own space, with only their own lessons and practice." },
  { title: "Learn", body: "A short session of lessons and practice, adjusted to where they are today." },
  { title: "Check in", body: "Parents return with their password to see what was done and what’s next." },
];

const faqs = [
  {
    q: "What ages is UVBrain for?",
    a: "UVBrain covers kindergarten through 12th grade in every core subject: math, English and reading, science, history and social studies, plus the arts. Each student starts at the level the starting check finds, which may be above or below their grade.",
  },
  {
    q: "Can I add more than one child?",
    a: "Yes. One family account can hold a learner profile for each child, and each child gets their own path and progress.",
  },
  {
    q: "Who creates the account?",
    a: "A parent or guardian. Children are added as students by the adult on the account. Students don’t sign up on their own.",
  },
  {
    q: "Does UVBrain replace school?",
    a: "No. UVBrain is for practice at home. It helps students strengthen skills, catch up or work ahead, and prepare for tests alongside their schoolwork.",
  },
  {
    q: "Is UVBrain available now?",
    a: "We’re opening UVBrain to families in stages. Contact us to ask about early access.",
  },
  {
    q: "How is my child’s information handled?",
    a: "The account belongs to the parent, and student profiles sit inside it. We’ll publish the app’s full privacy policy before families sign up. Read our website privacy notice for how this site works today.",
  },
];

export default function Families() {
  return (
    <>
      <PageHero eyebrow="For families" title={<>One account for the family. <span className="text-brand">A path for every child.</span></>}>
        <p>
          UVBrain gives parents an easy way to set up learning at home and gives
          every student a focused place to practice at their own level.
        </p>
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
            <SectionIntro eyebrow="A typical afternoon" title="How a session works at home." />
            <ol className="routine">
              {routine.map((r, i) => (
                <li key={r.title}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <ParentPreview />
        </div>
      </section>

      <section className="band">
        <div className="shell narrow">
          <SectionIntro eyebrow="Questions" title="Frequently asked questions" />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
