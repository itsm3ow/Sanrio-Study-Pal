import { useState, useEffect } from "react";
import { Search, Heart, Star, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type NavbarProps = {
  search: string;
  onSearchChange: (v: string) => void;
  favCount: number;
  badgeCount: number;
};

const NAV_LINKS = [
  { label: "Main Dishes", href: "#languages", icon: "🍜" },
  { label: "Desserts", href: "#subjects", icon: "🧁" },
  { label: "Drinks", href: "#jobs", icon: "🧋" },
  { label: "Quiz", href: "#quiz", icon: "📝" },
  { label: "Badges", href: "#badges", icon: "🏅" },
];

export function Navbar({ search, onSearchChange, favCount, badgeCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "hsl(340 100% 98% / 0.95)" : "hsl(340 100% 98% / 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "2px solid hsl(340 60% 90%)" : "2px solid transparent",
        boxShadow: scrolled ? "0 4px 24px hsl(340 80% 75% / 0.15)" : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 shrink-0 group"
          data-testid="nav-logo"
        >
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ☕
          </motion.span>
          <span
            className="text-xl font-bold hidden sm:block"
            style={{ fontFamily: "Pacifico, cursive", color: "hsl(340 70% 60%)" }}
          >
            Kawaii Code Café
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
              style={{
                color: "hsl(340 50% 55%)",
                fontFamily: "Nunito, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "hsl(340 80% 93%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
              data-testid={`nav-link-${link.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <span>{link.icon}</span>
              {link.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 flex-1 max-w-xs">
          <div
            className="flex items-center gap-2 flex-1 px-3 py-1.5 rounded-full"
            style={{ background: "hsl(340 60% 93%)", border: "1.5px solid hsl(340 50% 87%)" }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: "hsl(340 60% 70%)" }} />
            <input
              type="search"
              placeholder="Search menu..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: "hsl(340 30% 40%)", fontFamily: "Nunito, sans-serif" }}
              data-testid="input-search"
            />
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => scrollTo("#favorites")}
            className="relative p-2 rounded-full transition-all hover:scale-110"
            style={{ background: "hsl(340 80% 93%)" }}
            data-testid="button-favorites"
            title="Favorites"
          >
            <Heart className="w-4 h-4" style={{ color: "hsl(340 80% 65%)" }} />
            {favCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                style={{ background: "hsl(340 80% 65%)" }}
              >
                {favCount}
              </motion.span>
            )}
          </button>

          <button
            onClick={() => scrollTo("#badges")}
            className="relative p-2 rounded-full transition-all hover:scale-110"
            style={{ background: "hsl(270 60% 93%)" }}
            data-testid="button-badges"
            title="Badges"
          >
            <Star className="w-4 h-4" style={{ color: "hsl(270 60% 65%)" }} />
            {badgeCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                style={{ background: "hsl(270 60% 65%)" }}
              >
                {badgeCount}
              </motion.span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full"
            style={{ background: "hsl(210 60% 93%)" }}
            data-testid="button-mobile-menu"
          >
            <BookOpen className="w-4 h-4" style={{ color: "hsl(210 60% 55%)" }} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden px-4 pb-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold text-left"
                style={{
                  background: "hsl(340 80% 95%)",
                  color: "hsl(340 50% 55%)",
                  fontFamily: "Nunito, sans-serif",
                }}
                data-testid={`mobile-nav-link-${link.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <span>{link.icon}</span>
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
