import type { Metadata } from "next";
import { CtaBand, Icon, PageHero, SectionIntro } from "@/components/site/Blocks";
import { CourseScreen, FeedbackScreen, InstructorDashboard, PlacementScreen, StudentHomeScreen } from "@/components/site/Screens";

export const metadata: Metadata = {
  title: "Platform",
  description: "UVBrain brings adaptive learning paths, courses, assessment and mastery insights together in one AI learning platform for schools and universities.",
};

const journey = [
  {
    title: "Set up courses and classes",
    body: "Organize learning by school, program, course and section. Bring in content and arrange it around the skills students need to master.",
  },
  {
    title: "Find each learner’s starting point",
    body: "A short adaptive check adjusts with every answer to find where each student is, so no one repeats what they know or skips what they don’t.",
  },
  {
    title: "Personalize every path",
    body: "UVBrain builds a learning path for each student and keeps it current, moving forward on mastery and bringing skills back for review when needed.",
  },
  {
    title: "Teach, practice and assess",
    body: "Short lessons, adaptive practice and quick assessments work together. Explanations meet students at their level, from early readers to graduate students.",
  },
  {
    title: "Measure and improve",
    body: "Mastery insights roll up from student to section, course and institution, giving every educator and leader the picture they need to act.",
  },
];

const ai = [
  {
    icon: "target",
    title: "Right-level challenge",
    body: "Adjusts difficulty as students respond, keeping them challenged without leaving them stuck.",
  },
  {
    icon: "path",
    title: "What to learn next",
    body: "Uses each student’s results to choose the next skill and the right moment to review.",
  },
  {
    icon: "chat",
    title: "Clear explanations",
    body: "Turns a wrong answer into a short explanation that fits the learner and the mistake they made.",
  },
  {
    icon: "chart",
    title: "Signals for educators",
    body: "Surfaces patterns across a class or course, so instructors know where to step in.",
  },
] as const;

const capabilities = [
  { title: "Courses and content", points: ["Skill-based course structure", "Lessons, practice and assessments together", "Every subject and level"] },
  { title: "Assessment", points: ["Adaptive placement", "Quizzes tied to specific skills", "Review that comes back when needed"] },
  { title: "Insights", points: ["Mastery by student, skill and section", "Early signals for students who need support", "Views for instructors and leaders"] },
  { title: "Access and roles", points: ["Administrator, instructor and student roles", "Family access for K–12", "Accounts managed by the institution"] },
];

export default function Platform() {
  return (
    <>
      <PageHero eyebrow="Platform" title={<>One platform for teaching, learning <span className="text-brand">and growth.</span></>}>
        <p>
          UVBrain brings adaptive learning, courses and assessment together and
          uses AI to personalize the experience for every learner, while
          educators stay in control.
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
          <SectionIntro eyebrow="AI-powered personalization" title="AI that supports educators, not replaces them.">
            UVBrain uses AI to adapt learning for each student and to give
            instructors a clearer view of their classes. Educators decide what is
            taught. UVBrain helps every student get there.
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
        <div className="shell">
          <SectionIntro eyebrow="Capabilities" title="What’s inside UVBrain." center />
          <div className="feature-grid four">
            {capabilities.map((c) => (
              <article key={c.title} className="feature">
                <h3 className="no-icon">{c.title}</h3>
                <ul className="checks compact">
                  {c.points.map((p) => (
                    <li key={p}><Icon name="check" /> {p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft" id="paths">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="UVBrain Paths · Personalized learning" title="A personal path for every learner.">
              An adaptive starting check finds where each learner is. From there,
              UVBrain builds a path through the course and keeps adjusting it
              after every lesson, practice set and quiz.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Adaptive placement in minutes</li>
              <li><Icon name="check" /> Daily plans picked for each learner</li>
              <li><Icon name="check" /> Explanations that fit the learner and the mistake</li>
            </ul>
          </div>
          <div className="phone-pair"><PlacementScreen /><FeedbackScreen /></div>
        </div>
      </section>

      <section className="band" id="classroom">
        <div className="shell split split-reverse">
          <CourseScreen />
          <div>
            <SectionIntro eyebrow="UVBrain Classroom · Teaching and courses" title="Courses built around skills.">
              Organize any course into units and skills, with lessons, practice
              and assessment built into each one. Every student moves through the
              same course on a route that fits them.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Units, skills and lessons in one structure</li>
              <li><Icon name="check" /> Practice and quizzes tied to every skill</li>
              <li><Icon name="check" /> Works across sections and instructors</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band band-soft" id="insights">
        <div className="shell">
          <SectionIntro eyebrow="UVBrain Insights · Assessment and growth" title="A live picture of mastery, from one student to the whole institution." center>
            Every lesson, practice set and quiz feeds a clear view of what has
            been mastered and what needs attention. Instructors act on it in
            class. Leaders use it to support programs at scale.
          </SectionIntro>
          <div className="wide-screen"><InstructorDashboard /></div>
        </div>
      </section>

      <section className="band">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="For students" title="An app students want to open.">
              A calm, focused home that shows today’s plan, progress in every
              subject and a guide ready to help, on any device.
            </SectionIntro>
          </div>
          <div className="phone-solo"><StudentHomeScreen /></div>
        </div>
      </section>

      <div className="band-spacer" />
      <CtaBand />
    </>
  );
}
