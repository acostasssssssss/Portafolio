import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Loader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 850);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="app-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-graphite flex flex-col items-center justify-center pointer-events-auto"
          aria-label="Cargando portafolio"
        >
          <p className="text-xs font-mono tracking-[0.28em] uppercase text-ink-muted">
            CA // PORTFOLIO
          </p>

          <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden mt-4">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-emerald-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
