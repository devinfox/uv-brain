import Link from "next/link";
import { SampleQuestions } from "@/components/SampleQuestions";
import { CtaBand, Icon, SectionIntro } from "@/components/site/Blocks";
import { ParentPreview, StudentPreview } from "@/components/site/ProductPreview";

const features = [
  {
    icon: "spark",
    title: "Personalized with AI",
    body: "UVBrain adjusts each lesson and practice set to how your child is doing, so practice time goes to the skills that need it most.",
  },
  {
    icon: "target",
    title: "Starts at the right level",
    body: "A short, friendly starting check finds where each student is, so they don’t repeat what they know or skip what they don’t.",
  },
  {
    icon: "chat",
    title: "Explains, not just grades",
    body: "A wrong answer gets a clear, kid-friendly explanation and another try, so mistakes turn into understanding.",
  },
  {
    icon: "clock",
    title: "Short, focused sessions",
    body: "Bite-sized lessons and quizzes fit into an afternoon at home without turning into a chore.",
  },
  {
    icon: "chart",
    title: "Progress you can see",
    body: "Students see what they’ve mastered and what’s next. Parents see the same picture in their family overview.",
  },
  {
    icon: "shield",
    title: "Family accounts, built for kids",
    body: "A parent or guardian holds the account and adds each child as a student. Kids get their own space, sized for their age.",
  },
] as const;

const steps = [
  { title: "Set up your family", body: "A parent creates the account and adds each child as a student." },
  { title: "Take the starting check", body: "A short placement finds each student’s level in each subject." },
  { title: "Follow a personal path", body: "Lessons and practice adapt as your child learns, one skill at a time." },
  { title: "Review progress together", body: "See finished work, strengths and what to practice next." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Personalized learning for grades K–12</p>
            <h1 className="font-display hero-title">
              Learning that meets your child <span className="text-brand">right where they are.</span>
            </h1>
            <p className="lede">
              UVBrain is a learning app for every subject, from math and reading
              to science, history and the arts, that uses AI to personalize
              every lesson. A short starting check finds your
              child’s level. From there, practice adapts as they learn, and you
              can see exactly how they’re doing.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-primary">
                Request early access
              </Link>
              <Link href="/how-it-works" className="btn btn-secondary">
                See how it works
              </Link>
            </div>
            <ul className="hero-facts" aria-label="At a glance">
              <li>Grades K–12</li>
              <li>Every core subject</li>
              <li>Made for learning at home</li>
            </ul>
          </div>
          <StudentPreview />
        </div>
      </section>

      <section className="band band-try">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="See it in action" title="Every question is a chance to learn.">
              UVBrain doesn’t just mark answers right or wrong. Students get a
              clear explanation, written for their grade, and can try again right
              away. Try one of our sample questions.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Feedback written for kids, not adults</li>
              <li><Icon name="check" /> Retry right away, without starting over</li>
              <li><Icon name="check" /> Each answer helps decide what comes next</li>
            </ul>
          </div>
          <SampleQuestions />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro eyebrow="Why families choose UVBrain" title="Practice that adapts to your child." center>
            Every student learns differently. UVBrain keeps adjusting to how each
            one is doing, so practice stays challenging without feeling
            overwhelming.
          </SectionIntro>
          <div className="feature-grid">
            {features.map((f) => (
              <article key={f.title} className="feature">
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro eyebrow="How it works" title="Up and running in minutes." />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="text-link">
            Learn more about how UVBrain works →
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="shell split split-reverse">
          <ParentPreview />
          <div>
            <SectionIntro eyebrow="For families" title="Built for students. Clear for parents.">
              UVBrain has a place for everyone in the family. Students get a
              focused space to learn at their own pace. Parents set things up,
              add each child and see how everyone is doing.
            </SectionIntro>
            <div className="role-pair">
              <div className="role-mini">
                <h3>Students</h3>
                <p>Their own learning space, a daily plan and progress they can see.</p>
              </div>
              <div className="role-mini">
                <h3>Parents &amp; guardians</h3>
                <p>One account for the family, with a learner profile for each child.</p>
              </div>
            </div>
            <Link href="/families" className="text-link">
              Explore UVBrain for families →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
