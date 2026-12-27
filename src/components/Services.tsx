import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Palette, Smartphone, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteConfig';

const SERVICE_ICON_MAP: Record<ServiceItem['icon'], typeof Film> = {
  film: Film,
  sparkles: Sparkles,
  palette: Palette,
  smartphone: Smartphone,
};

interface ServicesProps {
  onSelectProjectType: (projectType: string) => void;
}

export function Services({ onSelectProjectType }: ServicesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative border-t border-[#292929]/70 bg-[#050505] py-12 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2 sm:gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>Services</span>
            </div>
            <h2 className="mt-2 sm:mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              What I <span className="text-[#B8FF32]">Do</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-base leading-relaxed text-[#A3A3A3]">
            Creative solutions that bring ideas to life.
          </p>
        </div>

        <div className="mt-6 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-[#292929] bg-[#151515] p-3.5 sm:p-7 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#B8FF32]/60"
              >
                <div>
                  <div className="inline-flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-[#0D0D0D] text-[#B8FF32] transition-colors duration-200 group-hover:bg-[#B8FF32] group-hover:text-[#050505]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 sm:mt-6 font-[family-name:var(--font-display)] text-sm sm:text-xl font-semibold leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-3 text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-[#A3A3A3]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-7 pt-2.5 sm:pt-5 border-t border-[#292929]">
                  <button
                    type="button"
                    onClick={() => onSelectProjectType(service.projectTypeOption)}
                    className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-sm font-medium text-[#A3A3A3] transition-colors duration-150 group-hover:text-[#B8FF32] cursor-pointer"
                  >
                    <span>Discuss</span>
                    <span className="hidden sm:inline"> this service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
