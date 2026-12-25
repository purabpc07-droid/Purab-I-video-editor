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
      className="relative border-t border-[#292929]/70 bg-[#0D0D0D] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>Testimonials</span>
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Trusted by <span className="text-[#B8FF32]">Creators</span> &amp; Businesses
            </h2>
          </div>

          <button
            type="button"
            onClick={handleScrollToContact}
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-[#B8FF32] cursor-pointer"
          >
            <span>Worked together? Share feedback</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIAL_SLOTS.map((slot, index) => (
            <motion.article
              key={slot.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[#292929] bg-[#151515] p-7 transition-colors duration-200 hover:border-[#B8FF32]/45"
            >
              <div>
                <Quote className="h-7 w-7 text-[#B8FF32]" aria-hidden="true" />
                {slot.isPlaceholder || !slot.quote ? (
                  <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3]">
                    {slot.placeholderNote}
                  </p>
                ) : (
                  <p className="mt-5 text-base leading-relaxed text-white">
                    &ldquo;{slot.quote}&rdquo;
                  </p>
                )}
              </div>

              <div className="mt-8 flex items-center gap-3.5 border-t border-[#292929] pt-5">
                {slot.avatarUrl ? (
                  <img
                    src={slot.avatarUrl}
                    alt={`${slot.clientName || slot.label} logo`}
                    referrerPolicy="no-referrer"
                    className={`h-11 w-11 shrink-0 rounded-full border border-[#292929] ${
                      slot.avatarFit === 'contain'
                        ? 'bg-white object-contain p-0.5'
                        : 'bg-[#0D0D0D] object-cover'
                    }`}
                  />
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#0D0D0D] font-[family-name:var(--font-display)] text-sm font-bold text-[#B8FF32] tabular-nums">
                    {slot.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                    {slot.clientName || slot.label}
                  </p>
                  <p className="truncate text-xs text-[#A3A3A3]">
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
