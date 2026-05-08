import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TITLE = "Kawaii Code Café";
const SUBTITLE = "Where learning IT feels like magic";

const FLOATING_DECORATIONS = [
  { emoji: "✦", x: "8%", y: "20%", size: "2rem", duration: 5, delay: 0 },
  { emoji: "✧", x: "15%", y: "65%", size: "1.5rem", duration: 7, delay: 0.5 },
  { emoji: "☁", x: "22%", y: "35%", size: "3rem", duration: 8, delay: 1 },
  { emoji: "♡", x: "78%", y: "25%", size: "2rem", duration: 6, delay: 0.3 },
  { emoji: "✶", x: "85%", y: "60%", size: "1.8rem", duration: 9, delay: 0.8 },
  { emoji: "☁", x: "88%", y: "35%", size: "2.5rem", duration: 7, delay: 0.2 },
  { emoji: "✦", x: "5%", y: "50%", size: "1.2rem", duration: 4, delay: 1.2 },
  { emoji: "♡", x: "92%", y: "75%", size: "1.5rem", duration: 6, delay: 0.7 },
  { emoji: "✸", x: "45%", y: "15%", size: "1.2rem", duration: 5.5, delay: 0.4 },
  { emoji: "✦", x: "55%", y: "80%", size: "1rem", duration: 4.5, delay: 1.5 },
  { emoji: "🌸", x: "70%", y: "12%", size: "1.8rem", duration: 6.5, delay: 0.6 },
  { emoji: "⭐", x: "30%", y: "80%", size: "1.5rem", duration: 5, delay: 1.1 },
];

function TypingText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 60);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        style={{ color: "hsl(270 60% 70%)" }}
      >
        {displayed.length < text.length ? "|" : ""}
      </motion.span>
    </span>
  );
}

function MascotCat() {
  return (
    <motion.div
      className="relative"
      animate={{ y: [0, -16, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="180" height="180" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="78" rx="36" ry="30" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="2" />
        <ellipse cx="60" cy="50" rx="32" ry="30" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="2" />
        <path d="M34 28 L24 10 L44 22 Z" fill="#FFB3D1" stroke="#F9A8D4" strokeWidth="1.5" />
        <path d="M86 28 L96 10 L76 22 Z" fill="#FFB3D1" stroke="#F9A8D4" strokeWidth="1.5" />
        <path d="M35 26 L28 14 L42 23 Z" fill="#FFC8DE" />
        <path d="M85 26 L92 14 L78 23 Z" fill="#FFC8DE" />
        <ellipse cx="48" cy="50" rx="6" ry="7" fill="white" />
        <ellipse cx="72" cy="50" rx="6" ry="7" fill="white" />
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.5, 0.55, 1] }}
          style={{ transformOrigin: "60px 51px" }}
        >
          <circle cx="50" cy="51" r="4" fill="#3B1F2B" />
          <circle cx="74" cy="51" r="4" fill="#3B1F2B" />
          <circle cx="51.5" cy="49.5" r="1.5" fill="white" />
          <circle cx="75.5" cy="49.5" r="1.5" fill="white" />
        </motion.g>
        <ellipse cx="40" cy="60" rx="7" ry="4" fill="#FFB3C6" opacity="0.6" />
        <ellipse cx="80" cy="60" rx="7" ry="4" fill="#FFB3C6" opacity="0.6" />
        <ellipse cx="60" cy="62" rx="3" ry="2" fill="#FF9BB5" />
        <path d="M55 66 Q60 70 65 66" stroke="#FF9BB5" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M48 38 L55 34 L60 38 L55 42 Z" fill="#FF80AB" />
        <path d="M72 38 L65 34 L60 38 L65 42 Z" fill="#FF80AB" />
        <circle cx="60" cy="38" r="4" fill="#FF4081" />
        <ellipse cx="36" cy="100" rx="12" ry="8" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="1.5" />
        <ellipse cx="84" cy="100" rx="12" ry="8" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="1.5" />
      </svg>
      {/* Speech bubble */}
      <motion.div
        className="absolute -top-2 -right-4 px-3 py-1.5 rounded-2xl text-sm font-bold shadow-sm whitespace-nowrap"
        style={{
          background: "white",
          border: "2px solid hsl(340 70% 87%)",
          color: "hsl(340 60% 60%)",
          fontFamily: "Nunito, sans-serif",
          fontSize: "0.75rem",
        }}
        animate={{ scale: [1, 1.05, 1], y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        Welcome! Let's learn! ✨
        <div
          className="absolute bottom-0 left-4 w-3 h-3"
          style={{
            transform: "translateY(50%) rotate(45deg)",
            background: "white",
            border: "2px solid hsl(340 70% 87%)",
            borderTop: "none",
            borderLeft: "none",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background: "linear-gradient(160deg, hsl(340 100% 97%), hsl(270 80% 96%) 40%, hsl(210 80% 96%) 80%, hsl(150 60% 96%))",
      }}
    >
      {/* Floating decorations */}
      {FLOATING_DECORATIONS.map((d, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none"
          style={{ left: d.x, top: d.y, fontSize: d.size, color: "hsl(340 70% 78%)" }}
          animate={{ y: [0, -20, 0], x: [0, 8, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: d.duration, repeat: Infinity, delay: d.delay, ease: "easeInOut" }}
        >
          {d.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 px-6 max-w-5xl mx-auto w-full">
        {/* Text side */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-bold"
            style={{
              background: "hsl(340 80% 93%)",
              color: "hsl(340 70% 60%)",
              border: "1.5px solid hsl(340 70% 85%)",
              fontFamily: "Nunito, sans-serif",
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span>✦</span>
            <span>The most adorable IT learning café</span>
            <span>✦</span>
          </motion.div>

          <h1
            className="text-5xl md:text-7xl font-normal mb-4 leading-tight"
            style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 58%)" }}
          >
            <TypingText text={TITLE} delay={300} />
          </h1>

          <motion.p
            className="text-xl md:text-2xl mb-3 font-semibold"
            style={{ color: "hsl(270 50% 58%)", fontFamily: "Nunito, sans-serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <TypingText text={SUBTITLE} delay={1800} />
          </motion.p>

          <motion.p
            className="text-base mb-8 max-w-md"
            style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.7" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            Explore programming languages, IT subjects, and tech careers — all served kawaii-style on our magical menu. Browse, learn, favorite, and collect badges!
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
          >
            {[
              { label: "Main Dishes — Languages", href: "#languages", color: "hsl(340 80% 75%)" },
              { label: "Desserts — IT Subjects", href: "#subjects", color: "hsl(270 60% 72%)" },
              { label: "Drinks — IT Jobs", href: "#jobs", color: "hsl(210 70% 72%)" },
            ].map((btn) => (
              <motion.button
                key={btn.href}
                onClick={() => document.querySelector(btn.href)?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 rounded-full font-bold text-white text-sm shadow-md transition-all"
                style={{ background: btn.color, fontFamily: "Nunito, sans-serif" }}
                whileHover={{ scale: 1.05, boxShadow: `0 8px 20px ${btn.color}60` }}
                whileTap={{ scale: 0.97 }}
                data-testid={`hero-cta-${btn.href.slice(1)}`}
              >
                {btn.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex gap-6 mt-8 justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2 }}
          >
            {[
              { value: "30", label: "Menu Items" },
              { value: "10", label: "Badges" },
              { value: "10", label: "Quiz Questions" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 60%)" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: "hsl(340 30% 60%)", fontFamily: "Nunito, sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Mascot side */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, type: "spring", bounce: 0.4 }}
        >
          <MascotCat />
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40 Q180 0 360 40 Q540 80 720 40 Q900 0 1080 40 Q1260 80 1440 40 L1440 80 L0 80 Z"
            fill="hsl(340 100% 98%)"
          />
        </svg>
      </div>
    </section>
  );
}
