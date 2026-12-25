import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Film, Play } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from '../data/siteConfig';
import { getSafeVideoEmbed } from '../utils/videoHelpers';

interface PortfolioProps {
  onOpenCategory: (category: Exclude<PortfolioCategory, 'All'>) => void;
}

export function Portfolio({ onOpenCategory }: PortfolioProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categoryShowcaseCards = PORTFOLIO_PROJECTS.reduce<typeof PORTFOLIO_PROJECTS>(
    (acc, project) => {
      const existingIndex = acc.findIndex((item) => item.category === project.category);
      if (existingIndex === -1) {
        acc.push(project);
      } else if (!acc[existingIndex].videoUrl && project.videoUrl) {
        acc[existingIndex] = project;
      }
      return acc;
    },
    []
  );

  const filteredProjects =
    activeFilter === 'All'
      ? categoryShowcaseCards
      : categoryShowcaseCards.filter((project) => project.category === activeFilter);

  const handleViewAll = () => {
    setActiveFilter('All');
    const grid = document.getElementById('portfolio-grid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section
      id="portfolio"
      className="relative border-t border-[#292929]/70 bg-[#0D0D0D] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full bg-[#B8FF32]/6 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header & CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>My Work</span>
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Explore My <span className="text-[#B8FF32]">Portfolio</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A3A3A3]">
              A glimpse into my creative work, editing style and visual storytelling.
            </p>
          </div>

          <button
            type="button"
            onClick={handleViewAll}
            className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full bg-[#B8FF32] px-6 py-3 text-sm font-semibold text-[#050505] whitespace-nowrap transition-all duration-150 hover:bg-[#D4FF78] hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="group"
          aria-label="Filter portfolio projects by category"
          className="mt-10 flex flex-wrap items-center gap-2.5"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-10 rounded-full px-4 sm:px-5 py-2 text-xs font-semibold tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#B8FF32] text-[#050505]'
                    : 'border border-[#292929] bg-[#151515] text-[#D4D4D4] hover:border-[#B8FF32]/60 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          id="portfolio-grid"
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const hasFailed = failedImages[project.id];
              const embed = getSafeVideoEmbed(project.videoUrl);
              const previewImgSrc = embed?.previewThumbnail || project.thumbnail;
              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  onClick={() => onOpenCategory(project.category)}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#292929] bg-[#151515] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#B8FF32] focus-visible:outline-2 focus-visible:outline-[#B8FF32] cursor-pointer"
                  aria-label={`Open all ${project.categoryLabel} works`}
                >
                  {embed?.type === 'video' && !hasFailed ? (
                    <video
                      src={`${embed.src}#t=0.5`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : !hasFailed ? (
                    <img
                      src={previewImgSrc}
                      alt={`${project.title} — ${project.categoryLabel}`}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (previewImgSrc !== project.thumbnail && e.currentTarget.src !== project.thumbnail) {
                          e.currentTarget.src = project.thumbnail;
                        } else {
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }));
                        }
                      }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#151515] text-[#B8FF32]">
                      <Film className="h-9 w-9" aria-hidden="true" />
                    </div>
                  )}

                  {/* Measured contrast scrim */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 transition-opacity duration-200 group-hover:from-black/95"
                    aria-hidden="true"
                  />

                  {/* Center Play Button */}
                  <span
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#B8FF32] group-hover:bg-[#B8FF32] group-hover:text-[#050505]"
                    aria-hidden="true"
                  >
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>

                  {/* Unboxed Text Metadata Overlay */}
                  <div className="relative z-10 p-5">
                    <p className="text-xs font-medium text-[#D4FF78]">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#A3A3A3] transition-colors group-hover:text-[#B8FF32]">
                      <span>View all edits</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Honest transparent note about editable showcase slots */}
        <p className="mt-7 text-xs leading-relaxed text-[#A3A3A3]">
          Click any card to open a dedicated page with all edits in that category. Manage entries and video links in{' '}
          <span className="text-white">src/data/siteConfig.ts</span>.
        </p>
      </div>
    </section>
  );
}
