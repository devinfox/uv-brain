/*
 * Illustrative product previews drawn in HTML. They show the shape of the
 * experience with fictional students and classes, and contain no real data,
 * screenshots or internal product details.
 */

export function StudentPreview() {
  const plan = [
    { skill: "Solving linear equations", subject: "Algebra I", state: "done" },
    { skill: "Cell structure and function", subject: "Biology", state: "now" },
    { skill: "Writing a thesis statement", subject: "English", state: "next" },
  ] as const;

  return (
    <figure className="preview" aria-label="Illustration of a student's personalized learning plan in UVBrain">
      <div className="preview-device">
        <div className="preview-top">
          <span className="preview-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span>Jordan · Grade 9</span>
        </div>
        <div className="preview-body">
          <p className="preview-kicker">Today’s plan</p>
          <p className="preview-title">Three steps, picked for you.</p>
          <ol className="preview-plan">
            {plan.map((item) => (
              <li key={item.skill} data-state={item.state}>
                <span className="plan-dot" aria-hidden="true" />
                <span className="plan-text">
                  <strong>{item.skill}</strong>
                  <small>{item.subject}</small>
                </span>
                <span className="plan-tag">
                  {item.state === "done" ? "Done" : item.state === "now" ? "Up now" : "Next"}
                </span>
              </li>
            ))}
          </ol>
          <div className="preview-meter">
            <div>
              <span>Biology · Unit 2</span>
              <span>3 of 5 skills</span>
            </div>
            <div className="meter" aria-hidden="true">
              <span style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="preview-float" aria-hidden="true">
        <span className="float-icon">✓</span>
        <span>
          <strong>Mastered!</strong>
          <small>Linear equations moved to review.</small>
        </span>
      </div>
      <figcaption className="sr-only">Illustration with a fictional student.</figcaption>
    </figure>
  );
}

export function InstructorPreview() {
  const stats = [
    { label: "Students on track", value: "24 / 28" },
    { label: "Average mastery", value: "78%" },
    { label: "Need support", value: "4" },
  ];
  const skills = [
    { name: "Cell structure", value: 86, note: "Strong" },
    { name: "Photosynthesis", value: 71, note: "On track" },
    { name: "Cell division", value: 52, note: "Reteach suggested" },
  ];

  return (
    <figure className="preview preview-parent" aria-label="Illustration of an instructor's class insights in UVBrain">
      <div className="preview-device">
        <div className="preview-top">
          <span className="preview-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span>Intro to Biology · Section 2</span>
        </div>
        <div className="preview-body">
          <p className="preview-kicker">Class insights</p>
          <p className="preview-title">Unit 2: The cell</p>
          <dl className="preview-stats">
            {stats.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="skill-bars">
            {skills.map((s) => (
              <div key={s.name} className="skill-bar" data-low={s.value < 60 ? "true" : undefined}>
                <div>
                  <span>{s.name}</span>
                  <span>{s.note}</span>
                </div>
                <div className="meter" aria-hidden="true">
                  <span style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Illustration with a fictional class.</figcaption>
    </figure>
  );
}
