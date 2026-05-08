import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onDone, 400);
          return 100;
        }
        return p + 4;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
        style={{ background: "linear-gradient(135deg, hsl(340 100% 97%), hsl(270 80% 96%), hsl(210 80% 96%))" }}
        exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5 } }}
      >
        {/* Floating Stars */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl pointer-events-none select-none"
            style={{
              left: `${8 + i * 8}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 15, -15, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            {["✦", "✧", "✶", "✸"][i % 4]}
          </motion.div>
        ))}

        {/* Mascot Cat SVG */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6"
        >
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="60" cy="78" rx="36" ry="30" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="2" />
            {/* Head */}
            <ellipse cx="60" cy="50" rx="32" ry="30" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="2" />
            {/* Left ear */}
            <path d="M34 28 L24 10 L44 22 Z" fill="#FFB3D1" stroke="#F9A8D4" strokeWidth="1.5" />
            {/* Right ear */}
            <path d="M86 28 L96 10 L76 22 Z" fill="#FFB3D1" stroke="#F9A8D4" strokeWidth="1.5" />
            {/* Inner ears */}
            <path d="M35 26 L28 14 L42 23 Z" fill="#FFC8DE" />
            <path d="M85 26 L92 14 L78 23 Z" fill="#FFC8DE" />
            {/* Eyes */}
            <ellipse cx="48" cy="50" rx="6" ry="7" fill="white" />
            <ellipse cx="72" cy="50" rx="6" ry="7" fill="white" />
            <circle cx="50" cy="51" r="4" fill="#3B1F2B" />
            <circle cx="74" cy="51" r="4" fill="#3B1F2B" />
            <circle cx="51.5" cy="49.5" r="1.5" fill="white" />
            <circle cx="75.5" cy="49.5" r="1.5" fill="white" />
            {/* Blush */}
            <ellipse cx="40" cy="60" rx="7" ry="4" fill="#FFB3C6" opacity="0.6" />
            <ellipse cx="80" cy="60" rx="7" ry="4" fill="#FFB3C6" opacity="0.6" />
            {/* Nose */}
            <ellipse cx="60" cy="62" rx="3" ry="2" fill="#FF9BB5" />
            {/* Mouth */}
            <path d="M55 66 Q60 70 65 66" stroke="#FF9BB5" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Bow */}
            <path d="M48 38 L55 34 L60 38 L55 42 Z" fill="#FF80AB" />
            <path d="M72 38 L65 34 L60 38 L65 42 Z" fill="#FF80AB" />
            <circle cx="60" cy="38" r="4" fill="#FF4081" />
            {/* Paws */}
            <ellipse cx="36" cy="100" rx="12" ry="8" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="1.5" />
            <ellipse cx="84" cy="100" rx="12" ry="8" fill="#FFE4F0" stroke="#F9A8D4" strokeWidth="1.5" />
          </svg>
        </motion.div>

        <motion.h1
          className="text-4xl font-bold mb-2"
          style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 60%)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Kawaii Code Café
        </motion.h1>

        <p className="text-lg mb-8" style={{ color: "hsl(270 50% 60%)", fontFamily: "Nunito, sans-serif" }}>
          Preparing your magical learning menu...
        </p>

        {/* Progress bar */}
        <div
          className="w-64 h-4 rounded-full overflow-hidden"
          style={{ background: "hsl(340 80% 92%)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, hsl(340 80% 75%), hsl(270 60% 75%), hsl(210 80% 75%))",
              width: `${progress}%`,
            }}
            transition={{ ease: "linear" }}
          />
        </div>

        <div className="flex gap-3 mt-6">
          {["✦", "✧", "✶"].map((star, i) => (
            <motion.span
              key={i}
              style={{ color: "hsl(340 80% 75%)", fontSize: "1.5rem" }}
              animate={{ rotate: [0, 360], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            >
              {star}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
