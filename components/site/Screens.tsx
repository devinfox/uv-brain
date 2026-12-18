/*
 * Product view recreations drawn in HTML/CSS, modeled on the UVBrain app's
 * screen designs. All names, classes and numbers are fictional illustrations.
 * They show the shape of the experience without exposing internal features.
 */

import type { ReactNode } from "react";

function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const icons = {
  home: "M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  book: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  users: "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM22 20v-1.5a4 4 0 0 0-3-3.9",
  layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4",
  check: "M4 12.5 9 17.5 20 6.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01",
};

export function Phone({ children, label, tilt }: { children: ReactNode; label: string; tilt?: "left" | "right" }) {
  return (
    <figure className="phone" data-tilt={tilt} role="img" aria-label={label}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone-notch" />
          <span>5G ▮</span>
        </div>
        {children}
      </div>
    </figure>
  );
}

function TabBar({ active }: { active: "home" | "subjects" | "progress" }) {
  const tabs = [
    { id: "home", label: "Home", d: icons.home },
    { id: "subjects", label: "Subjects", d: icons.book },
    { id: "progress", label: "Progress", d: icons.chart },
    { id: "profile", label: "Profile", d: icons.user },
  ];
  return (
    <div className="phone-tabs" aria-hidden="true">
      {tabs.map((t) => (
        <span key={t.id} data-active={t.id === active || undefined}>
          <Ico d={t.d} />
          {t.label}
        </span>
      ))}
    </div>
  );
}

/* Student home: today's personalized plan */
export function StudentHomeScreen() {
  return (
    <Phone label="Recreation of the UVBrain student home screen with today's personalized lesson">
      <div className="ps-body" aria-hidden="true">
        <div className="ps-greet">
          <div>
            <p>Good morning, Jordan</p>
            <small>Thursday, 14 May</small>
          </div>
          <span className="ps-avatar"><Ico d={icons.user} /></span>
        </div>
        <p className="ps-title">What do you want to learn today?</p>
        <div className="ps-chips">
          <span data-on>Biology</span>
          <span>Algebra I</span>
          <span>English</span>
        </div>
        <div className="ps-card">
          <small className="ps-kicker">Subject</small>
          <p className="ps-card-title">Biology</p>
          <p className="ps-line"><b>Today:</b> Cell structure and function</p>
          <small className="ps-muted">Chapter 4 of 22 · about 12 minutes</small>
          <div className="ps-meter"><span style={{ width: "38%" }} /></div>
          <span className="ps-btn">Start today’s lesson</span>
          <span className="ps-btn ghost"><Ico d={icons.spark} /> Learn with your AI guide</span>
        </div>
        <div className="ps-card row">
          <span className="ps-ring" style={{ ["--p" as string]: "72" }} />
          <div>
            <p className="ps-line"><b>Today’s progress</b></p>
            <small className="ps-muted">One more lesson to reach today’s goal</small>
          </div>
        </div>
      </div>
      <TabBar active="home" />
    </Phone>
  );
}

/* Placement intro */
export function PlacementScreen() {
  const rows = [
    { d: icons.help, t: "8 questions", s: "Adapts to every answer" },
    { d: icons.clock, t: "About 6 minutes", s: "No timer, no pressure" },
    { d: icons.layers, t: "Builds your path", s: "Skips what you already know" },
  ];
  return (
    <Phone label="Recreation of the UVBrain starting check screen" tilt="left">
      <div className="ps-body" aria-hidden="true">
        <div className="ps-progress"><span style={{ width: "34%" }} /></div>
        <p className="ps-title">Let’s find your starting point.</p>
        <p className="ps-sub">A few questions in Algebra I. There’s no pass mark. It just tells us where to begin.</p>
        {rows.map((r) => (
          <div key={r.t} className="ps-row">
            <span className="ps-row-ico"><Ico d={r.d} /></span>
            <span>
              <b>{r.t}</b>
              <small>{r.s}</small>
            </span>
          </div>
        ))}
        <p className="ps-note">This doesn’t affect any grade. A wrong answer just shows where to start teaching.</p>
        <span className="ps-btn">Start the check</span>
        <span className="ps-btn outline">Skip for now</span>
      </div>
    </Phone>
  );
}

/* Quiz with personalized feedback */
export function FeedbackScreen() {
  const opts = [
    { t: "Mitochondria", s: "" },
    { t: "Chloroplast", s: "right" },
    { t: "Nucleus", s: "" },
    { t: "Ribosome", s: "" },
  ];
  return (
    <Phone label="Recreation of a UVBrain practice question with a personalized explanation" tilt="right">
      <div className="ps-body" aria-hidden="true">
        <div className="ps-qhead">
          <small>Biology · Question 3 of 6</small>
          <div className="ps-dots"><i data-on /><i data-on /><i data-on /><i /><i /><i /></div>
        </div>
        <p className="ps-q">Which part of a plant cell captures energy from sunlight?</p>
        {opts.map((o) => (
          <div key={o.t} className="ps-opt" data-state={o.s || undefined}>
            {o.t}
            {o.s === "right" && <Ico d={icons.check} />}
          </div>
        ))}
        <div className="ps-explain">
          <p><Ico d={icons.spark} /> <b>Nice. Here’s why.</b></p>
          <p>Chloroplasts hold chlorophyll, which absorbs light for photosynthesis. Since you mixed these up last week, we’ll add one quick review tomorrow.</p>
        </div>
        <span className="ps-btn">Next question</span>
      </div>
    </Phone>
  );
}

/* Progress */
export function ProgressScreen() {
  const subjects = [
    { n: "Biology", p: 64, c: "var(--color-brand)" },
    { n: "Algebra I", p: 81, c: "var(--color-ray-2)" },
    { n: "English", p: 47, c: "var(--color-ray-3)" },
    { n: "World history", p: 22, c: "var(--color-lumen-deep)" },
  ];
  return (
    <Phone label="Recreation of the UVBrain student progress screen">
      <div className="ps-body" aria-hidden="true">
        <p className="ps-title">Your progress</p>
        <div className="ps-stat-row">
          <span><b>42</b><small>skills mastered</small></span>
          <span><b>9</b><small>day streak</small></span>
        </div>
        {subjects.map((s) => (
          <div key={s.n} className="ps-card slim">
            <div className="ps-split"><b>{s.n}</b><small>{s.p}%</small></div>
            <div className="ps-meter"><span style={{ width: `${s.p}%`, background: s.c }} /></div>
          </div>
        ))}
        <div className="ps-card slim tint">
          <small className="ps-kicker">Up next</small>
          <p className="ps-line">Review: Photosynthesis</p>
        </div>
      </div>
      <TabBar active="progress" />
    </Phone>
  );
}

/* Desktop instructor view: class mastery heatmap */
const students = ["Amara O.", "Ben K.", "Chloe R.", "Diego M.", "Ella S.", "Finn T.", "Grace L.", "Hiro N."];
const skills = ["Cell parts", "Membranes", "Transport", "Photosyn.", "Respiration", "Division"];
const grid = [
  [4, 4, 3, 3, 2, 1],
  [4, 3, 3, 2, 2, 1],
  [4, 4, 4, 4, 3, 2],
  [3, 2, 2, 1, 1, 0],
  [4, 4, 3, 3, 3, 2],
  [3, 3, 2, 2, 1, 1],
  [4, 4, 4, 3, 3, 3],
  [2, 2, 1, 1, 0, 0],
];

export function Browser({ children, url, label }: { children: ReactNode; url: string; label: string }) {
  return (
    <figure className="browser" role="img" aria-label={label}>
      <div className="browser-bar" aria-hidden="true">
        <span className="preview-dots"><i /> <i /> <i /></span>
        <span className="browser-url">{url}</span>
      </div>
      {children}
    </figure>
  );
}

export function InstructorDashboard() {
  const nav = [
    { d: icons.home, t: "Overview" },
    { d: icons.layers, t: "Courses", on: true },
    { d: icons.users, t: "Students" },
    { d: icons.chart, t: "Insights" },
  ];
  return (
    <Browser url="UVBrain · Instructor view" label="Recreation of the UVBrain instructor view with a class mastery heatmap">
      <div className="dash" aria-hidden="true">
        <aside className="dash-nav">
          <span className="dash-logo">UV<b>Brain</b></span>
          {nav.map((n) => (
            <span key={n.t} className="dash-link" data-on={n.on || undefined}><Ico d={n.d} />{n.t}</span>
          ))}
        </aside>
        <div className="dash-main">
          <div className="dash-head">
            <div>
              <small>Intro to Biology · Section 2</small>
              <p>Unit 2: The cell</p>
            </div>
            <span className="dash-pill"><Ico d={icons.bell} /> 3 students need support</span>
          </div>
          <div className="dash-kpis">
            <div><small>Average mastery</small><b>78%</b><em>+6 this week</em></div>
            <div><small>On track</small><b>24 / 28</b><em>students</em></div>
            <div><small>Practice completed</small><b>1,240</b><em>questions</em></div>
            <div><small>Next to reteach</small><b>Division</b><em>52% mastery</em></div>
          </div>
          <div className="dash-panels">
            <div className="dash-card">
              <p className="dash-card-title">Mastery by student and skill</p>
              <div className="heat" style={{ ["--cols" as string]: skills.length }}>
                <span />
                {skills.map((s) => <span key={s} className="heat-h">{s}</span>)}
                {students.map((st, r) => (
                  <Row key={st} name={st} values={grid[r]} />
                ))}
              </div>
              <div className="heat-legend">
                <span><i data-l="0" />Not started</span>
                <span><i data-l="1" />Needs support</span>
                <span><i data-l="2" />Developing</span>
                <span><i data-l="3" />Proficient</span>
                <span><i data-l="4" />Mastered</span>
              </div>
            </div>
            <div className="dash-card">
              <p className="dash-card-title">Suggested next steps</p>
              <ul className="dash-list">
                <li><b>Reteach cell division</b><small>11 students below proficient</small></li>
                <li><b>Check in with Diego and Hiro</b><small>Stuck on transport for 3 sessions</small></li>
                <li><b>Ready to move on</b><small>Chloe and Grace mastered Unit 2</small></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function Row({ name, values }: { name: string; values: number[] }) {
  return (
    <>
      <span className="heat-name">{name}</span>
      {values.map((v, i) => <span key={i} className="heat-cell" data-l={v} />)}
    </>
  );
}

/* Desktop course builder view */
export function CourseScreen() {
  const units = [
    { t: "Unit 1: What is life?", s: "6 skills · 18 lessons", p: 100 },
    { t: "Unit 2: The cell", s: "6 skills · 22 lessons", p: 64 },
    { t: "Unit 3: Genetics", s: "8 skills · 26 lessons", p: 0 },
    { t: "Unit 4: Evolution", s: "5 skills · 15 lessons", p: 0 },
  ];
  return (
    <Browser url="UVBrain · Course view" label="Recreation of a UVBrain course view organized by units and skills">
      <div className="dash" aria-hidden="true">
        <aside className="dash-nav">
          <span className="dash-logo">UV<b>Brain</b></span>
          <span className="dash-link"><Ico d={icons.home} />Overview</span>
          <span className="dash-link" data-on><Ico d={icons.layers} />Courses</span>
          <span className="dash-link"><Ico d={icons.users} />Students</span>
          <span className="dash-link"><Ico d={icons.chart} />Insights</span>
        </aside>
        <div className="dash-main">
          <div className="dash-head">
            <div>
              <small>Courses</small>
              <p>Intro to Biology</p>
            </div>
            <span className="dash-pill alt">4 sections · 112 students</span>
          </div>
          <div className="units">
            {units.map((u) => (
              <div key={u.t} className="unit">
                <div>
                  <b>{u.t}</b>
                  <small>{u.s}</small>
                </div>
                <div className="unit-meter"><span style={{ width: `${u.p}%` }} /></div>
                <small className="unit-p">{u.p ? `${u.p}% class mastery` : "Not started"}</small>
              </div>
            ))}
          </div>
          <div className="dash-card mini">
            <p className="dash-card-title">Personalization</p>
            <p className="dash-copy">Each student gets their own path through these units, based on their starting check and every answer since.</p>
          </div>
        </div>
      </div>
    </Browser>
  );
}
