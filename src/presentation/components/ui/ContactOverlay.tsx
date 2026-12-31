import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';

const MAX_TILT_DEG = 3;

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

function LinkedInIcon({ className }: { className?: string }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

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
      className={`group bg-surface/85 backdrop-blur-xl border border-white/10 hover:border-emerald-accent/40 transition-[border-color,transform] duration-200 ease-out rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] relative overflow-hidden p-5 md:p-6 will-change-transform ${className}`}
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

export function ContactOverlay() {
  const { profile } = usePortfolio();
  const { activeSection } = useSceneState();
  const { t } = useLanguage();

  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  const mailSocial = profile.socials.find((s) => s.icon === 'mail');
  const githubSocial = profile.socials.find((s) => s.icon === 'github');
  const linkedinSocial = profile.socials.find((s) => s.icon === 'linkedin');

  const email = mailSocial ? mailSocial.url.replace(/^mailto:/i, '') : '';
  const mailtoHref = mailSocial ? mailSocial.url : `mailto:${email}`;

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  return (
    <AnimatePresence>
      {activeSection === 'contact' && (
        <motion.section
          key="contact-overlay"
          aria-label="Contacto de Carlos Acosta"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-20 pt-20 pb-6 px-4 sm:px-6 md:px-10 overflow-y-auto flex justify-center items-start"
        >
          <div className="max-w-4xl w-full my-auto grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Tarjeta 1 — Contacto Directo */}
            <SpatialCard className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-ink">
                  <span className="w-2 h-2 rounded-full bg-emerald-accent animate-pulse" />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="text-2xl md:text-3xl font-semibold text-ink tracking-tight mt-3">
                  {t.contact.title}
                </h1>

                <p className="text-sm text-ink-muted leading-relaxed mt-2">
                  {t.contact.subtitle}
                </p>

                {email && (
                  <div className="bg-graphite/80 border border-white/10 rounded-lg p-3.5 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Mail className="w-4 h-4 text-emerald-accent shrink-0" />
                      <span className="text-xs sm:text-sm text-ink font-mono break-all">
                        {email}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-ink transition-colors cursor-pointer shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-soft" />
                          <span className="text-emerald-soft">
                            {t.contact.copied}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-ink-muted" />
                          <span>{t.contact.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="bg-emerald-accent text-graphite font-semibold hover:bg-emerald-soft px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.contact.sendEmail}</span>
                </a>

                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/5 hover:bg-white/10 text-ink border border-white/10 px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.contact.downloadCv}</span>
                </a>
              </div>
            </SpatialCard>

            {/* Tarjeta 2 — Canales & Ubicación */}
            <SpatialCard className="md:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-xs font-mono tracking-[0.16em] uppercase text-emerald-accent">
                  {t.contact.channels}
                </h2>

                <div className="space-y-2.5 mt-3">
                  {linkedinSocial && (
                    <a
                      href={linkedinSocial.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-graphite/70 border border-white/10 hover:border-emerald-accent/50 hover:bg-white/[0.04] transition-all group/item"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-md bg-white/[0.04] border border-white/10 text-emerald-accent">
                          <LinkedInIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">
                            LinkedIn
                          </p>
                          <p className="text-[11px] text-ink-muted truncate">
                            {t.contact.linkedinSub}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover/item:text-emerald-soft group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                  )}

                  {githubSocial && (
                    <a
                      href={githubSocial.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-graphite/70 border border-white/10 hover:border-emerald-accent/50 hover:bg-white/[0.04] transition-all group/item"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-md bg-white/[0.04] border border-white/10 text-emerald-accent">
                          <GitHubIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">GitHub</p>
                          <p className="text-[11px] text-ink-muted truncate">
                            {t.contact.githubSub}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover/item:text-emerald-soft group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex flex-col gap-1.5 text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-accent shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-emerald-accent shrink-0" />
                  <span>{t.contact.timezone}</span>
                </div>
              </div>
            </SpatialCard>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
