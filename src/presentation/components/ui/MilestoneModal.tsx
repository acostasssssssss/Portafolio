import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';

export function MilestoneModal() {
  const { selectedMilestone, closeModals } = useSceneState();
  const { milestones } = usePortfolio();
  const { t } = useLanguage();

  const milestone = selectedMilestone
    ? (milestones.find((m) => m.id === selectedMilestone.id) ??
      selectedMilestone)
    : null;

  useEffect(() => {
    if (!milestone) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModals();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [milestone, closeModals]);

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          key="milestone-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModals}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
        >
          <motion.div
            key={milestone.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestone-modal-title"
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
                  {`${String(milestone.order).padStart(2, '0')} // ${milestone.year}`}
                </p>
                <h2
                  id="milestone-modal-title"
                  className="mt-2 text-2xl md:text-3xl font-semibold text-ink tracking-tight"
                >
                  {milestone.title}
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {milestone.organization}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModals}
                aria-label={t.milestoneModal.close}
                className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm md:text-base text-ink-muted leading-relaxed">
              {milestone.summary}
            </p>

            {milestone.metrics && milestone.metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {milestone.metrics.map((metric) => (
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

            {milestone.highlights.length > 0 && (
              <section className="mt-6">
                <h3 className="text-xs font-mono tracking-[0.16em] uppercase text-ink-muted">
                  {t.milestoneModal.highlights}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {milestone.highlights.map((highlight) => (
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

            {milestone.technologies.length > 0 && (
              <section className="mt-6">
                <h3 className="text-xs font-mono tracking-[0.16em] uppercase text-ink-muted">
                  {t.milestoneModal.technologies}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {milestone.technologies.map((tech) => (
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
