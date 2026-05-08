import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { languages } from "@/data/languages";
import { subjects } from "@/data/subjects";
import { jobs } from "@/data/jobs";

const ALL_ITEMS = [
  ...languages.map((l) => ({ ...l, category: "language" as const })),
  ...subjects.map((s) => ({ ...s, category: "subject" as const })),
  ...jobs.map((j) => ({ ...j, category: "job" as const })),
];

const CATEGORY_LABEL: Record<string, string> = {
  language: "Language",
  subject: "IT Subject",
  job: "IT Job",
};

type FavoritesProps = {
  favorites: string[];
  onRemove: (id: string) => void;
};

export function Favorites({ favorites, onRemove }: FavoritesProps) {
  if (favorites.length === 0) return null;

  const favItems = ALL_ITEMS.filter((item) => favorites.includes(item.id));

  return (
    <section
      id="favorites"
      className="py-12 px-4"
      style={{ background: "hsl(340 80% 97%)", borderTop: "2px solid hsl(340 50% 91%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "hsl(340 80% 88%)" }}
          >
            <Heart className="w-5 h-5" style={{ color: "hsl(340 80% 60%)" }} fill="hsl(340 80% 60%)" />
          </div>
          <h2
            className="text-2xl font-bold"
            style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 60%)" }}
          >
            My Favorites
          </h2>
          <span
            className="px-3 py-0.5 rounded-full text-sm font-bold"
            style={{ background: "hsl(340 80% 88%)", color: "hsl(340 70% 50%)", fontFamily: "Nunito, sans-serif" }}
          >
            {favItems.length}
          </span>
        </motion.div>

        <div className="flex flex-wrap gap-3">
          <AnimatePresence>
            {favItems.map((item) => (
              <motion.div
                key={item.id}
                className={`flex items-center gap-2 pl-3 pr-2 py-2 rounded-2xl bg-gradient-to-r ${item.cardColor}`}
                style={{ border: "1.5px solid hsl(340 40% 90%)" }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", bounce: 0.4 }}
                layout
                data-testid={`favorite-item-${item.id}`}
              >
                <span className="text-lg">{item.emoji}</span>
                <div>
                  <div className="text-xs font-bold" style={{ color: "hsl(340 35% 38%)", fontFamily: "Nunito, sans-serif" }}>
                    {item.name}
                  </div>
                  <div className="text-[10px]" style={{ color: "hsl(340 25% 58%)", fontFamily: "Nunito, sans-serif" }}>
                    {CATEGORY_LABEL[item.category]}
                  </div>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="w-6 h-6 rounded-full flex items-center justify-center ml-1"
                  style={{ background: "hsl(340 60% 90%)" }}
                  data-testid={`button-remove-favorite-${item.id}`}
                >
                  <X className="w-3 h-3" style={{ color: "hsl(340 60% 55%)" }} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
