import { useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { normalizeProjectCategory } from "../lib/projectCategories";
import { Project, useProjects } from "../hooks/usePortfolioData";

interface HomePageProps {
  onViewWork: () => void;
  onProjectClick?: (id: string) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;
const blue = "#1847B7";
const cream = "#F4E8CF";
const orange = "#FF5A00";
const fallbackProjects: Project[] = [
  {
    id: "brand-identity-design",
    title: "Brand Identity Design",
    category: "Branding",
    image_url: "",
    year: "Year",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    category: "Motion Graphics",
    image_url: "",
    year: "Year",
  },
  {
    id: "editorial-design",
    title: "Editorial Design",
    category: "Editorial Design",
    image_url: "",
    year: "Year",
  },
];

const clientLogoAssets = {
  "La Boulangerie": {
    mode: "image",
    src: "/la boulangerie_logo.webp",
    className: "h-8 w-auto max-w-36 md:h-10 md:max-w-44",
  },
  "Native Amsterdam": {
    mode: "mask",
    src: "/logo-nativeamsterdam.svg",
    className: "h-8 w-40 md:h-10 md:w-48",
    color: "#111111",
  },
  Visilab: {
    mode: "mask",
    src: "/logo-visilab.svg",
    className: "h-8 w-20 md:h-10 md:w-24",
    color: "#111111",
  },
  "Aga Khan Foundation": {
    mode: "image",
    src: "/Aga-Khan-Foundation-logo.webp",
    className: "h-8 w-auto max-w-40 md:h-10 md:max-w-48",
  },
  Diversity: {
    mode: "image",
    src: "/LOGOAsset 1Diversity.webp",
    className: "h-8 w-auto max-w-36 md:h-10 md:max-w-44",
  },
  Todxs: {
    mode: "image",
    src: "/logo todxs.png",
    className: "h-8 w-8 md:h-10 md:w-10",
  },
} as const;

const extraClientBrands = ["Visilab", "Diversity", "Todxs"] as const;

export default function HomePage({
  onViewWork,
  onProjectClick,
}: HomePageProps) {
  const { projects } = useProjects();

  return (
    <article
      id="top"
      className="overflow-hidden bg-[var(--home-cream)] text-[var(--home-blue)]"
      style={
        {
          "--home-blue": blue,
          "--home-cream": cream,
          "--home-orange": orange,
        } as import("react").CSSProperties
      }
    >
      <HeroSection />
      <ClientLogoSliderSection projects={projects} />
      <AboutSection />
      <SelectedWorkSection
        projects={projects}
        onProjectClick={onProjectClick}
        onViewWork={onViewWork}
      />
      <ContactSection />
    </article>
  );
}

function HeroSection() {
  return (
    <section className="px-5 pb-10 pt-32 md:px-8 md:pb-14 md:pt-40 lg:px-12 lg:pb-18">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid items-end gap-y-8 lg:grid-cols-[minmax(290px,0.85fr)_minmax(460px,1.4fr)_minmax(160px,0.35fr)]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease }}
            className="order-2 lg:order-1 lg:self-end lg:pb-8"
          >
            <h1
              className="home-hero-type font-black"
            >
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: `2px ${blue}` }}
              >
                ORANGE
              </span>
              <span className="block text-[var(--home-blue)]">
                BEANIE
                <span className="ml-1 align-top text-[0.23em] leading-none">®</span>
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.08, ease }}
            className="order-1 flex justify-center lg:order-2"
          >
            <BeanieIllustration />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="order-3 flex items-end justify-start lg:justify-end lg:pb-10"
          >
            <div
              className="home-section-type text-[2.4rem] font-black tracking-[-0.05em] md:text-[3.2rem]"
            >
              <span className="mr-1 text-[0.7em] align-middle">®</span>2026
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BeanieIllustration() {
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();

  const handleClick = async () => {
    if (prefersReducedMotion) {
      await controls.start({
        scale: [1, 1.02, 1],
        transition: { duration: 0.28, ease },
      });
      return;
    }

    await controls.start({
      rotateZ: [-10, -14, -6, -10],
      rotateY: [0, -18, 14, 0],
      rotateX: [0, 10, -8, 0],
      y: [0, -8, -2, 0],
      scale: [1, 1.03, 0.985, 1],
      transition: {
        duration: 0.95,
        ease,
        times: [0, 0.32, 0.68, 1],
      },
    });
  };

  return (
    <div className="relative [perspective:1400px]">
      <motion.button
        type="button"
        onClick={handleClick}
        initial={{ rotateZ: -10, rotateX: 0, rotateY: 0, y: 0, scale: 1 }}
        animate={controls}
        whileHover={
          prefersReducedMotion
            ? { scale: 1.01 }
            : { rotateZ: -12, rotateY: -10, rotateX: 6, y: -4, scale: 1.02 }
        }
        transition={{ duration: 0.45, ease }}
        className="relative h-[260px] w-[310px] cursor-pointer bg-transparent outline-none md:h-[400px] md:w-[500px] lg:h-[500px] lg:w-[640px]"
        style={{ transformStyle: "preserve-3d" }}
        aria-label="Animate beanie"
      >
        <img
          src="/orange-beanie-hero.webp"
          alt="Orange beanie"
          className="h-full w-full object-contain select-none pointer-events-none drop-shadow-[0_26px_28px_rgba(0,0,0,0.18)]"
          draggable="false"
        />
      </motion.button>
    </div>
  );
}

function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section ref={ref} id="about" className="px-5 pt-10 pb-2 md:px-8 md:pt-16 md:pb-4 lg:px-12 lg:pt-20 lg:pb-6">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-y-10 pb-4 md:grid-cols-[minmax(240px,0.9fr)_minmax(230px,0.72fr)_minmax(380px,0.98fr)] md:gap-x-16 md:pb-6 lg:gap-x-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease }}
          >
            <h2
              className="site-title-type"
            >
              Playful
              <br />
              Sharp,
              <br />
              human.
            </h2>

            <div className="mt-24">
              <SectionMarker className="mt-28" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.08, ease }}
          >
            <p
              className="site-text-type max-w-[20ch]"
            >
              Orange Beanie comes from a personal moment that stuck -
              a strange,
              memorable detail that ended up feeling like the right name for a
              practice built on personality, instinct, and craft.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.16, ease }}
            className="justify-self-start md:justify-self-end"
          >
            <img
              src="/dscf2906.jpg"
              alt="Orange Beanie story"
              className="aspect-[0.78] w-full max-w-[450px] object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SelectedWorkSection({
  projects,
  onProjectClick,
  onViewWork,
}: {
  projects: Project[];
  onProjectClick?: (id: string) => void;
  onViewWork: () => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredPreview, setHoveredPreview] = useState<{
    project: Project;
    top: number;
  } | null>(null);

  const displayProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    const liveProjects = (featured.length ? featured : projects).slice(0, 3);
    return liveProjects.length ? liveProjects : fallbackProjects;
  }, [projects]);

  const handlePreviewEnter = (project: Project, event: MouseEvent<HTMLButtonElement>) => {
    if (window.innerWidth < 960 || !ref.current) return;

    const sectionRect = ref.current.getBoundingClientRect();
    const rowRect = event.currentTarget.getBoundingClientRect();

    setHoveredPreview({
      project,
      top: rowRect.top - sectionRect.top + rowRect.height / 2,
    });
  };

  return (
    <section
      ref={ref}
      className="px-5 pt-2 pb-12 md:px-8 md:pt-4 md:pb-16 lg:px-12 lg:pt-6 lg:pb-20"
      onMouseLeave={() => setHoveredPreview(null)}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="relative">
          <div className="mb-10 flex items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease }}
              className="site-title-type"
            >
              Selected work
            </motion.h2>

            <motion.button
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.12 }}
              onClick={onViewWork}
              className="home-label-type hidden underline underline-offset-[0.22em] md:block"
            >
              View all
            </motion.button>
          </div>

          <AnimatePresence>
            {hoveredPreview ? (
              <motion.div
                key={hoveredPreview.project.id}
                initial={{ opacity: 0, scale: 0.9, x: -18, y: "-46%" }}
                animate={{ opacity: 1, scale: 1, x: 0, y: "-50%" }}
                exit={{ opacity: 0, scale: 0.94, x: 10, y: "-48%" }}
                transition={{ duration: 0.3, ease }}
                className="pointer-events-none absolute left-[52%] top-0 z-20 hidden aspect-square w-[min(26vw,360px)] overflow-hidden border border-[var(--home-blue)] bg-[#FFF8EE] shadow-[0_12px_26px_rgba(24,71,183,0.08)] lg:block"
                style={{ top: hoveredPreview.top }}
              >
                <ProjectHoverPreview project={hoveredPreview.project} />
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div>
            {displayProjects.map((project, index) => (
              <motion.button
                key={project.id}
                onClick={() => onProjectClick?.(project.id)}
                onMouseEnter={(event) => handlePreviewEnter(project, event)}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08, ease }}
                className="relative grid w-full grid-cols-1 gap-4 py-6 text-left md:grid-cols-[2fr_1fr_120px] md:items-center md:gap-8 md:py-7"
              >
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 border-t border-[var(--home-blue)]"
                  />
                ) : null}
                <span
                  className="home-project-title-type"
                >
                  {project.title}
                </span>

                <span className="home-project-meta-type">
                  {normalizeProjectCategory(project.category || "Branding")}
                </span>

                <span className="home-project-meta-type text-right">
                  {project.year ?? "Year"}
                </span>
              </motion.button>
            ))}
          </div>

          <SectionMarker className="mt-16" />
        </div>
      </div>
    </section>
  );
}

function ClientLogoSliderSection({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const prefersReducedMotion = useReducedMotion();

  const brands = useMemo(() => {
    const source = projects.length ? projects : fallbackProjects;
    const seen = new Set<string>();

    const projectBrands = source
      .map((project) => getProjectBrandName(project))
      .filter((brandName) => {
        if (!brandName || seen.has(brandName)) return false;
        seen.add(brandName);
        return true;
      });

    const mergedBrands = [...projectBrands];

    for (const brandName of extraClientBrands) {
      if (!seen.has(brandName)) {
        seen.add(brandName);
        mergedBrands.push(brandName);
      }
    }

    return mergedBrands
      .map((brandName) => ({
        name: brandName,
        logo: clientLogoAssets[brandName as keyof typeof clientLogoAssets] ?? null,
      }));
  }, [projects]);

  const repeatedBrands = [...brands, ...brands];

  return (
    <section ref={ref} className="px-5 pb-12 md:px-8 md:pb-16 lg:px-12 lg:pb-20">
      <div className="mx-auto max-w-[1680px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease }}
          className="grid items-center gap-5 overflow-hidden border-y border-[var(--home-blue)] py-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 md:py-6 lg:grid-cols-[220px_minmax(0,1fr)]"
        >
          <p className="home-meta-type max-w-[15ch] font-medium uppercase leading-[1.45] tracking-[0.02em]">
            Trusted by
            <br />
            leading brands
          </p>

          <div className="client-logo-slider-window" aria-label="Selected client companies">
            <motion.div
              className="flex w-max items-center gap-10 md:gap-14"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: ["0%", "-25%", "-50%"],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 22,
                      repeat: Infinity,
                      ease: "linear",
                    }
              }
            >
              {repeatedBrands.map((brand, index) => (
                <div key={`${brand.name}-${index}`} className="flex items-center gap-10 md:gap-14">
                  {brand.logo?.mode === "mask" ? (
                    <span
                      aria-label={brand.name}
                      className={`block shrink-0 ${brand.logo.className}`}
                      style={{
                        backgroundColor: brand.logo.color,
                        WebkitMaskImage: `url(${brand.logo.src})`,
                        maskImage: `url(${brand.logo.src})`,
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />
                  ) : brand.logo?.mode === "image" ? (
                    <img
                      src={brand.logo.src}
                      alt={brand.name}
                      className={`block shrink-0 object-contain grayscale ${brand.logo.className}`}
                    />
                  ) : (
                    <span
                    className="whitespace-nowrap text-[clamp(1.1rem,1.65vw,1.35rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--home-blue)]"
                      style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}
                    >
                      {brand.name}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-8 bg-[var(--home-blue)] md:w-10"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectHoverPreview({ project }: { project: Project }) {
  const previewImage = project.image_url || project.images?.[0] || "";

  if (previewImage) {
    return (
      <motion.img
        src={previewImage}
        alt={project.title}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        exit={{ scale: 1.05 }}
        transition={{ duration: 0.4, ease }}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <motion.div
      initial={{ scale: 1.06 }}
      animate={{ scale: 1 }}
      exit={{ scale: 1.03 }}
      transition={{ duration: 0.4, ease }}
      className="flex h-full w-full items-end bg-[linear-gradient(145deg,#F4E8CF_0%,#FFF8EE_55%,#E7D9B8_100%)] p-6"
    >
      <div className="w-full rounded-[1.5rem] border border-[var(--home-blue)] bg-white/70 p-5 text-[var(--home-blue)]">
        <div className="home-label-type">{normalizeProjectCategory(project.category || "Mockup").toUpperCase()}</div>
        <div className="mt-4 h-24 rounded-[1rem] border border-[var(--home-blue)] bg-[var(--home-blue)]/6" />
        <div className="site-text-type mt-4 max-w-[12ch] font-medium">{project.title}</div>
      </div>
    </motion.div>
  );
}

function ContactSection() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="contact" className="px-5 py-12 md:px-8 md:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-[minmax(300px,1fr)_minmax(220px,0.7fr)_minmax(320px,1fr)] md:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease }}
          >
            <h2
              className="site-title-type"
            >
              Let&apos;s work
              <br />
              together?
            </h2>

            <div className="mt-24 flex items-center justify-between gap-6">
              <a
                href="mailto:orangebeaniedesign@gmail.com"
                className="home-email-type block transition-opacity hover:opacity-70"
              >
                orangebeaniedesign@gmail.com
              </a>

              <a
                href="mailto:orangebeaniedesign@gmail.com"
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center bg-[var(--home-orange)] text-white transition-transform hover:translate-y-[-2px]"
                aria-label="Email Orange Beanie"
              >
                <ArrowDownRight className="h-6 w-6" />
              </a>
            </div>

            <p className="site-text-type mt-6">
              Madeira-based, working worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="flex flex-col justify-between"
          >
            <p
              className="site-text-type max-w-[22ch]"
            >
              Branding, motion graphics, photography, visual design, and playful
              digital experiences.
            </p>

            <div />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.16, ease }}
          >
            <div className="mb-8 flex items-start justify-between gap-6">
              <h3
                className="site-title-type"
              >
                Say hi!
              </h3>

              <button
                type="button"
                className="inline-flex h-14 w-14 items-center justify-center bg-[var(--home-orange)] text-white"
                aria-label="Contact action"
              >
                <ArrowDownRight className="h-6 w-6" />
              </button>
            </div>

            <form className="space-y-8">
              <label className="block border-b border-[var(--home-blue)] pb-2">
                <span className="site-text-type mb-2 block">
                  Name
                </span>
                <input className="w-full bg-transparent text-[1.4rem] outline-none md:text-[1.35rem]" />
              </label>

              <label className="block border-b border-[var(--home-blue)] pb-2">
                <span className="site-text-type mb-2 block">
                  Email
                </span>
                <input className="w-full bg-transparent text-[1.4rem] outline-none md:text-[1.35rem]" type="email" />
              </label>

              <label className="block">
                <span className="site-text-type mb-3 block">
                  Message
                </span>
                <textarea
                  aria-label="Message"
                  className="min-h-[180px] w-full resize-none bg-[var(--home-blue)]/72 p-6 text-white outline-none"
                />
              </label>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SectionMarker({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex h-14 w-14 items-center justify-center bg-[var(--home-orange)] text-white ${className}`}>
      <ArrowDown className="h-6 w-6" />
    </div>
  );
}

function getProjectBrandName(project: Pick<Project, "title" | "client">) {
  if (typeof project.client === "string" && project.client.trim() && !project.client.includes("|")) {
    return project.client.trim();
  }

  return project.title;
}
