import { motion } from "framer-motion";
import { Heart, Eye, CheckCircle } from "lucide-react";

type MenuCardProps = {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  cardColor: string;
  accentColor: string;
  difficulty?: number;
  isViewed: boolean;
  isFavorite: boolean;
  onOpen: () => void;
  onFavorite: (e: React.MouseEvent) => void;
  index: number;
};

function DifficultyStars({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="text-xs"
          style={{ color: i <= level ? "hsl(40 90% 60%)" : "hsl(340 30% 87%)" }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export function MenuCard({
  id,
  name,
  tagline,
  emoji,
  cardColor,
  accentColor,
  difficulty,
  isViewed,
  isFavorite,
  onOpen,
  onFavorite,
  index,
}: MenuCardProps) {
  return (
    <motion.div
      className={`relative rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-br ${cardColor} shadow-sm`}
      style={{
        border: "2px solid hsl(340 50% 91%)",
        boxShadow: isViewed
          ? "0 4px 20px hsl(270 60% 78% / 0.3)"
          : "0 4px 16px hsl(340 70% 80% / 0.15)",
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04, type: "spring", bounce: 0.3 }}
      whileHover={{
        scale: 1.04,
        boxShadow: "0 12px 32px hsl(340 70% 75% / 0.35)",
        y: -4,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onOpen}
      data-testid={`card-item-${id}`}
    >
      {/* Viewed badge */}
      {isViewed && (
        <div className="absolute top-3 left-3 z-10">
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ background: "hsl(150 60% 88%)", color: "hsl(150 60% 35%)" }}
          >
            <CheckCircle className="w-2.5 h-2.5" />
            Visited
          </div>
        </div>
      )}

      {/* Favorite button */}
      <motion.button
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          background: isFavorite ? "hsl(340 80% 75%)" : "white",
          border: "2px solid hsl(340 60% 87%)",
          boxShadow: "0 2px 8px hsl(340 70% 80% / 0.25)",
        }}
        onClick={onFavorite}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        data-testid={`button-favorite-${id}`}
      >
        <Heart
          className="w-3.5 h-3.5"
          fill={isFavorite ? "white" : "none"}
          style={{ color: isFavorite ? "white" : "hsl(340 70% 70%)" }}
        />
      </motion.button>

      {/* Card content */}
      <div className="p-5 pt-8">
        {/* Emoji */}
        <motion.div
          className="text-4xl mb-3 select-none"
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, delay: index * 0.15 }}
        >
          {emoji}
        </motion.div>

        {/* Name */}
        <h3
          className="text-lg font-bold mb-1"
          style={{
            fontFamily: "Nunito, sans-serif",
            color: "hsl(340 35% 38%)",
          }}
        >
          {name}
        </h3>

        {/* Tagline */}
        <p
          className="text-xs mb-3 font-semibold"
          style={{ fontFamily: "Nunito, sans-serif", color: "hsl(340 30% 58%)" }}
        >
          {tagline}
        </p>

        {/* Difficulty */}
        {difficulty !== undefined && (
          <div className="mb-3">
            <DifficultyStars level={difficulty} />
          </div>
        )}

        {/* View button */}
        <motion.div
          className="flex items-center gap-1.5 mt-auto"
          style={{
            color: "hsl(340 60% 60%)",
            fontFamily: "Nunito, sans-serif",
            fontSize: "0.8rem",
            fontWeight: 700,
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>See the recipe</span>
        </motion.div>
      </div>

      {/* Decorative corner */}
      <div
        className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-3xl opacity-20"
        style={{ background: "hsl(340 80% 75%)" }}
      />
    </motion.div>
  );
}
