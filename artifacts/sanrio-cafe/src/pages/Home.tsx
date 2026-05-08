import { useState, useCallback } from "react";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { MenuSection } from "@/components/MenuSection";
import { QuizSection } from "@/components/QuizSection";
import { Badges } from "@/components/Badges";
import { Favorites } from "@/components/Favorites";
import { Footer } from "@/components/Footer";
import { useProgress } from "@/hooks/use-progress";
import { languages } from "@/data/languages";
import { subjects } from "@/data/subjects";
import { jobs } from "@/data/jobs";

export function Home() {
  const [search, setSearch] = useState("");
  const {
    state,
    markViewed,
    toggleFavorite,
    recordQuiz,
    isViewed,
    isFavorite,
    getEarnedBadges,
    progressPercent,
    newBadge,
    clearNewBadge,
    ALL_BADGES,
  } = useProgress();

  const handleView = useCallback(
    (category: "language" | "subject" | "job") => (id: string) => markViewed(category, id),
    [markViewed]
  );

  const handleFavorite = useCallback((id: string) => toggleFavorite(id), [toggleFavorite]);

  return (
    <div className="min-h-screen">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        favCount={state.favorites.length}
        badgeCount={getEarnedBadges().length}
      />

      <Hero />

      {state.favorites.length > 0 && (
        <Favorites favorites={state.favorites} onRemove={handleFavorite} />
      )}

      <MenuSection
        id="languages"
        sectionType="language"
        title="Main Dishes"
        subtitle="Programming Languages — the core recipes of the digital world. Click any dish to see the full recipe!"
        emoji="🍜"
        decorColor="hsl(340 80% 75%)"
        items={languages}
        search={search}
        isViewed={(id) => isViewed("language", id)}
        isFavorite={isFavorite}
        onView={handleView("language")}
        onFavorite={handleFavorite}
        progressPercent={progressPercent("language")}
      />

      <MenuSection
        id="subjects"
        sectionType="subject"
        title="Desserts"
        subtitle="IT Subjects — the sweet knowledge that rounds out every developer's education!"
        emoji="🧁"
        decorColor="hsl(270 60% 72%)"
        items={subjects}
        search={search}
        isViewed={(id) => isViewed("subject", id)}
        isFavorite={isFavorite}
        onView={handleView("subject")}
        onFavorite={handleFavorite}
        progressPercent={progressPercent("subject")}
      />

      <MenuSection
        id="jobs"
        sectionType="job"
        title="Drinks"
        subtitle="IT Careers — refreshing sips of your future! Explore what each role looks like."
        emoji="🧋"
        decorColor="hsl(210 70% 68%)"
        items={jobs}
        search={search}
        isViewed={(id) => isViewed("job", id)}
        isFavorite={isFavorite}
        onView={handleView("job")}
        onFavorite={handleFavorite}
        progressPercent={progressPercent("job")}
      />

      <QuizSection
        onComplete={recordQuiz}
        previousScore={state.quizCompleted ? state.quizScore : undefined}
      />

      <Badges
        earnedBadges={getEarnedBadges()}
        allBadges={ALL_BADGES}
        newBadge={newBadge}
        onClearNewBadge={clearNewBadge}
      />

      <Footer />
    </div>
  );
}
