import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Film, Play } from 'lucide-react';
import {
  CATEGORY_DETAILS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteConfig';
import { ProjectModal } from './ProjectModal';
import { getSafeVideoEmbed } from '../utils/videoHelpers';

interface CategoryPageProps {
  category: Exclude<PortfolioCategory, 'All'>;
  onBackToPortfolio: () => void;
  onSelectCategory: (category: Exclude<PortfolioCategory, 'All'>) => void;
  onDiscussCategory: (category: string) => void;
}

export function CategoryPage({
  category,
  onBackToPortfolio,
  onSelectCategory,
  onDiscussCategory,
}: CategoryPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const detail =
    CATEGORY_DETAILS.find((item) => item.category === category) ?? CATEGORY_DETAILS[0];
  const categoryProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.category === category
  );
  const coverImage = categoryProjects[0]?.thumbnail;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#050505]">
      {/* Category Hero Header */}
      <section className="relative overflow-hidden border-b border-[#292929] bg-[#0D0D0D] pt-6 pb-8 sm:pt-14 sm:pb-20">
        {coverImage && (
          <>
            <img
              src={coverImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 blur-[2px] scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#0D0D0D]/88 to-[#050505]/75"
              aria-hidden="true"
            />
          </>
        )}

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex min-h-9 sm:min-h-10 items-center gap-2 rounded-full border border-[#292929] bg-[#151515]/90 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:border-[#B8FF32] hover:text-[#B8FF32] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <motion.div
            key={category}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-8 flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#B8FF32]">
                <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
                <span>Editing Style Collection</span>
              </div>

              <h1 className="mt-2.5 sm:mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                {detail.title}
              </h1>

              <p className="mt-2.5 sm:mt-5 max-w-2xl text-xs sm:text-[17px] leading-relaxed text-[#D4D4D4]">
                {detail.description}
              </p>

              <p className="mt-2 sm:mt-4 text-[11px] sm:text-xs font-medium tracking-wide text-[#B8FF32]">
                {detail.focusAreas}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDiscussCategory(category)}
              className="inline-flex min-h-10 sm:min-h-12 w-fit shrink-0 items-center gap-2 sm:gap-2.5 rounded-full bg-[#B8FF32] px-5 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-[#050505] whitespace-nowrap transition-all duration-150 hover:bg-[#D4FF78] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Book This Style</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Switcher bar to jump directly between all 7 category pages */}
          <nav
            aria-label="Browse editing style categories"
            className="mt-6 sm:mt-10 flex flex-nowrap overflow-x-auto pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:flex-wrap items-center gap-2 border-t border-[#292929]/80 pt-4 sm:pt-6"
          >
            {CATEGORY_DETAILS.map((item) => {
              const isActive = item.category === category;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectCategory(item.category)}
                  className={`min-h-8 sm:min-h-9 shrink-0 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#B8FF32] text-[#050505]'
                      : 'border border-[#292929] bg-[#151515]/80 text-[#A3A3A3] hover:border-[#B8FF32]/60 hover:text-white'
                  }`}
                >
                  {item.category}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* All Works in this Category */}
      <section className="py-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-1 sm:gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-3xl font-bold tracking-tight text-white">
                Showcased Edits
              </h2>
              <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#A3A3A3]">
                Click any edit below to open the video preview player.
              </p>
            </div>
            <p className="text-xs font-medium tabular-nums text-[#A3A3A3]">
              {categoryProjects.length}{' '}
              {categoryProjects.length === 1 ? 'entry' : 'entries'} listed
            </p>
          </div>

          <div className="mt-5 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {categoryProjects.map((project, index) => {
              const hasFailed = failedImages[project.id];
              const embed = getSafeVideoEmbed(project.videoUrl);
              const previewImgSrc = embed?.previewThumbnail || project.thumbnail;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#292929] bg-[#151515] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#B8FF32] cursor-pointer"
                  aria-label={`Play preview for ${project.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
                    {!hasFailed ? (
                      <img
                        src={previewImgSrc}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={(e) => {
                          if (previewImgSrc !== project.thumbnail && e.currentTarget.src !== project.thumbnail) {
                            e.currentTarget.src = project.thumbnail;
                          } else {
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }));
                          }
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#B8FF32]">
                        <Film className="h-10 w-10" aria-hidden="true" />
                      </div>
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#B8FF32] group-hover:bg-[#B8FF32] group-hover:text-[#050505]"
                      aria-hidden="true"
                    >
                      <Play className="h-4 w-4 sm:h-6 sm:w-6 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-6">
                    <div>
                      <p className="truncate text-[9px] sm:text-xs font-medium text-[#B8FF32]">
                        {project.isSamplePlaceholder ? 'Sample Preview Slot' : project.categoryLabel}
                      </p>
                      <h3 className="mt-1 sm:mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-xs sm:text-xl font-semibold leading-snug text-white">
                        {project.title}
                      </h3>
                      <p className="hidden sm:block mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                        {project.summary}
                      </p>
                    </div>
                    <p className="hidden sm:block mt-5 border-t border-[#292929] pt-4 text-xs font-medium text-white/80">
                      {project.deliverables}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={(categoryLabel) => {
          setSelectedProject(null);
          onDiscussCategory(categoryLabel);
        }}
      />
    </div>
  );
}
