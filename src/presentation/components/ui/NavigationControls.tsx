import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef } from 'react';
import { soundService } from '../../../infrastructure/audio/soundService';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';

const WHEEL_COOLDOWN_MS = 350;
const SWIPE_THRESHOLD_PX = 45;

function formatCounter(value: number): string {
  return String(value).padStart(2, '0');
}

export function NavigationControls() {
  const { projects, milestones } = usePortfolio();
  const { t } = useLanguage();
  const {
    activeSection,
    activeGalleryIndex,
    activeTimelineIndex,
    selectedProject,
    selectedMilestone,
    setActiveGalleryIndex,
    setActiveTimelineIndex,
  } = useSceneState();

  const lastWheelTimeRef = useRef(0);

  const isGallery = activeSection === 'gallery';
  const isTimeline = activeSection === 'timeline';
  const isVisible = isGallery || isTimeline;
  const isModalOpen = Boolean(selectedProject || selectedMilestone);

  const totalItems = isGallery ? projects.length : milestones.length;
  const currentIndex = isGallery ? activeGalleryIndex : activeTimelineIndex;

  const navigate = useCallback(
    (delta: number) => {
      if (!isVisible || totalItems === 0) return;

      const nextIndex = (currentIndex + delta + totalItems) % totalItems;
      soundService.playNavigate();
      if (isGallery) {
        setActiveGalleryIndex(nextIndex);
      } else {
        setActiveTimelineIndex(nextIndex);
      }
    },
    [
      currentIndex,
      isGallery,
      isVisible,
      setActiveGalleryIndex,
      setActiveTimelineIndex,
      totalItems,
    ]
  );

  useEffect(() => {
    if (!isVisible || isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigate(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(-1);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTimeRef.current < WHEEL_COOLDOWN_MS) return;

      const dominantDelta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;

      if (Math.abs(dominantDelta) < 12) return;

      lastWheelTimeRef.current = now;
      navigate(dominantDelta > 0 ? 1 : -1);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: true });

    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dy) >= Math.abs(dx) || Math.abs(dx) <= SWIPE_THRESHOLD_PX) {
        return;
      }

      navigate(dx < 0 ? 1 : -1);
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isModalOpen, isVisible, navigate]);

  if (!isVisible || totalItems === 0) {
    return null;
  }

  const hintText = isGallery
    ? t.controls.galleryHint
    : t.controls.timelineHint;

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 px-6 md:px-10 pb-6 pointer-events-none flex items-end justify-between gap-4">
      <div>
        <p className="hidden sm:block text-[11px] tracking-[0.14em] uppercase text-ink-muted">
          {hintText}
        </p>
        <p className="sm:hidden text-[10px] tracking-[0.14em] uppercase text-ink-muted">
          {t.controls.mobileHint}
        </p>
      </div>

      <div className="pointer-events-auto flex flex-col items-end gap-2">
        <div className="flex items-baseline gap-1.5 font-mono">
          <span className="text-2xl font-semibold text-ink">
            {formatCounter(currentIndex + 1)}
          </span>
          <span className="text-sm text-ink-muted">/</span>
          <span className="text-sm text-ink-muted">
            {formatCounter(totalItems)}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Elemento anterior"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/10 bg-surface/80 backdrop-blur-sm text-[11px] tracking-[0.14em] uppercase text-ink-muted hover:text-ink hover:border-emerald-accent/50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.controls.prev}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label="Siguiente elemento"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/10 bg-surface/80 backdrop-blur-sm text-[11px] tracking-[0.14em] uppercase text-ink-muted hover:text-ink hover:border-emerald-accent/50 transition-colors cursor-pointer"
          >
            <span>{t.controls.next}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
