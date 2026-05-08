import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FLOATING = ["✦", "✧", "☁", "♡", "✶", "🌸", "⭐", "✸"];

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden py-12 px-4"
      style={{ background: "linear-gradient(180deg, hsl(340 80% 96%), hsl(270 50% 95%))" }}
    >
      {/* Decorations */}
      {FLOATING.map((d, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none opacity-30"
          style={{
            left: `${5 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
            fontSize: "1.5rem",
            color: "hsl(340 70% 72%)",
          }}
          animate={{ y: [0, -12, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        >
          {d}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Logo */}
        <motion.div
          className="text-5xl mb-4"
          animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ☕
        </motion.div>

        <h3
          className="text-3xl font-normal mb-2"
          style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 60%)" }}
        >
          Kawaii Code Café
        </h3>

        <p
          className="text-sm mb-6 max-w-md mx-auto"
          style={{ color: "hsl(340 20% 58%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.7" }}
        >
          Making IT education as sweet and magical as a Sanrio dream. Keep exploring, keep learning, and always stay curious!
        </p>

        {/* Quick links */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {[
            { label: "Main Dishes", href: "#languages" },
            { label: "Desserts", href: "#subjects" },
            { label: "Drinks", href: "#jobs" },
            { label: "Quiz", href: "#quiz" },
            { label: "Badges", href: "#badges" },
          ].map((link) => (
            <button
              key={link.href}
              onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-105"
              style={{
                background: "hsl(340 80% 92%)",
                color: "hsl(340 60% 55%)",
                border: "1.5px solid hsl(340 60% 87%)",
                fontFamily: "Nunito, sans-serif",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div
          className="w-32 h-1 rounded-full mx-auto mb-6"
          style={{ background: "linear-gradient(90deg, hsl(340 80% 80%), hsl(270 60% 80%), hsl(210 70% 80%))" }}
        />

        <div className="flex items-center justify-center gap-1.5">
          <span style={{ color: "hsl(340 20% 65%)", fontFamily: "Nunito, sans-serif", fontSize: "0.8rem" }}>
            Made with
          </span>
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <Heart className="w-3.5 h-3.5" style={{ color: "hsl(340 80% 70%)" }} fill="hsl(340 80% 70%)" />
          </motion.div>
          <span style={{ color: "hsl(340 20% 65%)", fontFamily: "Nunito, sans-serif", fontSize: "0.8rem" }}>
            for IT learners everywhere
          </span>
        </div>

        <div className="mt-2" style={{ color: "hsl(340 20% 70%)", fontFamily: "Nunito, sans-serif", fontSize: "0.7rem" }}>
          Kawaii Code Café — An Educational IT Learning Platform
        </div>
      </div>
    </footer>
  );
}
