import { motion, AnimatePresence } from "framer-motion";
import { type Badge } from "@/hooks/use-progress";

type BadgesProps = {
  earnedBadges: Badge[];
  allBadges: Badge[];
  newBadge: Badge | null;
  onClearNewBadge: () => void;
};

export function Badges({ earnedBadges, allBadges, newBadge, onClearNewBadge }: BadgesProps) {
  const earnedIds = new Set(earnedBadges.map((b) => b.id));

  return (
    <>
      {/* New badge toast */}
      <AnimatePresence>
        {newBadge && (
          <motion.div
            className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 px-5 py-4 rounded-3xl cursor-pointer"
            style={{
              background: "white",
              border: "2px solid hsl(40 80% 82%)",
              boxShadow: "0 12px 40px hsl(40 80% 65% / 0.35)",
              maxWidth: "300px",
            }}
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.8 }}
            transition={{ type: "spring", bounce: 0.5 }}
            onClick={onClearNewBadge}
            data-testid="toast-new-badge"
          >
            <motion.div
              className="text-4xl shrink-0"
              animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: 3 }}
            >
              {newBadge.emoji}
            </motion.div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-wide mb-0.5"
                style={{ color: "hsl(40 70% 55%)", fontFamily: "Nunito, sans-serif" }}
              >
                Badge Unlocked!
              </div>
              <div
                className="text-sm font-bold"
                style={{ color: "hsl(340 35% 38%)", fontFamily: "Nunito, sans-serif" }}
              >
                {newBadge.name}
              </div>
              <div
                className="text-xs"
                style={{ color: "hsl(340 20% 58%)", fontFamily: "Nunito, sans-serif" }}
              >
                {newBadge.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Badges section */}
      <section
        id="badges"
        className="py-20 px-4"
        style={{ background: "linear-gradient(180deg, hsl(40 80% 98%), hsl(270 50% 97%))" }}
      >
        <div className="max-w-4xl mx-auto">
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
              🏅
            </motion.div>
            <h2
              className="text-4xl md:text-5xl font-normal mb-3"
              style={{ fontFamily: "Pacifico, cursive", color: "hsl(270 60% 58%)" }}
            >
              Achievement Badges
            </h2>
            <p style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif" }}>
              Collect badges by exploring the menu! {earnedBadges.length} / {allBadges.length} earned
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {allBadges.map((badge, i) => {
              const earned = earnedIds.has(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  className="flex flex-col items-center text-center p-4 rounded-3xl"
                  style={{
                    background: earned ? "white" : "hsl(340 30% 97%)",
                    border: `2px solid ${earned ? "hsl(40 80% 82%)" : "hsl(340 30% 90%)"}`,
                    boxShadow: earned ? "0 4px 16px hsl(40 80% 70% / 0.25)" : "none",
                    opacity: earned ? 1 : 0.5,
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: earned ? 1 : 0.5, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06, type: "spring", bounce: 0.4 }}
                  whileHover={earned ? { scale: 1.05, boxShadow: "0 8px 24px hsl(40 80% 70% / 0.35)" } : {}}
                  data-testid={`badge-${badge.id}`}
                >
                  <motion.div
                    className="text-4xl mb-2 select-none"
                    animate={earned ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
                  >
                    {earned ? badge.emoji : "🔒"}
                  </motion.div>
                  <div
                    className="text-xs font-bold mb-1"
                    style={{
                      color: earned ? "hsl(340 50% 42%)" : "hsl(340 20% 65%)",
                      fontFamily: "Nunito, sans-serif",
                      lineHeight: "1.2",
                    }}
                  >
                    {badge.name}
                  </div>
                  <div
                    className="text-[10px]"
                    style={{ color: "hsl(340 15% 60%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.3" }}
                  >
                    {badge.description}
                  </div>
                  {earned && (
                    <div
                      className="mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ background: "hsl(150 60% 88%)", color: "hsl(150 50% 30%)" }}
                    >
                      Earned!
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
