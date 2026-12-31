import { Volume2, VolumeX } from 'lucide-react';
import {
  soundService,
  useSoundMuted,
} from '../../../infrastructure/audio/soundService';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState, type SceneSection } from '../../hooks/useSceneState';

interface NavItem {
  labelKey: 'projects' | 'experience' | 'about' | 'contact';
  section: SceneSection;
}

const NAV_ITEMS: NavItem[] = [
  { labelKey: 'projects', section: 'gallery' },
  { labelKey: 'experience', section: 'timeline' },
  { labelKey: 'about', section: 'about' },
  { labelKey: 'contact', section: 'contact' },
];

export function Navbar() {
  const { profile } = usePortfolio();
  const { activeSection, setActiveSection, closeModals } = useSceneState();
  const { locale, toggleLocale, t } = useLanguage();
  const isMuted = useSoundMuted();

  const handleNavigate = (section: SceneSection) => {
    if (section !== activeSection) {
      soundService.playNavigate();
    }
    closeModals();
    setActiveSection(section);
  };

  const handleToggleLanguage = () => {
    toggleLocale();
    soundService.playNavigate();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 backdrop-blur-md bg-graphite/75 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => handleNavigate('gallery')}
          className="text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <span className="block font-semibold tracking-wider text-xs sm:text-sm md:text-base text-ink group-hover:text-emerald-soft transition-colors">
            <span className="sm:hidden">{profile.shortName.toUpperCase()}</span>
            <span className="hidden sm:inline">
              {profile.fullName.toUpperCase()}
            </span>
          </span>
          <span className="hidden md:block text-xs text-ink-muted">
            {profile.role}
          </span>
        </button>

        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-2 sm:gap-5 md:gap-7"
        >
          {NAV_ITEMS.map(({ labelKey, section }) => {
            const isActive = activeSection === section;

            return (
              <button
                key={section}
                type="button"
                onClick={() => handleNavigate(section)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.16em] uppercase cursor-pointer transition-colors focus:outline-none whitespace-nowrap ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t.nav[labelKey]}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-emerald-accent transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}

          <div className="flex items-center gap-1.5 sm:gap-2 ml-0.5 sm:ml-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleLanguage}
              aria-label={t.nav.switchLanguage}
              title={t.nav.switchLanguage}
              className="px-2 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-accent/40 text-[10px] sm:text-xs font-mono tracking-wider text-ink transition-colors cursor-pointer"
            >
              <span
                className={
                  locale === 'es'
                    ? 'text-emerald-accent font-semibold'
                    : 'text-ink-muted'
                }
              >
                ES
              </span>
              <span className="text-white/25 mx-1">/</span>
              <span
                className={
                  locale === 'en'
                    ? 'text-emerald-accent font-semibold'
                    : 'text-ink-muted'
                }
              >
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={soundService.toggleMute}
              aria-label={isMuted ? t.nav.unmuteSound : t.nav.muteSound}
              title={isMuted ? t.nav.unmuteSound : t.nav.muteSound}
              className="p-1.5 sm:p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-accent/40 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-accent" />
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
