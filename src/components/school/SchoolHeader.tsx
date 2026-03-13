import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Школа", href: "#about" },
  { label: "Програми", href: "#programs" },
  { label: "Переваги", href: "#features" },
  { label: "Вартість", href: "#pricing" },
  { label: "Про нас", href: "#about-us" },
];

export const SchoolHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      {/* Top banner */}
      <div className="bg-stats-gradient text-center py-2 px-4">
        <p className="text-sm font-medium text-primary-foreground">
          🎓 Набір на 2025/2026 навчальний рік відкритий!{" "}
          <span className="font-bold underline underline-offset-2 cursor-pointer">Дізнатись більше</span>
        </p>
      </div>

      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-heading font-black text-xl">S</span>
          </div>
          <div>
            <span className="font-heading font-bold text-lg leading-tight block">
              Ліщинська гімназія
            </span>
            <span className="text-xs text-muted-foreground">
              Станишівської сільської ради
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-xl hover:bg-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="hero-outline" size="default">
            Демо доступ
          </Button>
          <Button variant="hero" size="default">
            Увійти
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl hover:bg-accent transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card"
          >
            <nav className="container py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-3 text-sm font-medium rounded-xl hover:bg-accent transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-border">
                <Button variant="hero-outline" size="default" className="w-full">
                  Демо доступ
                </Button>
                <Button variant="hero" size="default" className="w-full">
                  Увійти
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
