import { motion, useReducedMotion } from 'framer-motion';
import { WORKFLOW_STEPS } from '../data/siteConfig';

export function Workflow() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="workflow"
      className="relative border-t border-[#292929]/70 bg-[#050505] py-12 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
            <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
            <span>Workflow</span>
          </div>
          <h2 className="mt-2 sm:mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            My Creative <span className="text-[#B8FF32]">Process</span>
          </h2>
        </div>

        {/* Desktop Horizontal / Mobile Vertical Timeline */}
        <div className="relative mt-7 sm:mt-16">
          {/* Desktop horizontal connecting line */}
          <div
            className="pointer-events-none hidden lg:block absolute top-7 left-7 right-7 h-px bg-[#292929]"
            aria-hidden="true"
          />
          {/* Mobile vertical connecting line */}
          <div
            className="pointer-events-none lg:hidden absolute top-5 bottom-5 left-5 sm:top-7 sm:bottom-7 sm:left-7 w-px bg-[#292929]"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            {WORKFLOW_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start gap-3.5 sm:gap-5 lg:flex-col lg:gap-6"
              >
                <div className="relative z-10 flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-[#B8FF32]/60 bg-[#0D0D0D] font-[family-name:var(--font-display)] text-xs sm:text-base font-bold tabular-nums text-[#B8FF32]">
                  {step.number}
                </div>

                <div className="pt-0.5 sm:pt-1 lg:pt-0">
                  <h3 className="font-[family-name:var(--font-display)] text-base sm:text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 sm:mt-2 max-w-xs text-xs sm:text-sm leading-snug sm:leading-relaxed text-[#A3A3A3]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
