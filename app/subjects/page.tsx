import type { Metadata } from "next";
import { CtaBand, PageHero, SectionIntro } from "@/components/site/Blocks";

export const metadata: Metadata = {
  title: "What kids learn",
  description: "UVBrain covers every K–12 subject: math, English and reading, science, history and social studies, plus art, music and more.",
};

const core = [
  {
    name: "Math",
    tone: "brand",
    bands: [
      { grades: "K–2", skills: ["Counting and number sense", "Addition and subtraction", "Place value", "Shapes and measurement", "Telling time and money"] },
      { grades: "3–5", skills: ["Multiplication and division", "Fractions and decimals", "Area and perimeter", "Multi-step word problems", "Graphs and data"] },
      { grades: "6–8", skills: ["Ratios and percents", "Negative numbers", "Expressions and equations", "Geometry and volume", "Statistics and probability"] },
      { grades: "9–12", skills: ["Algebra I and II", "Geometry and proofs", "Functions and graphs", "Trigonometry", "Pre-calculus and statistics"] },
    ],
  },
  {
    name: "English & reading",
    tone: "verdant",
    bands: [
      { grades: "K–2", skills: ["Letters and sounds", "Phonics and sight words", "Reading short stories", "Writing simple sentences", "Building vocabulary"] },
      { grades: "3–5", skills: ["Main idea and details", "Characters and plot", "Context clues", "Paragraph writing", "Grammar and punctuation"] },
      { grades: "6–8", skills: ["Theme and point of view", "Citing evidence", "Figurative language", "Essay writing", "Analyzing arguments"] },
      { grades: "9–12", skills: ["Literary analysis", "Research writing", "Rhetoric and persuasion", "American and world literature", "College-ready essays"] },
    ],
  },
  {
    name: "Science",
    tone: "sky",
    bands: [
      { grades: "K–2", skills: ["Plants and animals", "Weather and seasons", "Push and pull", "Earth materials", "Observing and asking questions"] },
      { grades: "3–5", skills: ["Life cycles", "The water cycle", "Energy and motion", "Rocks and landforms", "The solar system"] },
      { grades: "6–8", skills: ["Cells and the body", "Matter and chemical change", "Forces and energy", "Ecosystems", "Earth’s climate"] },
      { grades: "9–12", skills: ["Biology", "Chemistry", "Physics", "Earth and space science", "Designing experiments"] },
    ],
  },
  {
    name: "History & social studies",
    tone: "lumen",
    bands: [
      { grades: "K–2", skills: ["Families and communities", "Maps and places", "Holidays and traditions", "Community helpers", "Then and now"] },
      { grades: "3–5", skills: ["Native peoples of the Americas", "Explorers and early settlements", "States and regions", "How government works", "Reading primary sources"] },
      { grades: "6–8", skills: ["Ancient civilizations", "Medieval world", "The founding of the U.S.", "The Industrial Revolution", "Civics and citizenship"] },
      { grades: "9–12", skills: ["World history", "U.S. history", "Government", "Economics", "Geography and current events"] },
    ],
  },
];

const more = [
  { name: "Art", body: "Color, composition and famous works, with projects kids can make at home." },
  { name: "Music", body: "Rhythm, melody and how songs are put together." },
  { name: "Filmmaking", body: "Telling stories with shots, sound and editing." },
  { name: "How language works", body: "Sounds, words and where they come from." },
  { name: "Big questions", body: "Kid-sized thinking about fairness, knowledge and how to reason well." },
];

export default function Subjects() {
  return (
    <>
      <PageHero eyebrow="What kids learn" title={<>Every subject, <span className="text-brand">kindergarten to 12th grade.</span></>}>
        <p>
          UVBrain covers the core subjects students study in school, and more
          to explore beyond them. Learning is organized skill by skill. Each
          student starts at their own level and moves forward as they master
          each skill.
        </p>
      </PageHero>

      <nav aria-label="Subjects" className="shell subject-jump">
        {core.map((s) => (
          <a key={s.name} href={`#${s.tone}`}>{s.name}</a>
        ))}
        <a href="#more">Art, music &amp; more</a>
      </nav>

      {core.map((subject, i) => (
        <section key={subject.name} id={subject.tone} className={i % 2 ? "band band-soft subject-band" : "band band-tight subject-band"}>
          <div className="shell">
            <SectionIntro title={subject.name} />
            <div className="grade-grid">
              {subject.bands.map((band) => (
                <article key={band.grades} className="grade-card" data-tone={subject.tone}>
                  <p className="grade-label">Grades {band.grades}</p>
                  <ul>
                    {band.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="more" className="band subject-band">
        <div className="shell">
          <SectionIntro eyebrow="Beyond the core" title="Room to explore what they love.">
            Alongside the core subjects, students can follow their curiosity
            into the arts and other topics, with the same short lessons and
            hands-on practice.
          </SectionIntro>
          <div className="feature-grid more-grid">
            {more.map((m) => (
              <article key={m.name} className="feature">
                <h3>{m.name}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-soft">
        <div className="shell narrow center-text">
          <SectionIntro eyebrow="Skill by skill" title="Every skill follows the same simple pattern." center>
            A short lesson introduces the idea. Practice builds it up, with
            explanations whenever an answer goes wrong. A quick quiz shows whether
            the skill is solid or worth reviewing before moving on.
          </SectionIntro>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
