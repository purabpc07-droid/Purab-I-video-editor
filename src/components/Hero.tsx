import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [portraitSrc, setPortraitSrc] = useState(SITE_CONFIG.assets.portrait);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[#050505] pt-6 pb-10 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle ambient lime glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#B8FF32]/8 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 right-0 h-96 w-96 rounded-full bg-[#B8FF32]/7 blur-[140px]"
        aria-hidden="true"
      />

      {/* Minimal geometric accents */}
      <motion.svg
        viewBox="0 0 60 60"
        fill="none"
        className="pointer-events-none hidden lg:block absolute top-24 right-[8%] h-10 w-10 text-[#B8FF32]/55"
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <path
          d="M14 10L48 30L14 50V10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.svg>

      <div
        className="pointer-events-none hidden md:block absolute -bottom-28 -right-24 h-72 w-72 rounded-full border-[22px] border-[#B8FF32]/12"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Mobile-only compact row pairing hero label/name with portrait */}
            <div className="flex items-center justify-between gap-4 sm:block">
              <div className="min-w-0 flex-1">
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-2 sm:gap-3 text-sm font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#B8FF32]"
                >
                  <span className="h-[2px] w-6 sm:w-10 bg-[#B8FF32] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] sm:text-base font-bold tracking-[0.12em] sm:tracking-[0.14em] text-[#D4FF78] drop-shadow-[0_0_14px_rgba(184,255,50,0.5)]">
                    {SITE_CONFIG.heroLabel}
                  </span>
                </motion.div>

                <motion.h1
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2.5 sm:mt-5 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] leading-[0.95]"
                >
                  <span className="block text-2xl sm:text-5xl lg:text-6xl text-white">
                    Hi, I&apos;m
                  </span>
                  <span className="mt-0.5 sm:mt-1 block text-5xl sm:text-8xl lg:text-[6.75rem] xl:text-[7.5rem] text-[#B8FF32]">
                    {SITE_CONFIG.displayFirstName}
                  </span>
                </motion.h1>
              </div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#B8FF32]/30 bg-[#050505] sm:hidden"
              >
                <img
                  src={portraitSrc}
                  alt="Purab — Video Editor and Visual Storyteller"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (portraitSrc !== SITE_CONFIG.assets.portraitFallback) {
                      setPortraitSrc(SITE_CONFIG.assets.portraitFallback);
                    }
                  }}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#050505]/80 to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3.5 sm:mt-6 max-w-lg font-[family-name:var(--font-display)] text-lg sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.2] tracking-tight text-white"
            >
              Turning Ideas into Impactful{' '}
              <span className="text-[#B8FF32]">Videos.</span>
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 sm:mt-5 max-w-xl text-xs sm:text-[17px] leading-relaxed text-[#A3A3A3]"
            >
              {SITE_CONFIG.heroIntro}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-9 flex flex-wrap items-center gap-2.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                className="inline-flex min-h-10 sm:min-h-12 items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#B8FF32] px-4 py-2 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#050505] whitespace-nowrap transition-all duration-150 hover:bg-[#D4FF78] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-10 sm:min-h-12 items-center gap-1.5 sm:gap-2.5 rounded-full border border-[#292929] bg-[#0D0D0D] px-4 py-2 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 hover:border-[#B8FF32] hover:text-[#B8FF32] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-4 sm:mt-8 text-[11px] sm:text-xs font-medium tracking-wide text-[#A3A3A3]"
            >
              {SITE_CONFIG.supportingTagline}
            </motion.p>
          </div>

          {/* Right Column: Real Black-and-White Portrait Cutout (tablet & desktop unchanged) */}
          <div className="hidden sm:flex relative lg:col-span-6 xl:col-span-6 items-center justify-center">
            {/* Subtle rotating orbital ring */}
            <motion.div
              className="pointer-events-none absolute h-[86%] w-[86%] max-w-[520px] rounded-full border border-[#B8FF32]/15"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.03, 1], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[500px] sm:max-w-[540px]"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#050505]"
              >
                <img
                  src={portraitSrc}
                  alt="Purab — Video Editor and Visual Storyteller"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (portraitSrc !== SITE_CONFIG.assets.portraitFallback) {
                      setPortraitSrc(SITE_CONFIG.assets.portraitFallback);
                    }
                  }}
                  className="h-full w-full object-cover object-top"
                />
                {/* Soft edge fade seamlessly blending cutout into #050505 background */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, transparent 56%, #050505 97%)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Small decorative outlined triangle */}
              <svg
                viewBox="0 0 40 40"
                fill="none"
                className="pointer-events-none hidden sm:block absolute bottom-12 -left-4 h-7 w-7 text-[#B8FF32]/50 rotate-12"
                aria-hidden="true"
              >
                <path
                  d="M8 6L34 20L8 34V6Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
