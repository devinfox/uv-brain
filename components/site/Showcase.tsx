"use client";

import { useState } from "react";
import { CourseScreen, FeedbackScreen, InstructorDashboard, PlacementScreen, StudentHomeScreen } from "@/components/site/Screens";

const tabs = [
  {
    id: "paths",
    label: "Personalized paths",
    title: "A path for every learner, built by AI and guided by educators.",
    points: [
      "An adaptive starting check finds each learner’s level",
      "Paths adjust after every lesson, practice set and quiz",
      "Skills return for review right when they’re needed",
    ],
  },
  {
    id: "teaching",
    label: "Teaching and courses",
    title: "Courses organized around the skills that matter.",
    points: [
      "Units, skills and lessons in one clear structure",
      "Practice and assessment built into every skill",
      "One course, a personal route through it for each student",
    ],
  },
  {
    id: "insights",
    label: "Insights and growth",
    title: "See mastery as it happens, not after the exam.",
    points: [
      "Mastery by student, skill and section",
      "Early signals for learners who need support",
      "Clear suggestions for what to reteach next",
    ],
  },
] as const;

export function Showcase() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("paths");
  const active = tabs.find((t) => t.id === tab)!;

  return (
    <div className="showcase">
      <div className="showcase-tabs" role="group" aria-label="Platform areas">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="showcase-body">
        <div className="showcase-copy" aria-live="polite">
          <h3>{active.title}</h3>
          <ul className="checks">
            {active.points.map((p) => (
              <li key={p}>
                <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9 17.5 20 6.5" /></svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="showcase-visual">
          {tab === "paths" && (
            <div className="phone-pair">
              <PlacementScreen />
              <StudentHomeScreen />
            </div>
          )}
          {tab === "teaching" && <CourseScreen />}
          {tab === "insights" && <InstructorDashboard />}
        </div>
      </div>
    </div>
  );
}

export { FeedbackScreen };
