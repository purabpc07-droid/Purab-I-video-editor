import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../data/siteConfig';

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="testimonials"
      className="relative border-t border-[#292929]/70 bg-[#0D0D0D] py-12 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 sm:gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>Testimonials</span>
            </div>
            <h2 className="mt-2 sm:mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Trusted by <span className="text-[#B8FF32]">Creators</span> &amp; Businesses
            </h2>
          </div>

          <button
            type="button"
            onClick={handleScrollToContact}
            className="inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-medium text-[#A3A3A3] transition-colors hover:text-[#B8FF32] cursor-pointer"
          >
            <span>Worked together? Share feedback</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 sm:mt-14 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:gap-6 md:grid-cols-3">
          {TESTIMONIAL_SLOTS.map((slot, index) => (
            <motion.article
              key={slot.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-[80vw] max-w-[290px] shrink-0 snap-start flex-col justify-between rounded-xl sm:w-auto sm:max-w-none sm:shrink sm:rounded-2xl border border-[#292929] bg-[#151515] p-4 sm:p-7 transition-colors duration-200 hover:border-[#B8FF32]/45"
            >
              <div>
                <Quote className="h-5 w-5 sm:h-7 sm:w-7 text-[#B8FF32]" aria-hidden="true" />
                {slot.isPlaceholder || !slot.quote ? (
                  <p className="mt-3 sm:mt-5 text-xs sm:text-sm leading-relaxed text-[#A3A3A3]">
                    {slot.placeholderNote}
                  </p>
                ) : (
                  <p className="mt-3 sm:mt-5 text-[13px] sm:text-base leading-snug sm:leading-relaxed text-white">
                    &ldquo;{slot.quote}&rdquo;
                  </p>
                )}
              </div>

              <div className="mt-4 sm:mt-8 flex items-center gap-2.5 sm:gap-3.5 border-t border-[#292929] pt-3 sm:pt-5">
                {slot.avatarUrl ? (
                  <img
                    src={slot.avatarUrl}
                    alt={`${slot.clientName || slot.label} logo`}
                    referrerPolicy="no-referrer"
                    className={`h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full border border-[#292929] ${
                      slot.avatarFit === 'contain'
                        ? 'bg-white object-contain p-0.5'
                        : 'bg-[#0D0D0D] object-cover'
                    }`}
                  />
                ) : (
                  <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#0D0D0D] font-[family-name:var(--font-display)] text-xs sm:text-sm font-bold text-[#B8FF32] tabular-nums">
                    {slot.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-[family-name:var(--font-display)] text-xs sm:text-sm font-semibold text-white">
                    {slot.clientName || slot.label}
                  </p>
                  <p className="truncate text-[11px] sm:text-xs text-[#A3A3A3]">
                    {slot.clientRole
                      ? `${slot.clientRole} · ${slot.category}`
                      : slot.isPlaceholder
                        ? `Editable placeholder · ${slot.category}`
                        : slot.category}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
