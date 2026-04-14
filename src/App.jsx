import { useState } from "react";
import sections from "./data/sections";

function BeforeAfter({ example }) {
  return (
    <div className="grid md:grid-cols-2 gap-3 mt-3">
      <div className="rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 p-4">
        <p className="text-xs font-semibold text-red-400 uppercase tracking-wide mb-2">
          ✗ Before
        </p>
        <p className="text-sm text-red-800 dark:text-red-200 italic">
          {example.before}
        </p>
      </div>
      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-4">
        <p className="text-xs font-semibold text-emerald-500 uppercase tracking-wide mb-2">
          ✓ After
        </p>
        <p className="text-sm text-emerald-800 dark:text-emerald-200 italic">
          {example.after}
        </p>
      </div>
    </div>
  );
}

function TheoryPanel({ theory, intro }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <div className="space-y-4">
      {intro && (
        <p className="text-slate-500 dark:text-slate-400 leading-relaxed pb-2 border-b border-slate-100 dark:border-slate-700/50">
          {intro}
        </p>
      )}
      {theory.map((point, i) => {
        const isExpanded = expandedIndex === i;
        return (
          <div
            key={i}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden transition-all"
          >
            <button
              onClick={() => setExpandedIndex(isExpanded ? null : i)}
              className="w-full flex items-center gap-3 p-4 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <span
                className={`text-indigo-400 transition-transform shrink-0 ${
                  isExpanded ? "rotate-90" : ""
                }`}
              >
                ▸
              </span>
              <span className="font-medium text-slate-800 dark:text-slate-100">
                {point.title}
              </span>
            </button>
            {isExpanded && (
              <div className="px-4 pb-4 pt-0 ml-7">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {point.explanation}
                </p>
                {point.example && <BeforeAfter example={point.example} />}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ExerciseCard({ exercise, index }) {
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-3">
      <p className="font-medium text-slate-800 dark:text-slate-100">
        <span className="text-indigo-500 mr-2">#{index + 1}</span>
        {exercise.prompt}
      </p>
      <blockquote className="border-l-4 border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-slate-700 dark:text-slate-300 italic rounded-r-lg text-sm leading-relaxed whitespace-pre-line">
        {exercise.text}
      </blockquote>
      <textarea
        className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 p-3 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-y min-h-[120px]"
        rows={5}
        placeholder="Write your response here..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-sm text-indigo-500 hover:text-indigo-400 cursor-pointer"
        >
          {showHint ? "Hide hint" : "Show hint"}
        </button>
        {answer.length > 0 && (
          <span className="text-xs text-slate-400 ml-auto">
            {answer.split(/\s+/).filter(Boolean).length} words
          </span>
        )}
      </div>
      {showHint && (
        <p className="text-sm text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg px-4 py-2">
          💡 {exercise.hint}
        </p>
      )}
    </div>
  );
}

function SectionView({ section, onBack }) {
  const [tab, setTab] = useState("theory");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 backdrop-blur bg-slate-50/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            ← Back
          </button>
          <span className="text-2xl">{section.icon}</span>
          <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
            {section.title}
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-6">
        <div className="flex gap-1 bg-slate-200 dark:bg-slate-800 rounded-lg p-1 mb-8 w-fit">
          {["theory", "exercises"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-md text-sm font-medium capitalize cursor-pointer transition-colors ${
                tab === t
                  ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {t === "theory"
                ? `Theory (${section.theory.length})`
                : `Exercises (${section.exercises.length})`}
            </button>
          ))}
        </div>

        {tab === "theory" ? (
          <TheoryPanel theory={section.theory} intro={section.intro} />
        ) : (
          <div className="space-y-6">
            <p className="text-slate-500 text-sm">
              Practice what you've learned. Expand the hints if you get stuck.
            </p>
            {section.exercises.map((ex, i) => (
              <ExerciseCard key={i} exercise={ex} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState(null);

  if (activeSection) {
    return (
      <SectionView
        section={activeSection}
        onBack={() => setActiveSection(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-3">
            ✍️ Writing Tutor
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive guide to becoming a stronger writer. Each section
            covers deep theory with real examples and hands-on exercises to
            practice what you learn.
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-3">
            {sections.length} sections ·{" "}
            {sections.reduce((a, s) => a + s.theory.length, 0)} concepts ·{" "}
            {sections.reduce((a, s) => a + s.exercises.length, 0)} exercises
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {sections.map((section, i) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section)}
              className="group text-left p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl shrink-0">{section.icon}</span>
                <div>
                  <span className="text-xs text-slate-400 font-mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {section.title}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {section.description}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    {section.theory.length} concepts ·{" "}
                    {section.exercises.length} exercises
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
