import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { PageType } from "../App";

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;
export default function Footer({ onNavigate }: FooterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <footer ref={ref} className="bg-[#1847B7] text-white">
      <div className="px-5 py-8 md:px-8 md:py-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="mx-auto max-w-[1680px]"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-1 md:gap-1.5">
              <a
                href="https://www.instagram.com/imtheorangebeanie/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-[2.45rem] w-[2.45rem] items-center justify-center transition-opacity hover:opacity-70 md:h-[2.7rem] md:w-[2.7rem]"
              >
                <img
                  src="/Instagram.webp"
                  alt="Instagram"
                  className="h-[1.9rem] w-[1.9rem] object-contain md:h-[2.1rem] md:w-[2.1rem]"
                />
              </a>

              <a
                href="https://www.behance.net/claudianbrito"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="flex h-[2.45rem] w-[2.45rem] items-center justify-center transition-opacity hover:opacity-70 md:h-[2.7rem] md:w-[2.7rem]"
              >
                <img
                  src="/Behance.webp"
                  alt="Behance"
                  className="h-[1.9rem] w-[1.9rem] object-contain md:h-[2.1rem] md:w-[2.1rem]"
                />
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-[2.45rem] w-[2.45rem] items-center justify-center transition-opacity hover:opacity-70 md:h-[2.7rem] md:w-[2.7rem]"
              >
                <img
                  src="/Linkedin.webp"
                  alt="LinkedIn"
                  className="h-[1.9rem] w-[1.9rem] object-contain md:h-[2.1rem] md:w-[2.1rem]"
                />
              </a>
            </div>

            <button
              onClick={() => onNavigate("home")}
              className="flex items-center justify-center self-start md:self-auto"
              aria-label="Go to home"
            >
              <img
                src="/orange-beanie-mark.webp"
                alt="Orange Beanie mark"
                className="h-[4.2rem] w-[3.4rem] object-contain md:h-[4.8rem] md:w-[3.8rem]"
              />
            </button>
          </div>

          <div className="mt-8 border-t border-white pt-4">
            <div className="home-meta-type flex flex-col gap-3 text-white/90 md:flex-row md:items-center md:justify-between">
              <span>© 2026 Orange Beanie Design</span>
              <span>Design / Motion / Photography</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
