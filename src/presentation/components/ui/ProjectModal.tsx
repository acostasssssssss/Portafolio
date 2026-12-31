import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ProjectModal() {
  const { selectedProject, closeModals } = useSceneState();
  const { projects } = usePortfolio();
  const { t } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const project = selectedProject
    ? (projects.find((p) => p.id === selectedProject.id) ?? selectedProject)
    : null;

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModals();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, closeModals]);

  const images = project?.images ?? [];
  const safeImageIndex =
    images.length > 0 ? activeImageIndex % images.length : 0;
  const activeImage = images[safeImageIndex];

  const handlePrevImage = () => {
    if (images.length <= 1) return;
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    if (images.length <= 1) return;
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModals}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="bg-surface border border-white/10 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono tracking-widest text-emerald-accent uppercase">
                  {`${project.index} // ${project.category.toUpperCase()} · ${project.year}`}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-2 text-2xl md:text-3xl font-semibold text-ink tracking-tight"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModals}
                aria-label={t.projectModal.close}
                className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeImage && (
              <div className="mt-5">
                <div className="relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-graphite">
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="object-cover w-full h-full"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        aria-label={t.controls.prev}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-graphite/75 border border-white/10 text-ink hover:border-emerald-accent/60 hover:text-emerald-soft transition-colors cursor-pointer backdrop-blur-sm"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextImage}
                        aria-label={t.controls.next}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-graphite/75 border border-white/10 text-ink hover:border-emerald-accent/60 hover:text-emerald-soft transition-colors cursor-pointer backdrop-blur-sm"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <p className="text-[11px] text-ink-muted truncate">
                      {activeImage.alt}
                    </p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {images.map((image, idx) => (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === safeImageIndex
                              ? 'w-5 bg-emerald-accent'
                              : 'w-1.5 bg-white/20 hover:bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="mt-5 text-sm md:text-base text-ink-muted leading-relaxed">
              {project.fullDescription}
            </p>

            {project.privacyNote && (
              <div className="mt-4 text-xs text-ink-muted bg-white/[0.03] border border-white/10 rounded-lg px-3.5 py-2.5 flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 text-emerald-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">{project.privacyNote}</span>
              </div>
            )}

            {project.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-graphite/80 border border-white/5 rounded-lg p-3"
                  >
                    <p className="text-lg font-semibold text-emerald-soft">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {project.architectureHighlights.length > 0 && (
              <section className="mt-6">
                <h3 className="text-xs font-mono tracking-[0.16em] uppercase text-ink-muted">
                  {t.projectModal.architecture}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-emerald-accent shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.techStack.length > 0 && (
              <section className="mt-6">
                <h3 className="text-xs font-mono tracking-[0.16em] uppercase text-ink-muted">
                  {t.projectModal.stack}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-ink border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <footer className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
              {project.repos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-white/5 hover:bg-white/10 text-ink border border-white/10 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>{repo.label}</span>
                </a>
              ))}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-accent text-graphite hover:bg-emerald-soft transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{t.projectModal.liveSite}</span>
                </a>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
