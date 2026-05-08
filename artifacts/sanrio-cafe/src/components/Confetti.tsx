import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ConfettiPiece = {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotate: number;
  shape: "circle" | "square" | "star";
};

const COLORS = [
  "hsl(340 80% 75%)",
  "hsl(270 60% 75%)",
  "hsl(210 80% 75%)",
  "hsl(40 90% 75%)",
  "hsl(150 60% 70%)",
  "hsl(0 80% 80%)",
  "hsl(300 60% 75%)",
];

function generatePieces(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[i % COLORS.length],
    size: 8 + Math.random() * 10,
    delay: Math.random() * 0.8,
    duration: 1.5 + Math.random() * 1.5,
    rotate: Math.random() * 720 - 360,
    shape: (["circle", "square", "star"] as const)[Math.floor(Math.random() * 3)],
  }));
}

export function Confetti({ active, onDone }: { active: boolean; onDone?: () => void }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      setPieces(generatePieces(60));
      const timer = setTimeout(() => {
        setPieces([]);
        onDone?.();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [active, onDone]);

  return (
    <AnimatePresence>
      {pieces.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[9000] overflow-hidden">
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              className="absolute top-0"
              style={{ left: `${p.x}%` }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{ y: "105vh", rotate: p.rotate, opacity: [1, 1, 0] }}
              transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
            >
              {p.shape === "circle" && (
                <div
                  className="rounded-full"
                  style={{ width: p.size, height: p.size, background: p.color }}
                />
              )}
              {p.shape === "square" && (
                <div
                  className="rounded-sm"
                  style={{ width: p.size, height: p.size, background: p.color }}
                />
              )}
              {p.shape === "star" && (
                <div style={{ color: p.color, fontSize: p.size, lineHeight: 1 }}>✦</div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
