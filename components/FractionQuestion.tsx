"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";

const choices = [
  {
    fraction: "2/6",
    label: "Two sixths",
    result: "Try again.",
    explanation: "Two parts are blank. Count the purple parts to find the top number.",
  },
  {
    fraction: "4/6",
    label: "Four sixths",
    result: "That’s right!",
    explanation: "Four of the six equal parts are shaded, so the fraction is 4/6.",
  },
  {
    fraction: "4/4",
    label: "Four fourths",
    result: "Almost!",
    explanation: "Four parts are shaded. Count all the parts, including the blank ones, to find the bottom number.",
  },
];

export function FractionQuestion() {
  const [answer, setAnswer] = useState<(typeof choices)[number] | null>(null);

  return (
    <section aria-labelledby="question">
      <Card elevation="flat" className="sample">
        <div className="sample-heading">
          <span className="eyebrow">Try a question</span>
          <span>Grade 3 math · Fractions</span>
        </div>
        <h2 id="question">What fraction of the bar is shaded?</h2>
        <div
          className="bar"
          role="img"
          aria-label="A bar with six equal parts. The first four are shaded."
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={i < 4 ? "bg-brand" : "border border-line-strong bg-accent-soft"} />
          ))}
        </div>
        <div className="choices" role="group" aria-labelledby="question">
          {choices.map((choice) => (
            <button
              type="button"
              key={choice.fraction}
              aria-label={choice.label}
              aria-pressed={answer === choice}
              onClick={() => setAnswer(choice)}
            >
              {choice.fraction}
            </button>
          ))}
        </div>
        <p className="feedback" role="status" aria-atomic="true">
          {answer ? (
            <><strong className="text-ink">{answer.result}</strong> {answer.explanation}</>
          ) : (
            "Choose an answer to check your thinking."
          )}
        </p>
      </Card>
    </section>
  );
}
