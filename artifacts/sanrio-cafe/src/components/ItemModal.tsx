import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Briefcase, Code, BookOpen, Zap, ChevronRight } from "lucide-react";
import { ProgrammingLanguage } from "@/data/languages";
import { ITSubject } from "@/data/subjects";
import { ITJob } from "@/data/jobs";

type ModalItem =
  | { type: "language"; data: ProgrammingLanguage }
  | { type: "subject"; data: ITSubject }
  | { type: "job"; data: ITJob };

type ItemModalProps = {
  item: ModalItem | null;
  onClose: () => void;
};

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2.5">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "hsl(340 80% 92%)" }}
        >
          {icon}
        </div>
        <h4
          className="font-bold text-base"
          style={{ color: "hsl(340 50% 45%)", fontFamily: "Nunito, sans-serif" }}
        >
          {title}
        </h4>
      </div>
      {children}
    </div>
  );
}

function TagList({ items, color = "hsl(340 80% 93%)", textColor = "hsl(340 60% 55%)" }: { items: string[]; color?: string; textColor?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: color, color: textColor, fontFamily: "Nunito, sans-serif" }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function BulletList({ items, color = "hsl(340 70% 72%)" }: { items: string[]; color?: string }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <ChevronRight className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color }} />
          <span
            className="text-sm"
            style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.5" }}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function DifficultyBar({ level }: { level: number }) {
  const labels = ["", "Beginner", "Easy", "Intermediate", "Advanced", "Expert"];
  const colors = ["", "hsl(150 60% 65%)", "hsl(150 50% 55%)", "hsl(40 90% 60%)", "hsl(20 80% 60%)", "hsl(0 70% 60%)"];
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="w-8 h-3 rounded-full transition-all"
            style={{
              background: i <= level ? colors[level] : "hsl(340 30% 91%)",
            }}
          />
        ))}
      </div>
      <span
        className="text-sm font-bold"
        style={{ color: colors[level], fontFamily: "Nunito, sans-serif" }}
      >
        {labels[level]}
      </span>
    </div>
  );
}

function LanguageContent({ data }: { data: ProgrammingLanguage }) {
  return (
    <>
      <Section title="Description" icon={<BookOpen className="w-3.5 h-3.5" style={{ color: "hsl(340 70% 60%)" }} />}>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif" }}>
          {data.description}
        </p>
      </Section>

      <Section title="Difficulty Level" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <DifficultyBar level={data.difficulty} />
      </Section>

      <Section title="Main Uses" icon={<Zap className="w-3.5 h-3.5" style={{ color: "hsl(270 60% 65%)" }} />}>
        <TagList items={data.mainUses} color="hsl(270 50% 93%)" textColor="hsl(270 60% 55%)" />
      </Section>

      <Section title="Key Advantages" icon={<ChevronRight className="w-3.5 h-3.5" style={{ color: "hsl(150 60% 50%)" }} />}>
        <BulletList items={data.advantages} color="hsl(150 60% 55%)" />
      </Section>

      <Section title="Frameworks & Tools" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(210 70% 60%)" }} />}>
        <TagList items={data.frameworks} color="hsl(210 70% 92%)" textColor="hsl(210 70% 45%)" />
      </Section>

      <Section title="Career Opportunities" icon={<Briefcase className="w-3.5 h-3.5" style={{ color: "hsl(340 70% 60%)" }} />}>
        <TagList items={data.careerOpportunities} color="hsl(340 80% 93%)" textColor="hsl(340 60% 55%)" />
      </Section>

      <Section title="Code Snippet" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(340 60% 60%)" }} />}>
        <pre
          className="rounded-2xl p-4 text-xs overflow-x-auto leading-relaxed"
          style={{
            background: "hsl(270 30% 96%)",
            border: "1.5px solid hsl(270 30% 88%)",
            color: "hsl(270 50% 35%)",
            fontFamily: "Menlo, Monaco, Consolas, monospace",
          }}
        >
          <code>{data.codeSnippet}</code>
        </pre>
      </Section>

      <Section title="Best Projects to Build" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <BulletList items={data.bestProjects} color="hsl(40 90% 55%)" />
      </Section>
    </>
  );
}

function SubjectContent({ data }: { data: ITSubject }) {
  return (
    <>
      <Section title="What Is It?" icon={<BookOpen className="w-3.5 h-3.5" style={{ color: "hsl(340 70% 60%)" }} />}>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif" }}>
          {data.description}
        </p>
      </Section>

      <Section title="Why It Matters" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif" }}>
          {data.whyImportant}
        </p>
      </Section>

      <Section title="Real-World Uses" icon={<Zap className="w-3.5 h-3.5" style={{ color: "hsl(270 60% 65%)" }} />}>
        <BulletList items={data.realWorldUses} color="hsl(270 60% 65%)" />
      </Section>

      <Section title="Skills You'll Learn" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(150 60% 50%)" }} />}>
        <TagList items={data.skillsLearned} color="hsl(150 50% 90%)" textColor="hsl(150 50% 35%)" />
      </Section>

      <Section title="Recommended Tools" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(210 70% 60%)" }} />}>
        <TagList items={data.recommendedTools} color="hsl(210 70% 92%)" textColor="hsl(210 70% 45%)" />
      </Section>

      <Section title="Career Paths" icon={<Briefcase className="w-3.5 h-3.5" style={{ color: "hsl(340 70% 60%)" }} />}>
        <TagList items={data.careerPaths} color="hsl(340 80% 93%)" textColor="hsl(340 60% 55%)" />
      </Section>

      <Section title="Study Tips for Beginners" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <BulletList items={data.studyTips} color="hsl(340 70% 70%)" />
      </Section>
    </>
  );
}

function JobContent({ data }: { data: ITJob }) {
  return (
    <>
      <Section title="Job Description" icon={<BookOpen className="w-3.5 h-3.5" style={{ color: "hsl(340 70% 60%)" }} />}>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif" }}>
          {data.description}
        </p>
      </Section>

      <Section title="Average Salary" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl"
          style={{ background: "hsl(150 60% 90%)", border: "1.5px solid hsl(150 50% 80%)" }}
        >
          <span className="text-xl">💰</span>
          <span
            className="font-bold text-lg"
            style={{ color: "hsl(150 50% 35%)", fontFamily: "Nunito, sans-serif" }}
          >
            ${data.salaryRange.min.toLocaleString()} – ${data.salaryRange.max.toLocaleString()} {data.salaryRange.currency}/yr
          </span>
        </div>
      </Section>

      <Section title="Qualifications" icon={<Zap className="w-3.5 h-3.5" style={{ color: "hsl(270 60% 65%)" }} />}>
        <BulletList items={data.qualifications} color="hsl(270 60% 65%)" />
      </Section>

      <Section title="Technical Skills" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(210 70% 60%)" }} />}>
        <TagList items={data.technicalSkills} color="hsl(210 70% 92%)" textColor="hsl(210 70% 45%)" />
      </Section>

      <Section title="Soft Skills" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(150 60% 50%)" }} />}>
        <TagList items={data.softSkills} color="hsl(150 50% 90%)" textColor="hsl(150 50% 35%)" />
      </Section>

      <Section title="Tools Used" icon={<Code className="w-3.5 h-3.5" style={{ color: "hsl(340 60% 60%)" }} />}>
        <TagList items={data.tools} color="hsl(340 80% 93%)" textColor="hsl(340 60% 55%)" />
      </Section>

      <Section title="Helpful Certifications" icon={<Star className="w-3.5 h-3.5" style={{ color: "hsl(40 90% 55%)" }} />}>
        <BulletList items={data.certifications} color="hsl(40 90% 55%)" />
      </Section>

      <Section title="Beginner Roadmap" icon={<ChevronRight className="w-3.5 h-3.5" style={{ color: "hsl(270 60% 65%)" }} />}>
        <ol className="space-y-2">
          {data.beginnerRoadmap.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: "hsl(270 60% 85%)", color: "hsl(270 60% 40%)" }}
              >
                {i + 1}
              </div>
              <span
                className="text-sm pt-0.5"
                style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif", lineHeight: "1.5" }}
              >
                {step}
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Future Demand" icon={<Zap className="w-3.5 h-3.5" style={{ color: "hsl(150 60% 50%)" }} />}>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(340 15% 42%)", fontFamily: "Nunito, sans-serif" }}>
          {data.futureDemand}
        </p>
      </Section>
    </>
  );
}

export function ItemModal({ item, onClose }: ItemModalProps) {
  if (!item) return null;

  const name = item.data.name;
  const emoji = item.data.emoji;

  const accentGradient =
    item.type === "language"
      ? "linear-gradient(135deg, hsl(340 100% 97%), hsl(340 80% 93%))"
      : item.type === "subject"
      ? "linear-gradient(135deg, hsl(270 80% 97%), hsl(270 60% 93%))"
      : "linear-gradient(135deg, hsl(210 80% 97%), hsl(210 70% 93%))";

  const headerColor =
    item.type === "language"
      ? "hsl(340 70% 60%)"
      : item.type === "subject"
      ? "hsl(270 60% 55%)"
      : "hsl(210 70% 50%)";

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{ background: "hsl(340 50% 30% / 0.25)", backdropFilter: "blur(8px)" }}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[85vh] rounded-t-[2rem] sm:rounded-[2rem] overflow-hidden flex flex-col"
          style={{ background: "hsl(340 100% 99%)", boxShadow: "0 24px 80px hsl(340 80% 60% / 0.3)" }}
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="px-6 pt-6 pb-5 shrink-0"
            style={{ background: accentGradient, borderBottom: "2px solid hsl(340 50% 91%)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <motion.div
                  className="text-5xl select-none"
                  animate={{ rotate: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {emoji}
                </motion.div>
                <div>
                  <div
                    className="text-xs font-bold mb-1 uppercase tracking-wider"
                    style={{ color: headerColor, opacity: 0.7, fontFamily: "Nunito, sans-serif" }}
                  >
                    {item.type === "language" ? "Programming Language" : item.type === "subject" ? "IT Subject" : "IT Career"}
                  </div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ fontFamily: "Pacifico, cursive", color: headerColor }}
                  >
                    {name}
                  </h2>
                  {"tagline" in item.data && (
                    <p
                      className="text-sm mt-0.5"
                      style={{ color: headerColor, opacity: 0.75, fontFamily: "Nunito, sans-serif" }}
                    >
                      {item.data.tagline}
                    </p>
                  )}
                </div>
              </div>
              <button
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all hover:scale-110"
                style={{ background: "white", border: "2px solid hsl(340 50% 88%)" }}
                onClick={onClose}
                data-testid="button-close-modal"
              >
                <X className="w-4 h-4" style={{ color: "hsl(340 50% 55%)" }} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {item.type === "language" && <LanguageContent data={item.data} />}
            {item.type === "subject" && <SubjectContent data={item.data} />}
            {item.type === "job" && <JobContent data={item.data} />}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
