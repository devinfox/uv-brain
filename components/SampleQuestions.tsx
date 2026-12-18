"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";

type Choice = { text: string; label?: string; correct?: boolean; result: string; explanation: string };

const math: Choice[] = [
  {
    text: "2/6",
    label: "Two sixths",
    result: "Try again.",
    explanation: "Two parts are blank. Count the purple parts to find the top number.",
  },
  {
    text: "4/6",
    label: "Four sixths",
    correct: true,
    result: "That’s right!",
    explanation: "Four of the six equal parts are shaded, so the fraction is 4/6.",
  },
  {
    text: "4/4",
    label: "Four fourths",
    result: "Almost!",
    explanation: "Four parts are shaded. Count all the parts, including the blank ones, to find the bottom number.",
  },
];

const reading: Choice[] = [
  {
    text: "Monarchs live in Canada.",
    result: "Close!",
    explanation: "That’s one detail. The main idea covers the whole passage. Where do the butterflies go?",
  },
  {
    text: "Monarchs travel a very long way each year.",
    correct: true,
    result: "That’s right!",
    explanation: "Every sentence is about the monarchs’ long trip south and back again.",
  },
  {
    text: "Forests in Mexico are cold.",
    result: "Not quite.",
    explanation: "The passage doesn’t say that. Look at what the butterflies do across all three sentences.",
  },
];

function Choices({ id, choices, layout }: { id: string; choices: Choice[]; layout: "row" | "stack" }) {
  const [answer, setAnswer] = useState<Choice | null>(null);
  return (
    <>
      <div className={layout === "row" ? "choices" : "choices stack"} role="group" aria-labelledby={id}>
        {choices.map((choice) => (
          <button
            type="button"
            key={choice.text}
            aria-label={choice.label}
            aria-pressed={answer === choice}
            data-correct={answer === choice ? String(Boolean(choice.correct)) : undefined}
            onClick={() => setAnswer(choice)}
          >
            {choice.text}
          </button>
        ))}
      </div>
      <p className="feedback" role="status" aria-atomic="true">
        {answer ? (
          <>
            <strong className={answer.correct ? "ok" : "retry"}>{answer.result}</strong> {answer.explanation}
          </>
        ) : (
          "Choose an answer to check your thinking."
        )}
      </p>
    </>
  );
}

export function SampleQuestions() {
  const [tab, setTab] = useState<"math" | "reading">("math");

  return (
    <Card elevation="raised" className="sample">
      <div className="sample-heading">
        <span className="eyebrow">Try a question</span>
        <div className="tabs" role="group" aria-label="Choose a subject">
          <button type="button" aria-pressed={tab === "math"} onClick={() => setTab("math")}>
            Math
          </button>
          <button type="button" aria-pressed={tab === "reading"} onClick={() => setTab("reading")}>
            Reading
          </button>
        </div>
      </div>

      {tab === "math" ? (
        <div key="math">
          <p className="sample-meta">Grade 3 · Fractions</p>
          <h3 id="q-math">What fraction of the bar is shaded?</h3>
          <div className="bar" role="img" aria-label="A bar with six equal parts. The first four are shaded.">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={i < 4 ? "on" : "off"} />
            ))}
          </div>
          <Choices id="q-math" choices={math} layout="row" />
        </div>
      ) : (
        <div key="reading">
          <p className="sample-meta">Grade 3 · Main idea</p>
          <blockquote className="passage">
            Every fall, monarch butterflies leave Canada and the northern United
            States. They fly south for weeks, sometimes more than 2,000 miles,
            until they reach forests in Mexico. They rest there through the
            winter, then head north again in the spring.
          </blockquote>
          <h3 id="q-reading">What is this passage mostly about?</h3>
          <Choices id="q-reading" choices={reading} layout="stack" />
        </div>
      )}

      <p className="sample-note">This sample runs in your browser. Nothing you choose is saved or sent.</p>
    </Card>
  );
}
