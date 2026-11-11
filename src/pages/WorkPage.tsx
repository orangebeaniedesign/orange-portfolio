import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  getCategoryFilterValues,
  normalizeProjectCategory,
  type ProjectCategory as CanonicalProjectCategory,
} from "../lib/projectCategories";
import { Project, useProjects } from "../hooks/usePortfolioData";

type Filter = "all" | CanonicalProjectCategory;

interface WorkPageProps {
  onProjectClick: (id: string) => void;
  onContact: () => void;
}

const filters: { label: string; value: Filter; mapsTo?: string[] }[] = [
  { label: "View All", value: "all" },
  ...PROJECT_CATEGORIES.map((category) => ({
    label: category,
    value: category,
    mapsTo: getCategoryFilterValues(category),
  })),
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function WorkPage({ onProjectClick, onContact }: WorkPageProps) {
  const [active, setActive] = useState<Filter>("all");
  const activeMapping = filters.find((f) => f.value === active)?.mapsTo;
  const { projects, loading } = useProjects(active === "all" ? undefined : activeMapping);

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      const ay = Number(a.year ?? 0);
      const by = Number(b.year ?? 0);
      return by - ay;
    });
  }, [projects]);

  return (
    <article className="min-h-screen bg-[#F4E8CF] text-[#1847B7]">
      <HeroSection />
      <FilterBar active={active} onChange={setActive} />

      <section className="px-5 pb-16 md:px-8 md:pb-24 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-[1600px]">
          {loading ? (
            <WorkSkeleton />
          ) : sortedProjects.length === 0 ? (
            <EmptyState />
          ) : (
            <ProjectIndex projects={sortedProjects} onProjectClick={onProjectClick} />
          )}
        </div>
      </section>

      <CTASection onContact={onContact} />
    </article>
  );
}

function HeroSection() {
  return (
    <section className="px-5 pb-10 pt-32 md:px-8 md:pb-14 md:pt-40 lg:px-10 lg:pb-16 lg:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease }}
          className="grid grid-cols-12 gap-y-8 md:gap-x-8"
        >
          <div className="col-span-12">
            <h1
              className="site-title-type max-w-[8.5ch]"
            >
              Selected
              <br />
              work.
            </h1>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-7 lg:col-span-3 lg:col-start-9">
            <p className="site-text-type text-[#1847B7]/72">
              A tighter list of projects across identity, digital design,
              photography, motion, and visual experiments. Less showroom,
              more index.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FilterBar({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (f: Filter) => void;
}) {
  return (
    <section className="px-5 pb-10 md:px-8 md:pb-12 lg:px-10 lg:pb-14">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-[#1847B7] pb-5">
          {filters.map((filter) => {
            const isActive = active === filter.value;

            return (
              <button
                key={filter.value}
                onClick={() => onChange(filter.value)}
                className="inline-flex items-center text-[11px] uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-60"
                style={{ opacity: isActive ? 1 : 0.58 }}
              >
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectIndex({
  projects,
  onProjectClick,
}: {
  projects: Project[];
  onProjectClick: (id: string) => void;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={projects.map((p) => p.id).join(",")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {projects.map((project, index) => (
          <ProjectLine
            key={project.id}
            project={project}
            index={index}
            onClick={() => onProjectClick(project.id)}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectLine({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const category =
    typeof project.category === "string" && project.category.trim().length > 0
      ? normalizeProjectCategory(project.category)
      : "project";

  const year =
    project.year !== null && project.year !== undefined && String(project.year).trim() !== ""
      ? String(project.year)
      : "—";

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.72, delay: index * 0.04, ease }}
      onClick={onClick}
      className="relative grid w-full grid-cols-1 gap-y-4 py-6 text-left md:grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)_110px] md:items-start md:gap-x-5 md:py-8"
      data-cursor="view"
    >
      {index > 0 ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 border-t border-[#1847B7]"
        />
      ) : null}
      <div>
        <h2 className="text-[clamp(30px,4.6vw,68px)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#1847B7]">
          {project.title}
        </h2>

        {project.description ? (
          <p className="site-text-type mt-3 max-w-[46ch] text-[#1847B7]/66">
            {project.description}
          </p>
        ) : null}
      </div>

      <div className="pt-1 text-[11px] uppercase tracking-[0.14em] text-[#1847B7]/58 md:pt-2">
        <span>{category}</span>
      </div>

      <div className="flex items-center justify-between gap-4 pt-1 text-[11px] uppercase tracking-[0.14em] text-[#1847B7]/58 md:justify-end md:pt-2">
        <span>{year}</span>
        <ArrowUpRight className="h-4 w-4 text-[#FF5A00]" />
      </div>
    </motion.button>
  );
}

function WorkSkeleton() {
  return (
    <div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="relative grid grid-cols-1 gap-y-4 py-6 md:grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)_110px] md:items-start md:gap-x-5 md:py-8"
        >
          {i > 0 ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 border-t border-[#1847B7]"
            />
          ) : null}
          <div>
            <div className="h-10 w-[60%] animate-pulse bg-[#1847B7]/8 md:h-12" />
            <div className="mt-3 h-4 w-[70%] animate-pulse bg-[#1847B7]/8" />
          </div>
          <div className="h-3 w-[70%] animate-pulse bg-[#1847B7]/8 md:mt-2" />
          <div className="h-3 w-12 animate-pulse bg-[#1847B7]/8 md:ml-auto md:mt-2" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-24 text-left md:py-32">
      <div className="text-[11px] uppercase tracking-[0.16em] text-[#1847B7]/50">
        03/Work
      </div>
      <h2 className="site-title-type mt-4">
        No projects here yet.
      </h2>
      <p className="site-text-type mt-4 max-w-[32ch] text-[#1847B7]/66">
        Try another filter, or add a few projects to start building the index.
      </p>
    </div>
  );
}

function CTASection({ onContact }: { onContact: () => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      ref={ref}
      className="border-t border-[#1847B7] px-5 py-16 md:px-8 md:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="grid grid-cols-12 gap-y-8 md:gap-x-8"
        >
          <div className="col-span-12 md:col-span-8">
            <h2
              className="site-title-type max-w-[10ch]"
            >
              Want to build
              <br />
              something fun?
            </h2>
          </div>

          <div className="col-span-12 md:col-span-4 md:pt-3">
            <p className="site-text-type max-w-[28ch] text-[#1847B7]/68">
              If you’ve got a brand, digital product, campaign, or visual idea
              that needs shape and personality, let’s talk.
            </p>

            <button
              onClick={onContact}
              className="mt-8 inline-flex items-center gap-2 text-[13px] underline underline-offset-[0.18em] transition-opacity duration-300 hover:opacity-60"
            >
              Back to landing
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A00]" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
