import { useState } from "react";
import { motion } from "framer-motion";
import { MenuCard } from "@/components/MenuCard";
import { ItemModal } from "@/components/ItemModal";
import { Confetti } from "@/components/Confetti";
import { ProgrammingLanguage } from "@/data/languages";
import { ITSubject } from "@/data/subjects";
import { ITJob } from "@/data/jobs";

type SectionType = "language" | "subject" | "job";

type MenuSectionProps = {
  id: string;
  sectionType: SectionType;
  title: string;
  subtitle: string;
  emoji: string;
  decorColor: string;
  items: (ProgrammingLanguage | ITSubject | ITJob)[];
  search: string;
  isViewed: (id: string) => boolean;
  isFavorite: (id: string) => boolean;
  onView: (id: string) => void;
  onFavorite: (id: string) => void;
  progressPercent: number;
};

type ModalState =
  | { type: "language"; data: ProgrammingLanguage }
  | { type: "subject"; data: ITSubject }
  | { type: "job"; data: ITJob }
  | null;

export function MenuSection({
  id,
  sectionType,
  title,
  subtitle,
  emoji,
  decorColor,
  items,
  search,
  isViewed,
  isFavorite,
  onView,
  onFavorite,
  progressPercent,
}: MenuSectionProps) {
  const [modalItem, setModalItem] = useState<ModalState>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [prevProgress, setPrevProgress] = useState(progressPercent);

  if (progressPercent === 100 && prevProgress < 100) {
    setShowConfetti(true);
    setPrevProgress(100);
  } else if (progressPercent !== prevProgress) {
    setPrevProgress(progressPercent);
  }

  const filtered = search
    ? items.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          ("tagline" in item && item.tagline.toLowerCase().includes(search.toLowerCase()))
      )
    : items;

  const openItem = (item: ProgrammingLanguage | ITSubject | ITJob) => {
    onView(item.id);
    if (sectionType === "language") {
      setModalItem({ type: "language", data: item as ProgrammingLanguage });
    } else if (sectionType === "subject") {
      setModalItem({ type: "subject", data: item as ITSubject });
    } else {
      setModalItem({ type: "job", data: item as ITJob });
    }
  };

  const sectionBg =
    sectionType === "language"
      ? "linear-gradient(180deg, hsl(340 100% 98%), hsl(340 80% 96%))"
      : sectionType === "subject"
      ? "linear-gradient(180deg, hsl(270 60% 98%), hsl(270 50% 96%))"
      : "linear-gradient(180deg, hsl(210 80% 98%), hsl(210 60% 96%))";

  const accentColor =
    sectionType === "language"
      ? "hsl(340 70% 62%)"
      : sectionType === "subject"
      ? "hsl(270 60% 58%)"
      : "hsl(210 70% 52%)";

  const progressBg =
    sectionType === "language"
      ? "linear-gradient(90deg, hsl(340 80% 75%), hsl(340 70% 68%))"
      : sectionType === "subject"
      ? "linear-gradient(90deg, hsl(270 60% 72%), hsl(270 55% 65%))"
      : "linear-gradient(90deg, hsl(210 70% 70%), hsl(210 65% 62%))";

  const viewedCount = items.filter((item) => isViewed(item.id)).length;

  return (
    <section id={id} className="py-20 px-4" style={{ background: sectionBg }}>
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-6xl mb-4 select-none inline-block"
            animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {emoji}
          </motion.div>
          <h2
            className="text-4xl md:text-5xl font-normal mb-3"
            style={{ fontFamily: "Pacifico, cursive", color: accentColor }}
          >
            {title}
          </h2>
          <p
            className="text-base max-w-lg mx-auto"
            style={{ color: "hsl(340 20% 55%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.6" }}
          >
            {subtitle}
          </p>

          {/* Progress bar */}
          <div className="mt-6 max-w-xs mx-auto">
            <div className="flex justify-between mb-1.5">
              <span
                className="text-xs font-bold"
                style={{ color: accentColor, fontFamily: "Nunito, sans-serif" }}
              >
                {viewedCount} / {items.length} explored
              </span>
              <span
                className="text-xs font-bold"
                style={{ color: accentColor, fontFamily: "Nunito, sans-serif" }}
              >
                {progressPercent}%
              </span>
            </div>
            <div
              className="h-3 rounded-full overflow-hidden"
              style={{ background: "hsl(340 40% 91%)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: progressBg }}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            {progressPercent === 100 && (
              <motion.p
                className="text-xs font-bold mt-1 text-center"
                style={{ color: "hsl(150 60% 45%)", fontFamily: "Nunito, sans-serif" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                Section Complete! Confetti time! ✦
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Cards grid */}
        {filtered.length === 0 ? (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-5xl mb-4">🔍</div>
            <p style={{ color: "hsl(340 30% 60%)", fontFamily: "Nunito, sans-serif", fontSize: "1.1rem" }}>
              No menu items match your search
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((item, i) => (
              <MenuCard
                key={item.id}
                id={item.id}
                name={item.name}
                tagline={"tagline" in item ? item.tagline : ""}
                emoji={item.emoji}
                cardColor={item.cardColor}
                accentColor={item.accentColor}
                difficulty={"difficulty" in item ? item.difficulty : undefined}
                isViewed={isViewed(item.id)}
                isFavorite={isFavorite(item.id)}
                onOpen={() => openItem(item)}
                onFavorite={(e) => {
                  e.stopPropagation();
                  onFavorite(item.id);
                }}
                index={i}
              />
            ))}
          </div>
        )}
      </div>

      <ItemModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
