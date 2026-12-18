import Link from "next/link";
import { SampleQuestions } from "@/components/SampleQuestions";
import { CtaBand, Icon, SectionIntro } from "@/components/site/Blocks";
import { FeedbackScreen, InstructorDashboard, ProgressScreen, StudentHomeScreen } from "@/components/site/Screens";
import { Showcase } from "@/components/site/Showcase";

const featured = [
  { tag: "Platform", title: "How UVBrain personalizes learning for every student", href: "/platform" },
  { tag: "K–12", title: "Personalized learning at the scale of a district", href: "/k-12" },
  { tag: "Higher education", title: "Support for every course on campus", href: "/higher-education" },
  { tag: "Why UVBrain", title: "Technology that meets every learner where they are", href: "/why-uvbrain" },
];

const facts = [
  { big: "K → Grad", label: "Every level", body: "One platform from the first years of school through graduate programs." },
  { big: "Every", label: "Subject", body: "Math, science, writing, history, the arts and college disciplines." },
  { big: "1 : 1", label: "Personal paths", body: "Each learner follows a path built around how they learn." },
  { big: "Live", label: "Mastery insight", body: "Educators see progress as it happens, not after the exam." },
];

const solutions = [
  {
    icon: "school",
    title: "K–12",
    body: "Personalized practice in every subject, insight for every teacher and a clear view of progress across the district.",
    href: "/k-12",
    tone: "uv",
  },
  {
    icon: "campus",
    title: "Higher education",
    body: "Adaptive support from gateway courses to graduate programs, so faculty can reach every student in every section.",
    href: "/higher-education",
    tone: "sky",
  },
] as const;

const ecosystem = [
  { name: "Paths", tag: "Personalized learning", color: "var(--color-ray-1)", body: "Adaptive starting checks and a personal path for every learner." },
  { name: "Classroom", tag: "Teaching and courses", color: "var(--color-ray-2)", body: "Skill-based courses with lessons, practice and assessment built in." },
  { name: "Insights", tag: "Assessment and growth", color: "var(--color-ray-3)", body: "Live mastery data from a single student to an entire institution." },
];

const trust = [
  { icon: "shield", title: "Privacy by design", body: "Learner data is handled with care, and institutions stay in control of their accounts." },
  { icon: "users", title: "Educators in charge", body: "Teachers and faculty decide what is taught. AI personalizes the route, not the goals." },
  { icon: "target", title: "Age-appropriate", body: "Experiences and explanations sized for each learner, from early readers to graduate students." },
] as const;

export default function Home() {
  return (
    <>
      <section className="hero-dark" data-ground="cosmos">
        <div className="hero-rays" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow light">The AI learning platform for schools and universities</p>
            <h1 className="font-display hero-title">
              The learning platform that <span className="text-lumen-grad">learns every student.</span>
            </h1>
            <p className="lede">
              UVBrain gives every learner a personal path, powered by AI and
              guided by educators. Students get lessons and practice built around
              how they learn. Educators see where everyone stands, in real time.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-lumen">Schedule a demo</Link>
              <Link href="/platform" className="btn btn-ghost-light">Explore the platform</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-browser"><InstructorDashboard /></div>
            <div className="hero-phone"><StudentHomeScreen /></div>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="shell featured-row">
          {featured.map((f) => (
            <Link key={f.href} href={f.href} className="featured-item">
              <small>{f.tag}</small>
              <span>{f.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro title="One platform for every stage of learning." center>
            A few things that make UVBrain different.
          </SectionIntro>
          <div className="fact-grid">
            {facts.map((f) => (
              <div key={f.label} className="fact-tile" data-ground="cosmos">
                <b>{f.big}</b>
                <small>{f.label}</small>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell">
          <SectionIntro title="Solutions for every stage of education." center />
          <div className="solution-grid">
            {solutions.map((s) => (
              <Link key={s.href} href={s.href} className="solution-card" data-tone={s.tone}>
                <div className="solution-art" aria-hidden="true">
                  {s.tone === "uv" ? <ProgressScreen /> : <FeedbackScreen />}
                </div>
                <div className="solution-copy">
                  <span className="feature-icon"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="audience-cta">See how →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-dark eco" data-ground="cosmos">
        <div className="shell">
          <SectionIntro title="Explore the UVBrain platform." center>
            Three connected parts that work together to personalize learning,
            support teaching and measure growth.
          </SectionIntro>
          <div className="eco-grid">
            {ecosystem.map((e) => (
              <div key={e.name} className="eco-item" style={{ ["--arc" as string]: e.color }}>
                <span className="eco-arc" aria-hidden="true" />
                <p className="eco-name">UVBrain <b>{e.name}</b></p>
                <p className="eco-tag">{e.tag}</p>
                <p className="eco-body">{e.body}</p>
              </div>
            ))}
          </div>
          <div className="center-text">
            <Link href="/platform" className="btn btn-ghost-light">Take a look</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro eyebrow="See it in action" title="Built for the way people actually teach and learn." center />
          <Showcase />
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="Personal AI for every learner" title="Like a personal guide for every student.">
              UVBrain’s AI pays attention to how each learner is doing and
              adjusts as they go. It explains mistakes in words that make sense
              to them, remembers what they’ve struggled with, and brings it back
              at the right moment, all within the course their educator designed.
            </SectionIntro>
            <ul className="checks">
              <li><Icon name="check" /> Explanations tuned to each learner’s level</li>
              <li><Icon name="check" /> Review timed to what each student needs</li>
              <li><Icon name="check" /> Always within the educator’s course and goals</li>
            </ul>
          </div>
          <div className="phone-solo"><FeedbackScreen /></div>
        </div>
      </section>

      <section className="band band-try">
        <div className="shell split">
          <div>
            <SectionIntro eyebrow="Try it yourself" title="Feedback that teaches.">
              Every UVBrain question is a chance to learn. Choose an answer to
              see how learners get an explanation and another try.
            </SectionIntro>
          </div>
          <SampleQuestions />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionIntro title="Built responsibly, from day one." center />
          <div className="feature-grid">
            {trust.map((t) => (
              <article key={t.title} className="feature">
                <span className="feature-icon"><Icon name={t.icon} /></span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready for the next step?">
        Whether you’re exploring personalized learning for the first time or
        rethinking your current tools, we’d love to show you UVBrain. No
        pressure, just a conversation.
      </CtaBand>
    </>
  );
}
