import { AnimatePresence, motion } from 'framer-motion';
import { Download, Globe, GraduationCap, MapPin } from 'lucide-react';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';

const MAX_TILT_DEG = 3.5;

interface SpatialCardProps {
  children: ReactNode;
  className?: string;
}

function SpatialCard({ children, className = '' }: SpatialCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    const rotateY = px * MAX_TILT_DEG * 2;
    const rotateX = -py * MAX_TILT_DEG * 2;

    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    card.style.setProperty('--mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--my', `${y.toFixed(1)}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
        transformStyle: 'preserve-3d',
      }}
      className={`group bg-surface/85 backdrop-blur-xl border border-white/10 hover:border-emerald-accent/40 transition-[border-color,transform] duration-200 ease-out rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] relative overflow-hidden p-4 md:p-5 will-change-transform ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-accent/40 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(16, 185, 129, 0.09), transparent 65%)',
        }}
      />
      {children}
    </article>
  );
}

export function AboutOverlay() {
  const { profile } = usePortfolio();
  const { activeSection, setActiveSection } = useSceneState();
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {activeSection === 'about' && (
        <motion.section
          key="about-overlay"
          aria-label="Acerca de Carlos Acosta"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-20 pt-20 pb-5 px-4 sm:px-6 md:px-10 overflow-y-auto flex justify-center items-start"
        >
          <div className="max-w-5xl w-full my-auto grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Bloque Perfil */}
            <SpatialCard className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent" />
                    {profile.availability}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-accent" />
                    {profile.location}
                  </span>
                </div>

                <h1 className="mt-3 text-xl md:text-2xl font-semibold text-ink tracking-tight">
                  {profile.shortName}
                </h1>
                <p className="mt-0.5 text-xs md:text-sm text-emerald-soft font-medium">
                  {profile.role}
                </p>

                <p className="mt-3 text-xs md:text-sm text-ink-muted leading-relaxed">
                  {profile.bio}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold bg-emerald-accent text-graphite hover:bg-emerald-soft transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.about.downloadCv}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveSection('contact')}
                  className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-medium text-ink bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-accent/40 transition-colors cursor-pointer"
                >
                  <span>{t.about.goToContact}</span>
                </button>
              </div>
            </SpatialCard>

            {/* Bloque Métricas */}
            <SpatialCard className="md:col-span-5">
              <div className="grid grid-cols-2 gap-2.5 h-full">
                {profile.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-graphite/65 border border-white/5 rounded-lg p-3 flex flex-col justify-center"
                  >
                    <p className="text-lg md:text-xl font-semibold text-emerald-soft tracking-tight">
                      {metric.value}
                    </p>
                    <p className="text-[11px] leading-snug text-ink-muted mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </SpatialCard>

            {/* Bloque Stack Técnico */}
            <SpatialCard className="md:col-span-8">
              <h2 className="text-xs font-mono tracking-[0.16em] uppercase text-emerald-accent">
                {t.about.techStack}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2.5">
                {profile.skillGroups.map((group) => (
                  <div key={group.category}>
                    <h3 className="text-xs font-medium text-ink mb-1.5">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 text-[11px] rounded-md bg-white/5 text-ink-muted border border-white/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SpatialCard>

            {/* Bloque Formación & Idiomas */}
            <SpatialCard className="md:col-span-4 flex flex-col justify-between space-y-2.5">
              <div className="space-y-2.5">
                <h2 className="text-xs font-mono tracking-[0.16em] uppercase text-emerald-accent flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{t.about.education}</span>
                </h2>

                <div>
                  <p className="text-sm font-semibold text-ink leading-snug">
                    {profile.education.degree}
                  </p>
                  <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                    {profile.education.institution}
                  </p>
                  <p className="text-[11px] font-mono text-emerald-soft mt-0.5">
                    {profile.education.period}
                  </p>
                </div>

                {profile.certifications.length > 0 && (
                  <ul className="pt-2.5 border-t border-white/10 space-y-1.5">
                    {profile.certifications.map((cert) => (
                      <li
                        key={cert}
                        className="text-[11px] text-ink-muted leading-snug flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent shrink-0 mt-1" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {profile.languages.length > 0 && (
                <div className="pt-2.5 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono tracking-[0.14em] uppercase text-ink-muted mb-1.5">
                    <Globe className="w-3 h-3 text-emerald-accent" />
                    <span>{t.about.languages}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2 py-0.5 text-[11px] rounded-md bg-white/5 text-ink border border-white/10"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </SpatialCard>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
