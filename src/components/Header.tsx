import { motion } from "framer-motion";
import type { PageType } from "../App";

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType, projectId?: string) => void;
}

const navItems = [
  { number: "01", label: "Home", page: "home" as const, sectionId: "top" },
  { number: "02", label: "About", page: "home" as const, sectionId: "about" },
  { number: "03", label: "Work", page: "work" as const },
  { number: "04", label: "Contact", page: "home" as const, sectionId: "contact" },
];
export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const scrollToSection = (sectionId?: string) => {
    if (sectionId === "top") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    if (!sectionId) return;

    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavigation = (page: PageType, sectionId?: string) => {
    if (page === "work") {
      onNavigate("work");
      return;
    }

    if (currentPage === "home") {
      scrollToSection(sectionId);
      return;
    }

    onNavigate("home");
    window.setTimeout(() => scrollToSection(sectionId), 400);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-transparent px-5 py-5 md:px-8 md:py-6 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        <nav className="flex items-center justify-between gap-6 md:gap-10">
          {navItems.map((item, index) => (
            <motion.button
              key={item.label}
              onClick={() => handleNavigation(item.page, item.sectionId)}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="home-nav-type font-medium text-[#1847B7] transition-opacity duration-300 hover:opacity-60"
            >
              <span className="font-semibold">{item.number}</span>
              <span className="mx-[2px]">/</span>
              {item.label}
            </motion.button>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
