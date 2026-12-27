import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Play, X } from 'lucide-react';
import type { PortfolioProject } from '../data/siteConfig';
import { getSafeVideoEmbed } from '../utils/videoHelpers';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onDiscussProject: (categoryLabel: string) => void;
}

export function ProjectModal({ project, onClose, onDiscussProject }: ProjectModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (
        event.key === ' ' &&
        videoRef.current &&
        !(event.target instanceof HTMLButtonElement) &&
        !(event.target instanceof HTMLVideoElement)
      ) {
        event.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const embed = project ? getSafeVideoEmbed(project.videoUrl) : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#292929] bg-[#0D0D0D] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#292929] px-6 py-4 sm:px-7">
              <div>
                <p className="text-xs font-medium text-[#B8FF32]">
                  {project.categoryLabel}
                  {project.isSamplePlaceholder ? ' · Editable Sample Slot' : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close video preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#292929] bg-[#151515] text-white transition-colors hover:border-[#B8FF32] hover:text-[#B8FF32] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video / Media Stage */}
            <div className="relative aspect-video w-full bg-[#050505]">
              {embed?.type === 'iframe' ? (
                <iframe
                  src={embed.src}
                  title={project.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : embed?.type === 'video' ? (
                <video
                  ref={videoRef}
                  src={embed.src}
                  poster={project.thumbnail}
                  autoPlay
                  playsInline
                  controls
                  className="h-full w-full object-contain bg-black"
                />
              ) : (
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview frame`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 px-6 text-center backdrop-blur-[2px]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B8FF32]/60 bg-[#050505]/80 text-[#B8FF32]">
                      <Play className="h-6 w-6 ml-0.5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      Sample showcase ready for video
                    </p>
                    <p className="mt-1.5 max-w-md text-sm text-[#A3A3A3]">
                      Add a direct video URL (MP4/WebM) or YouTube/Vimeo link to{' '}
                      <span className="text-white">videoUrl</span> in{' '}
                      <span className="text-white">src/data/siteConfig.ts</span> to enable playback here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Project Details Footer */}
            <div className="flex flex-col gap-5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="max-w-xl">
                <p className="text-sm leading-relaxed text-[#A3A3A3]">{project.summary}</p>
                <p className="mt-2 text-xs font-medium text-white/80">{project.deliverables}</p>
              </div>

              <button
                type="button"
                onClick={() => onDiscussProject(project.categoryLabel)}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#B8FF32] px-5 py-2.5 text-sm font-semibold text-[#050505] whitespace-nowrap transition-colors hover:bg-[#D4FF78] cursor-pointer"
              >
                <span>Discuss Similar Edit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
