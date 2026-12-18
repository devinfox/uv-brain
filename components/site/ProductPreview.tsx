/*
 * Illustrative product previews drawn in HTML. They show the shape of the
 * experience (a learning path, a parent summary) with a fictional learner and
 * contain no real data, screenshots or internal product details.
 */

export function StudentPreview() {
  const plan = [
    { skill: "Equivalent fractions", subject: "Math", state: "done" },
    { skill: "Finding the main idea", subject: "Reading", state: "now" },
    { skill: "The water cycle", subject: "Science", state: "next" },
  ] as const;

  return (
    <figure className="preview" aria-label="Illustration of a student's learning plan in UVBrain">
      <div className="preview-device">
        <div className="preview-top">
          <span className="preview-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span>Maya · Grade 3</span>
        </div>
        <div className="preview-body">
          <p className="preview-kicker">Today’s plan</p>
          <p className="preview-title">Hi Maya! Three short steps today.</p>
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
              <span>Fractions</span>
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
          <strong>Nice work!</strong>
          <small>4 of 6 parts are shaded, so it’s 4/6.</small>
        </span>
      </div>
      <figcaption className="sr-only">Illustration with a fictional learner.</figcaption>
    </figure>
  );
}

export function ParentPreview() {
  const rows = [
    { label: "Lessons finished", value: "5" },
    { label: "Practice questions", value: "62" },
    { label: "Time learning", value: "1 h 40 m" },
  ];

  return (
    <figure className="preview preview-parent" aria-label="Illustration of a parent's weekly summary in UVBrain">
      <div className="preview-device">
        <div className="preview-top">
          <span className="preview-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span>Family overview</span>
        </div>
        <div className="preview-body">
          <p className="preview-kicker">This week</p>
          <p className="preview-title">Maya’s progress</p>
          <dl className="preview-stats">
            {rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="preview-notes">
            <p>
              <span className="note-chip strong">Getting stronger</span>
              Equivalent fractions
            </p>
            <p>
              <span className="note-chip review">Practice next</span>
              Comparing fractions
            </p>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Illustration with a fictional learner.</figcaption>
    </figure>
  );
}
