import Link from "next/link";
import { SampleQuestions } from "@/components/SampleQuestions";
import { CtaBand, Icon, SectionIntro } from "@/components/site/Blocks";
import { InstructorPreview, StudentPreview } from "@/components/site/ProductPreview";

const audiences = [
  {
    icon: "school",
    href: "/k-12",
    eyebrow: "K–12",
    title: "Schools and districts",
    body: "Personalized practice in every subject, insight for every teacher, and a clear view of progress across classrooms, schools and the district.",
    cta: "UVBrain for K–12",
  },
  {
    icon: "campus",
    href: "/higher-education",
    eyebrow: "Higher education",
    title: "Colleges and universities",
    body: "Adaptive support for introductory courses through graduate programs, so instructors can reach every student in large and small sections alike.",
    cta: "UVBrain for higher education",
  },
] as const;

const pillars = [
  {
    icon: "path",
    title: "Adaptive learning paths",
    body: "Every learner starts at the right level and follows a path that adjusts as they master each skill.",
  },
  {
    icon: "layers",
    title: "Courses in one place",
    body: "Lessons, practice and assessments live together in courses organized around the skills that matter.",
  },
  {
    icon: "chart",
    title: "Mastery insights",
    body: "See where each student, section and course stands, and who needs support, before the next exam.",
  },
  {
    icon: "spark",
    title: "AI that explains",
    body: "When an answer goes wrong, students get a clear explanation at their level and another chance to try.",
  },
  {
    icon: "users",
    title: "A role for everyone",
    body: "Purpose-built views for administrators, instructors, students and, in K–12, families.",
  },
  {
    icon: "shield",
    title: "Built responsibly",
    body: "Designed with student privacy, age-appropriate experiences and educator control from the start.",
  },
] as const;

const roles = [
  { title: "Administrators", body: "Visibility across schools, programs and courses, with the insight to support teaching at scale." },
  { title: "Instructors", body: "Class-level and student-level insight, so time goes to the students and skills that need it most." },
  { title: "Students", body: "A personal path, short focused lessons, and feedback that helps them understand, not just score." },
  { title: "Families", body: "In K–12, a simple view of what their child is learning and how they’re progressing." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">The AI learning platform for schools and universities</p>
            <h1 className="font-display hero-title">
              Personalized learning for every student, <span className="text-brand">at every level.</span>
            </h1>
            <p className="lede">
              UVBrain gives schools, districts, colleges and universities one
              platform for courses, practice and assessment, with AI that adapts
              to every learner. Students get a path built around how they learn.
              Educators see exactly where everyone stands.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-primary">
                Schedule a demo
              </Link>
              <Link href="/platform" className="btn btn-secondary">
                Explore the platform
              </Link>
            </div>
            <ul className="hero-facts" aria-label="At a glance">
              <li>Every subject</li>
              <li>Elementary through graduate</li>
              <li>Built for institutions</li>
            </ul>
          </div>
          <StudentPreview />
        </div>
      </section>

      <section className="band band-tight">
        <div className="shell">
          <SectionIntro eyebrow="Who we serve" title="Built for every stage of learning." center>
            From a first-grade classroom to a graduate seminar, UVBrain meets
            learners where they are and grows with them.
          </SectionIntro>
          <div className="audience-grid">
            {audiences.map((a) => (
              <Link key={a.href} href={a.href} className="audience-card">
                <span className="feature-icon"><Icon name={a.icon} /></span>
                <p className="eyebrow">{a.eyebrow}</p>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                <span className="audience-cta">{a.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro eyebrow="The platform" title="Everything teaching and learning needs, in one place." center>
            UVBrain brings personalized learning, course content and
            assessment together, so institutions can support every student
            without adding to every educator’s workload.
          </SectionIntro>
          <div className="feature-grid">
            {pillars.map((f) => (
              <article key={f.title} className="feature">
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
          <Link href="/platform" className="text-link">
            Explore the platform →
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="shell split split-reverse">
          <InstructorPreview />
          <div>
            <SectionIntro eyebrow="Insight for educators" title="Know who needs help before the test does.">
              UVBrain turns everyday practice into a live picture of mastery.
              Instructors see which skills are solid, which need reteaching and
              which students to check in with, by class, section or course.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Mastery by student, skill and section</li>
              <li><Icon name="check" /> Early signals for students who need support</li>
              <li><Icon name="check" /> Suggestions for what to review next</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-try">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="See it in action" title="Feedback that teaches.">
              UVBrain doesn’t just mark answers right or wrong. Learners get a
              clear explanation written for their level and can try again right
              away. Every answer helps decide what comes next.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Explanations matched to the learner’s level</li>
              <li><Icon name="check" /> Immediate retries without starting over</li>
              <li><Icon name="check" /> Practice that adapts with every response</li>
            </ul>
          </div>
          <SampleQuestions />
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro eyebrow="Roles" title="One platform. A view for everyone." center />
          <div className="feature-grid four">
            {roles.map((r) => (
              <article key={r.title} className="feature">
                <h3 className="no-icon">{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="band-spacer" />
      <CtaBand />
    </>
  );
}
