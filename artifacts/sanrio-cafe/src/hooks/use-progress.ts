import { useState, useEffect, useCallback } from "react";

export type Badge = {
  id: string;
  name: string;
  description: string;
  emoji: string;
};

const ALL_BADGES: Badge[] = [
  { id: "first-bite", name: "First Bite", description: "Explored your first menu item!", emoji: "🌸" },
  { id: "chef-apprentice", name: "Chef's Apprentice", description: "Explored 5 programming languages", emoji: "👨‍🍳" },
  { id: "master-chef", name: "Master Chef", description: "Explored all 10 programming languages!", emoji: "⭐" },
  { id: "sweet-tooth", name: "Sweet Tooth", description: "Explored 5 IT subjects", emoji: "🧁" },
  { id: "sugar-rush", name: "Sugar Rush", description: "Explored all 10 IT subjects!", emoji: "🍰" },
  { id: "thirsty-scholar", name: "Thirsty Scholar", description: "Explored 5 IT jobs", emoji: "🧋" },
  { id: "cafe-regular", name: "Café Regular", description: "Explored all 10 IT jobs!", emoji: "☕" },
  { id: "cafe-graduate", name: "Café Graduate", description: "Completed all 3 menu sections!", emoji: "🎓" },
  { id: "quiz-starter", name: "Quiz Starter", description: "Attempted the mini quiz!", emoji: "📝" },
  { id: "quiz-champion", name: "Quiz Champion", description: "Scored 80%+ on the quiz!", emoji: "🏆" },
];

const STORAGE_KEY = "kawaii-cafe-progress";

type ProgressState = {
  viewedLanguages: string[];
  viewedSubjects: string[];
  viewedJobs: string[];
  favorites: string[];
  badges: string[];
  quizCompleted: boolean;
  quizScore: number;
};

const DEFAULT_STATE: ProgressState = {
  viewedLanguages: [],
  viewedSubjects: [],
  viewedJobs: [],
  favorites: [],
  badges: [],
  quizCompleted: false,
  quizScore: 0,
};

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_STATE;
}

function saveState(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [newBadge, setNewBadge] = useState<Badge | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  const update = useCallback((updater: (prev: ProgressState) => ProgressState) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  const checkAndAwardBadges = useCallback((next: ProgressState): ProgressState => {
    const earned = [...next.badges];
    let latestBadge: Badge | null = null;

    function award(id: string) {
      if (!earned.includes(id)) {
        earned.push(id);
        latestBadge = ALL_BADGES.find((b) => b.id === id) ?? null;
      }
    }

    const totalViewed =
      next.viewedLanguages.length + next.viewedSubjects.length + next.viewedJobs.length;
    if (totalViewed >= 1) award("first-bite");
    if (next.viewedLanguages.length >= 5) award("chef-apprentice");
    if (next.viewedLanguages.length >= 10) award("master-chef");
    if (next.viewedSubjects.length >= 5) award("sweet-tooth");
    if (next.viewedSubjects.length >= 10) award("sugar-rush");
    if (next.viewedJobs.length >= 5) award("thirsty-scholar");
    if (next.viewedJobs.length >= 10) award("cafe-regular");
    if (next.viewedLanguages.length >= 10 && next.viewedSubjects.length >= 10 && next.viewedJobs.length >= 10)
      award("cafe-graduate");
    if (next.quizCompleted) award("quiz-starter");
    if (next.quizCompleted && next.quizScore >= 80) award("quiz-champion");

    if (latestBadge) setNewBadge(latestBadge);

    return { ...next, badges: earned };
  }, []);

  const markViewed = useCallback(
    (category: "language" | "subject" | "job", id: string) => {
      update((prev) => {
        let next = { ...prev };
        if (category === "language" && !prev.viewedLanguages.includes(id)) {
          next = { ...next, viewedLanguages: [...prev.viewedLanguages, id] };
        } else if (category === "subject" && !prev.viewedSubjects.includes(id)) {
          next = { ...next, viewedSubjects: [...prev.viewedSubjects, id] };
        } else if (category === "job" && !prev.viewedJobs.includes(id)) {
          next = { ...next, viewedJobs: [...prev.viewedJobs, id] };
        }
        return checkAndAwardBadges(next);
      });
    },
    [update, checkAndAwardBadges]
  );

  const toggleFavorite = useCallback(
    (itemId: string) => {
      update((prev) => {
        const isFav = prev.favorites.includes(itemId);
        return {
          ...prev,
          favorites: isFav ? prev.favorites.filter((f) => f !== itemId) : [...prev.favorites, itemId],
        };
      });
    },
    [update]
  );

  const recordQuiz = useCallback(
    (score: number) => {
      update((prev) => {
        const next = { ...prev, quizCompleted: true, quizScore: score };
        return checkAndAwardBadges(next);
      });
    },
    [update, checkAndAwardBadges]
  );

  const clearNewBadge = useCallback(() => setNewBadge(null), []);

  const isViewed = (category: "language" | "subject" | "job", id: string) => {
    if (category === "language") return state.viewedLanguages.includes(id);
    if (category === "subject") return state.viewedSubjects.includes(id);
    return state.viewedJobs.includes(id);
  };

  const isFavorite = (id: string) => state.favorites.includes(id);

  const hasBadge = (id: string) => state.badges.includes(id);

  const getEarnedBadges = () => ALL_BADGES.filter((b) => state.badges.includes(b.id));

  const progressPercent = (category: "language" | "subject" | "job") => {
    if (category === "language") return Math.round((state.viewedLanguages.length / 10) * 100);
    if (category === "subject") return Math.round((state.viewedSubjects.length / 10) * 100);
    return Math.round((state.viewedJobs.length / 10) * 100);
  };

  return {
    state,
    markViewed,
    toggleFavorite,
    recordQuiz,
    isViewed,
    isFavorite,
    hasBadge,
    getEarnedBadges,
    progressPercent,
    newBadge,
    clearNewBadge,
    ALL_BADGES,
  };
}
