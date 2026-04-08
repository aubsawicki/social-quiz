"use client";

import { useState } from "react";

type Question = {
  question: string;
  tagline: string[];
  answers: string[];
};

const questions: Question[] = [
  {
    question: "It’s 9am. You open your phone and immediately:",
    tagline: ["EARLY SIGNALS", "VERY ONLINE"],
    answers: [
      "Check your group chat",
      "Open your email like a responsible adult",
      "Clock what’s trending, screenshot three things, file them mentally",
      "Post something and see how it does before breakfast",
    ],
  },
  {
    question: "A brand you follow posts something that almost works. You:",
    tagline: ["CRITICAL EYE", "TASTE CHECK"],
    answers: [
      "Double tap and keep scrolling",
      "Send it to a friend with no context",
      "Immediately know what’s off—and how you’d fix it",
      "Leave a comment. Constructively.",
    ],
  },
  {
    question: "Someone asks you to describe your brand voice. You:",
    tagline: ["VOICE MATTERS", "SAY MORE"],
    answers: [
      "Say 'friendly but professional'",
      "Pull up a doc you’ve already written",
      "Give examples of brands that get it right",
      "Ask which platform, because it depends",
    ],
  },
  {
    question: "Your ideal Friday afternoon at work looks like:",
    tagline: ["FRIDAY ENERGY", "REAL ONES KNOW"],
    answers: [
      "Wrap up and log off early",
      "Editing a video that came out very good",
      "Watching something pop off and refreshing analytics",
      "Inbox = zero",
    ],
  },
  {
    question: "A trend is moving fast. You:",
    tagline: ["TIMING IS EVERYTHING", "MOVE OR MISS"],
    answers: [
      "Wait and see",
      "Already have a draft ready",
      "Check with your team",
      "Post first, explain later",
    ],
  },
  {
    question: "Someone DMs the brand being rude. You:",
    tagline: ["IN THE REPLIES", "COMMUNITY MODE"],
    answers: [
      "Ignore it",
      "Respond calmly and de-escalate",
      "Escalate immediately",
      "Kill them with kindness and document everything",
    ],
  },
];

const reactions = [
  "fair",
  "noted",
  "love that",
  "ok yes",
  "we see you",
  "go on",
  "exactly",
  "this tracks",
  "as you should",
  "you get it",
  "say less",
  "smart",
  "elite",
  "obsessed",
  "go off",
];

const reactionStyles = [
  "bg-gray-200",
  "bg-blue-300",
  "bg-green-300",
  "bg-pink-400",
];

const results = [
  {
    key: "maven",
    title: "Social Media Maven",
    image: "/maven.png",
  },
  {
    key: "operator",
    title: "Timeline Operator",
    image: "/operator.png",
  },
  {
    key: "translator",
    title: "Culture Translator",
    image: "/translator.png",
  },
];

export default function Quiz() {
  const [stage, setStage] = useState<"intro" | "quiz" | "result">("intro");
  const [current, setCurrent] = useState(0);
  const [reaction, setReaction] = useState<any>(null);
  const [result, setResult] = useState<any>(null);

  const handleAnswer = (index: number) => {
    const text = reactions[Math.floor(Math.random() * reactions.length)];

    setReaction({
      text,
      style: reactionStyles[index],
    });

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        const random =
          results[Math.floor(Math.random() * results.length)];
        setResult(random);
        setStage("result");
      } else {
        setCurrent((c) => c + 1);
      }
      setReaction(null);
    }, 500);
  };

  const handleBack = () => {
    if (current === 0) return;
    setCurrent((c) => c - 1);
  };

  const handleShare = async (platform: "twitter" | "linkedin") => {
    const text = `I'm a ${result.title}! Should I apply to Vanta?`;

    await navigator.clipboard.writeText(text);

    if (platform === "twitter") {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
      );
    } else {
      window.open("https://www.linkedin.com/feed/");
    }
  };

  // INTRO
  if (stage === "intro") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-fuchsia-900 to-black text-white p-6">
        <div className="bg-white text-black p-10 rounded-xl max-w-xl text-center shadow-2xl relative">
          <div className="absolute -top-4 left-4 bg-pink-400 px-3 py-1 text-xs font-bold rotate-[-6deg]">
            VIBE CHECK
          </div>

          <h1 className="text-4xl font-extrabold mb-4 leading-tight">
            Are you Vanta’s next Social Media Manager?
          </h1>

          <p className="mb-6 italic opacity-70">
            A highly scientific, completely objective assessment. Obviously.
          </p>

          <button
            onClick={() => setStage("quiz")}
            className="bg-black text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition"
          >
            Take the quiz →
          </button>
        </div>
      </main>
    );
  }

  // RESULT
  if (stage === "result" && result) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-fuchsia-900 to-black p-6 text-white">
        <div className="text-center max-w-md">

          <p className="text-sm mb-3 opacity-80">
            Be honest—this feels right, doesn’t it?
          </p>

          <img
            src={result.image}
            alt="result"
            className="rounded-xl shadow-2xl mb-4 border-4 border-white hover:scale-[1.02] transition"
          />

          {/* DOWNLOAD */}
          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = result.image;
              link.download = "vanta-result.png";
              link.click();
            }}
            className="block mx-auto mb-4 text-sm underline opacity-80 hover:opacity-100"
          >
            Download your result
          </button>

          {/* APPLY */}
          <a
            href="https://jobs.ashbyhq.com/vanta/c0588550-5b98-4121-b6bc-0c38b9b943de"
            target="_blank"
            className="block mx-auto bg-white text-black px-6 py-3 rounded-full mb-6 font-medium hover:scale-105 transition"
          >
            Apply →
          </a>

          {/* SHARE */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => handleShare("twitter")}
              className="bg-black text-white px-4 py-2 rounded-full text-sm hover:scale-105 transition"
            >
              Share on X
            </button>

            <button
              onClick={() => handleShare("linkedin")}
              className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:scale-105 transition"
            >
              Share on LinkedIn
            </button>
          </div>

        </div>
      </main>
    );
  }

  const q = questions[current];

  // QUIZ
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-fuchsia-900 to-black text-white p-6">
      <div className="relative bg-white text-black p-8 rounded-xl max-w-xl w-full">
        <div className="flex justify-between mb-4 text-sm">
          <span>
            Question {current + 1} of {questions.length}
          </span>
          {current > 0 && <button onClick={handleBack}>← Back</button>}
        </div>

        <div className="mb-3">
          {q.tagline.map((t, i) => (
            <span key={i} className="bg-yellow-300 px-2 py-1 mr-2 text-xs">
              {t}
            </span>
          ))}
        </div>

        <h2 className="text-xl font-bold mb-6">{q.question}</h2>

        <div className="grid gap-3">
          {q.answers.map((a, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className="border p-3 text-left hover:scale-105 transition"
            >
              {a}
            </button>
          ))}
        </div>

        {reaction && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className={`${reaction.style} px-4 py-2 font-bold`}
              style={{
                transform: `rotate(${Math.random() * 10 - 5}deg)`,
              }}
            >
              {reaction.text}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}