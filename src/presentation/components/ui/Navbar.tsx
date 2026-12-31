import { Volume2, VolumeX } from 'lucide-react';
import {
  soundService,
  useSoundMuted,
} from '../../../infrastructure/audio/soundService';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState, type SceneSection } from '../../hooks/useSceneState';

interface NavItem {
  label: string;
  section: SceneSection;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'PROJECTS', section: 'gallery' },
  { label: 'EXPERIENCE', section: 'timeline' },
  { label: 'ABOUT', section: 'about' },
  { label: 'CONTACT', section: 'contact' },
];

export function Navbar() {
  const { profile } = usePortfolio();
  const { activeSection, setActiveSection, closeModals } = useSceneState();
  const isMuted = useSoundMuted();

  const handleNavigate = (section: SceneSection) => {
    if (section !== activeSection) {
      soundService.playNavigate();
    }
    closeModals();
    setActiveSection(section);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 backdrop-blur-md bg-graphite/75 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavigate('gallery')}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <span className="block font-semibold tracking-wider text-sm md:text-base text-ink group-hover:text-emerald-soft transition-colors">
            {profile.fullName.toUpperCase()}
          </span>
          <span className="hidden sm:block text-xs text-ink-muted">
            {profile.role}
          </span>
        </button>

        <nav aria-label="Navegación principal" className="flex items-center gap-5 md:gap-8">
          {NAV_ITEMS.map(({ label, section }) => {
            const isActive = activeSection === section;

            return (
              <button
                key={section}
                type="button"
                onClick={() => handleNavigate(section)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-xs tracking-[0.16em] uppercase cursor-pointer transition-colors focus:outline-none ${
                  isActive
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {label}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-emerald-accent transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={soundService.toggleMute}
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
            title={isMuted ? 'Activar sonido' : 'Silenciar sonido'}
            className="ml-2 p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-accent/40 text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-accent" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
