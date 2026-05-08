import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions } from "@/data/quiz";
import { Confetti } from "@/components/Confetti";

type QuizSectionProps = {
  onComplete: (score: number) => void;
  previousScore?: number;
};

const ENCOURAGEMENT: Record<string, string> = {
  perfect: "PERFECT SCORE! You are a true Café Scholar! ✦",
  great: "Amazing work! You know your IT topics really well!",
  good: "Great job! Keep studying and you'll master the menu!",
  okay: "Good start! Try again and beat your high score!",
  keep_going: "Keep exploring the menu — you'll get there!",
};

function getEncouragement(score: number) {
  if (score === 100) return ENCOURAGEMENT.perfect;
  if (score >= 80) return ENCOURAGEMENT.great;
  if (score >= 60) return ENCOURAGEMENT.good;
  if (score >= 40) return ENCOURAGEMENT.okay;
  return ENCOURAGEMENT.keep_going;
}

export function QuizSection({ onComplete, previousScore }: QuizSectionProps) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const q = quizQuestions[current];
  const scorePercent = Math.round((correct / quizQuestions.length) * 100);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correctIndex) {
      setCorrect((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      const finalScore = Math.round(((correct + (selected === q.correctIndex ? 1 : 0)) / quizQuestions.length) * 100);
      const actualScore = Math.round(
        ((correct + (selected !== null && selected === q.correctIndex ? 0 : 0)) / quizQuestions.length) * 100
      );
      setFinished(true);
      const s = Math.round((correct / quizQuestions.length) * 100);
      onComplete(s);
      if (s >= 80) setShowConfetti(true);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setCorrect(0);
    setFinished(false);
    setShowConfetti(false);
  };

  return (
    <section
      id="quiz"
      className="py-20 px-4"
      style={{ background: "linear-gradient(180deg, hsl(40 80% 98%), hsl(40 60% 96%))" }}
    >
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-6xl mb-4 inline-block"
            animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            📝
          </motion.div>
          <h2
            className="text-4xl md:text-5xl font-normal mb-3"
            style={{ fontFamily: "Pacifico, cursive", color: "hsl(40 80% 50%)" }}
          >
            Mini Quiz Corner
          </h2>
          <p style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif" }}>
            Test your IT knowledge! 10 questions, multiple choice. Score 80%+ to earn the Quiz Champion badge!
          </p>
          {previousScore !== undefined && !started && (
            <div
              className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full text-sm font-bold"
              style={{ background: "hsl(40 80% 90%)", color: "hsl(40 70% 40%)", fontFamily: "Nunito, sans-serif" }}
            >
              <span>Best Score: {previousScore}%</span>
            </div>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Start screen */}
          {!started && !finished && (
            <motion.div
              key="start"
              className="rounded-3xl p-8 text-center"
              style={{
                background: "white",
                border: "2px solid hsl(40 60% 88%)",
                boxShadow: "0 8px 32px hsl(40 60% 70% / 0.2)",
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="text-5xl mb-4">☕</div>
              <h3
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: "Pacifico, cursive", color: "hsl(40 70% 50%)" }}
              >
                Ready to Order?
              </h3>
              <p className="mb-6" style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif" }}>
                {quizQuestions.length} questions await you. Take your time and do your best!
              </p>
              <motion.button
                className="px-8 py-3 rounded-full font-bold text-white text-base"
                style={{ background: "linear-gradient(135deg, hsl(40 80% 65%), hsl(40 70% 55%))", fontFamily: "Nunito, sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setStarted(true)}
                data-testid="button-start-quiz"
              >
                Start the Quiz!
              </motion.button>
            </motion.div>
          )}

          {/* Quiz in progress */}
          {started && !finished && (
            <motion.div
              key={`q-${current}`}
              className="rounded-3xl overflow-hidden"
              style={{
                background: "white",
                border: "2px solid hsl(40 60% 88%)",
                boxShadow: "0 8px 32px hsl(40 60% 70% / 0.2)",
              }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              {/* Quiz header */}
              <div className="px-6 pt-5 pb-4" style={{ background: "hsl(40 80% 96%)", borderBottom: "1.5px solid hsl(40 60% 90%)" }}>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: "hsl(40 80% 88%)", color: "hsl(40 70% 40%)", fontFamily: "Nunito, sans-serif" }}
                  >
                    {q.category}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "hsl(40 70% 50%)", fontFamily: "Nunito, sans-serif" }}
                  >
                    {current + 1} / {quizQuestions.length}
                  </span>
                </div>
                {/* Progress dots */}
                <div className="flex gap-1.5 mt-2">
                  {quizQuestions.map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 h-2 rounded-full transition-all"
                      style={{
                        background:
                          i < current
                            ? "hsl(150 60% 60%)"
                            : i === current
                            ? "hsl(40 80% 60%)"
                            : "hsl(40 40% 90%)",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Question */}
              <div className="px-6 py-6">
                <h3
                  className="text-lg font-bold mb-5 leading-snug"
                  style={{ color: "hsl(340 30% 35%)", fontFamily: "Nunito, sans-serif" }}
                >
                  {q.question}
                </h3>

                {/* Options */}
                <div className="space-y-3 mb-5">
                  {q.options.map((option, idx) => {
                    const isCorrect = idx === q.correctIndex;
                    const isSelected = selected === idx;
                    let bg = "hsl(340 30% 97%)";
                    let border = "hsl(340 30% 88%)";
                    let textColor = "hsl(340 20% 40%)";

                    if (answered) {
                      if (isCorrect) {
                        bg = "hsl(150 60% 92%)";
                        border = "hsl(150 60% 60%)";
                        textColor = "hsl(150 60% 30%)";
                      } else if (isSelected && !isCorrect) {
                        bg = "hsl(0 70% 94%)";
                        border = "hsl(0 70% 65%)";
                        textColor = "hsl(0 60% 40%)";
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        className="w-full text-left px-4 py-3 rounded-2xl font-semibold text-sm transition-all"
                        style={{
                          background: bg,
                          border: `2px solid ${border}`,
                          color: textColor,
                          fontFamily: "Nunito, sans-serif",
                          cursor: answered ? "default" : "pointer",
                        }}
                        whileHover={!answered ? { scale: 1.02 } : {}}
                        whileTap={!answered ? { scale: 0.98 } : {}}
                        onClick={() => handleAnswer(idx)}
                        data-testid={`button-quiz-option-${idx}`}
                      >
                        <span className="mr-2 font-bold">{["A", "B", "C", "D"][idx]}.</span>
                        {option}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation */}
                <AnimatePresence>
                  {answered && (
                    <motion.div
                      className="mb-5 px-4 py-3 rounded-2xl"
                      style={{
                        background: selected === q.correctIndex ? "hsl(150 60% 94%)" : "hsl(40 80% 94%)",
                        border: `1.5px solid ${selected === q.correctIndex ? "hsl(150 60% 75%)" : "hsl(40 70% 75%)"}`,
                      }}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p
                        className="text-sm font-semibold"
                        style={{
                          color: selected === q.correctIndex ? "hsl(150 60% 30%)" : "hsl(40 60% 35%)",
                          fontFamily: "Nunito, sans-serif",
                        }}
                      >
                        <span className="font-bold">{selected === q.correctIndex ? "Correct! " : "Not quite. "}</span>
                        {q.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {answered && (
                  <motion.button
                    className="w-full py-3 rounded-2xl font-bold text-white"
                    style={{
                      background: "linear-gradient(135deg, hsl(340 80% 72%), hsl(270 60% 70%))",
                      fontFamily: "Nunito, sans-serif",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleNext}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    data-testid="button-quiz-next"
                  >
                    {current < quizQuestions.length - 1 ? "Next Question" : "See Results!"}
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}

          {/* Results */}
          {finished && (
            <motion.div
              key="results"
              className="rounded-3xl p-8 text-center"
              style={{
                background: "white",
                border: "2px solid hsl(40 60% 88%)",
                boxShadow: "0 8px 32px hsl(40 60% 70% / 0.2)",
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: 2 }}
              >
                {scorePercent >= 80 ? "🏆" : scorePercent >= 60 ? "⭐" : "📚"}
              </motion.div>
              <h3
                className="text-3xl font-normal mb-2"
                style={{ fontFamily: "Pacifico, cursive", color: "hsl(40 70% 50%)" }}
              >
                {scorePercent}%
              </h3>
              <p
                className="text-base font-bold mb-1"
                style={{ color: "hsl(340 30% 45%)", fontFamily: "Nunito, sans-serif" }}
              >
                {correct} out of {quizQuestions.length} correct
              </p>
              <p
                className="mb-6"
                style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif" }}
              >
                {getEncouragement(scorePercent)}
              </p>
              <motion.button
                className="px-8 py-3 rounded-full font-bold text-white"
                style={{ background: "linear-gradient(135deg, hsl(40 80% 65%), hsl(40 70% 55%))", fontFamily: "Nunito, sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleRestart}
                data-testid="button-quiz-retry"
              >
                Try Again!
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
