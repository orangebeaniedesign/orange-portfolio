import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AutoAspectImage from "../components/AutoAspectImage";
import { normalizeProjectCategory } from "../lib/projectCategories";
import { useProject, useProjects } from "../hooks/usePortfolioData";

interface ProjectPageProps {
  projectId: string;
  onBack: () => void;
  onProjectClick: (id: string) => void;
  onContact?: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectPage({
  projectId,
  onBack,
  onProjectClick,
}: ProjectPageProps) {
  const { project, loading, error } = useProject(projectId);
  const { projects } = useProjects();

  const nextProject = useMemo(() => {
    const currentIndex = projects.findIndex((p) => p.id === projectId);
    if (currentIndex >= 0 && currentIndex < projects.length - 1) {
      return projects[currentIndex + 1];
    }
    return null;
  }, [projects, projectId]);

  if (loading) return <LoadingState />;
  if (error || !project) return <ErrorState onBack={onBack} />;

  const galleryImages = getGalleryImages(project.images, project.image_url);

  return (
    <article className="min-h-screen bg-[#F4E8CF] text-[#1847B7]">
      <BackBar onBack={onBack} />

      <ProjectIntro
        title={project.title}
        description={project.description}
        year={project.year}
        client={project.client}
        role={project.role}
        category={normalizeProjectCategory(project.category)}
      />

      <OverviewSection
        title={project.title}
        description={project.description}
        content={project.content}
      />

      {galleryImages.length > 0 ? (
        <ProjectGallery images={galleryImages} title={project.title} />
      ) : null}

      <BottomNav
        next={nextProject}
        onBack={onBack}
        onProjectClick={onProjectClick}
      />
    </article>
  );
}

function BackBar({ onBack }: { onBack: () => void }) {
  return (
    <section className="px-4 pt-24 md:px-6 md:pt-28 lg:px-8 lg:pt-32">
      <div className="mx-auto max-w-[1660px]">
        <motion.button
          onClick={onBack}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#1847B7]/64 transition-opacity duration-300 hover:opacity-60"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#FF5A00]" />
          All work
        </motion.button>
      </div>
    </section>
  );
}

function ProjectIntro({
  title,
  description,
  year,
  client,
  role,
  category,
}: {
  title: string;
  description?: string | null;
  year?: string | number | null;
  client?: string | null;
  role?: string | null;
  category: string;
}) {
  const meta = [
    { label: "Client", value: client || "Orange Beanie" },
    { label: "Role", value: role || "Creative Direction" },
    { label: "Work", value: category || "Branding" },
    { label: "Year", value: year ? String(year) : "—", align: "right" as const },
  ];

  return (
    <section className="px-4 pb-10 pt-8 md:px-6 md:pb-12 lg:px-8 lg:pb-14">
      <div className="mx-auto max-w-[1660px]">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease }}
          className="max-w-[10ch] text-[clamp(42px,5.2vw,72px)] font-semibold leading-[0.94] tracking-[-0.07em]"
          style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.08, ease }}
          className="mt-6 border-t border-[#1847B7] pt-3 md:mt-8 md:pt-4"
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-[1.3fr_1.3fr_1fr_160px] md:gap-x-8">
            <MetaCell key={meta[0].label} label={meta[0].label} value={meta[0].value} />
            <MetaCell key={meta[1].label} label={meta[1].label} value={meta[1].value} />
            <MetaCell key={meta[2].label} label={meta[2].label} value={meta[2].value} />
            <MetaCell
              key={meta[3].label}
              label={meta[3].label}
              value={meta[3].value}
              align="right"
            />
          </div>
        </motion.div>

        {description ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.14, ease }}
            className="site-subtitle-type mt-6 max-w-[40ch] text-[#1847B7]/76"
          >
            {description}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}

function MetaCell({
  label,
  value,
  align = "left",
}: {
  label: string;
  value: string;
  align?: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "md:text-right" : undefined}>
      <div className="mb-1.5 text-[9px] uppercase tracking-[0.16em] text-[#1847B7]/52">
        {label}
      </div>
      <div className="text-[11px] uppercase tracking-[0.14em] text-[#1847B7]/78">
        {value}
      </div>
    </div>
  );
}

function OverviewSection({
  title,
  description,
  content,
}: {
  title: string;
  description?: string | null;
  content?: string | null;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="px-4 pb-14 md:px-6 md:pb-18 lg:px-8 lg:pb-20">
      <div className="mx-auto max-w-[1660px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.68, ease }}
          className="grid grid-cols-1 gap-y-8 md:grid-cols-[0.9fr_1fr_1fr_1fr] md:gap-x-8"
        >
          <div>
            <h2
              className="site-title-type"
            >
              Project
              <br />
              overview
            </h2>
          </div>

          <OverviewCopy>
            {description || `A fresh visual system for ${title.toLowerCase()}.`}
          </OverviewCopy>

          <OverviewCopy>
            {content
              ? trimText(content, 180)
              : `${title} is a restaurant and brand world shaped through typography, image, and tactile graphic details.`}
          </OverviewCopy>

          <OverviewCopy>
            The result is a cleaner, more editorial project page where the images do more of the talking.
          </OverviewCopy>
        </motion.div>
      </div>
    </section>
  );
}

function OverviewCopy({ children }: { children: React.ReactNode }) {
  return <p className="site-text-type max-w-[28ch] text-[#1847B7]/74">{children}</p>;
}

function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="px-4 pb-18 md:px-6 md:pb-22 lg:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-[1660px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {images.map((src, index) => (
          <motion.div
            key={`${src}-${index}`}
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.2), ease }}
          >
            <AutoAspectImage
              src={src}
              alt={`${title} ${index + 1}`}
              radius={0}
              animateIn={isInView}
              className="bg-transparent"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BottomNav({
  next,
  onBack,
  onProjectClick,
}: {
  next: { id: string; title: string } | null;
  onBack: () => void;
  onProjectClick: (id: string) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="border-t border-[#1847B7] px-4 py-18 md:px-6 md:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1660px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="grid grid-cols-1 gap-y-10 md:grid-cols-[1fr_auto] md:items-end md:gap-x-10"
        >
          <div>
            <div className="mb-3 text-[9px] uppercase tracking-[0.16em] text-[#1847B7]/46">
              {next ? "Next Project" : "Return"}
            </div>

            <button
              onClick={() => (next ? onProjectClick(next.id) : onBack())}
              className="group text-left"
            >
              <h2
                className="text-[clamp(42px,6vw,78px)] font-semibold leading-[0.9] tracking-[-0.07em] transition-opacity duration-300 group-hover:opacity-60"
                style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}
              >
                {next ? next.title : "Back to Work"}
              </h2>
            </button>
          </div>

          <button
            type="button"
            onClick={() => (next ? onProjectClick(next.id) : onBack())}
            aria-label={next ? `Open ${next.title}` : "Back to work"}
            className="inline-flex h-16 w-16 items-center justify-center self-start bg-[#1847B7] text-white transition-transform duration-300 hover:translate-x-[2px] md:h-[4.5rem] md:w-[4.5rem] md:self-end"
          >
            <ArrowRight className="h-7 w-7" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4E8CF]">
      <div className="h-8 w-8 animate-spin rounded-full border border-[#1847B7] border-t-[#FF5A00]" />
    </div>
  );
}

function ErrorState({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4E8CF] px-5">
      <div className="max-w-[520px] text-left">
        <div className="mb-4 text-[10px] uppercase tracking-[0.14em] text-[#1847B7]/46">
          Error
        </div>
        <h1
          className="text-[clamp(32px,6vw,64px)] font-semibold leading-[0.94] tracking-[-0.06em]"
          style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}
        >
          Project not found.
        </h1>
        <p className="site-text-type mt-4 max-w-[32ch] text-[#1847B7]/66">
          This project may have been removed, renamed, or the link is no longer valid.
        </p>
        <button
          onClick={onBack}
          className="mt-8 inline-flex items-center gap-2 text-[13px] underline underline-offset-[0.18em] transition-opacity duration-300 hover:opacity-60"
        >
          <ArrowLeft className="h-4 w-4 text-[#FF5A00]" />
          Back to work
        </button>
      </div>
    </div>
  );
}

function getGalleryImages(images: string[] | null | undefined, fallbackImage?: string | null) {
  const entries = Array.isArray(images) ? images.filter(Boolean) : [];
  const unique = [...new Set(entries)];

  if (unique.length > 0) return unique;
  return fallbackImage ? [fallbackImage] : [];
}

function trimText(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}…`;
}
