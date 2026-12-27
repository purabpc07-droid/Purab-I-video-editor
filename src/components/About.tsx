import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clapperboard, Film, Layers, Scissors, SlidersHorizontal } from 'lucide-react';
import { SITE_CONFIG, SKILLS, type SkillItem } from '../data/siteConfig';

const SKILL_ICON_MAP: Record<SkillItem['icon'], typeof Scissors> = {
  scissors: Scissors,
  layers: Layers,
  sliders: SlidersHorizontal,
  clapperboard: Clapperboard,
};

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-[#292929]/70 bg-[#0D0D0D] py-12 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Two-column editorial split */}
        <div className="grid items-stretch gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Workstation Photograph */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[170px] max-h-[200px] sm:min-h-[280px] sm:max-h-none overflow-hidden rounded-2xl sm:rounded-3xl border border-[#292929] bg-[#151515]">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.assets.aboutWorkstation}
                  alt="Video editor working at a dark post-production editing workstation"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-3 bg-[#151515] text-[#A3A3A3]">
                  <Film className="h-10 w-10 text-[#B8FF32]" />
                  <span className="text-sm font-medium">Editing Suite</span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B8FF32]/12 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Right: Heading, Bio & Know More */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>About Me</span>
            </div>

            <h2 className="mt-2 sm:mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              A Passionate{' '}
              <span className="text-[#B8FF32]">Video Editor</span>
            </h2>

            <p className="mt-3 sm:mt-6 max-w-xl text-xs sm:text-[17px] leading-relaxed text-[#A3A3A3]">
              {SITE_CONFIG.aboutDescription}
            </p>

            <div className="mt-4 sm:mt-8">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex min-h-10 sm:min-h-12 items-center gap-2 sm:gap-2.5 rounded-full border border-[#B8FF32]/50 bg-transparent px-5 py-2 sm:px-7 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:border-[#B8FF32] hover:bg-[#B8FF32] hover:text-[#050505] cursor-pointer"
              >
                <span>{expanded ? 'Show Less' : 'Know More'}</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    expanded ? 'rotate-90' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-7 space-y-4 border-t border-[#292929] pt-6">
                    {SITE_CONFIG.aboutExpandedPoints.map((point) => (
                      <div key={point.title}>
                        <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">
                          {point.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Four Skill Cards below */}
        <div className="mt-7 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SKILLS.map((skill, index) => {
            const Icon = SKILL_ICON_MAP[skill.icon];
            return (
              <motion.div
                key={skill.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-xl sm:rounded-2xl border border-[#292929] bg-[#151515] p-3.5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B8FF32]/50"
              >
                <div className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-lg sm:rounded-xl bg-[#0D0D0D] text-[#B8FF32] transition-colors duration-200 group-hover:bg-[#B8FF32] group-hover:text-[#050505]">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 sm:mt-5 font-[family-name:var(--font-display)] text-sm sm:text-lg font-semibold leading-snug text-white">
                  {skill.title}
                </h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-snug sm:leading-relaxed text-[#A3A3A3]">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
