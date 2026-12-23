import { useEffect, useState } from 'react';
import { Download, Moon, Printer, Sun, X } from 'lucide-react';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PATENT,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/profile';

interface ResumeDocumentProps {
  tone: 'paper' | 'dark';
}

/**
 * Exact, ATS-clean A4 resume sheet matching Praveen V's uploaded PDF verbatim.
 */
export function ResumeDocument({ tone }: ResumeDocumentProps) {
  const isPaper = tone === 'paper';
  const headingRule = isPaper ? 'border-neutral-800/70 text-neutral-900' : 'border-white/20 text-[#f4f4f2]';
  const primaryText = isPaper ? 'text-[#111111]' : 'text-[#f4f4f2]';
  const secondaryText = isPaper ? 'text-[#2c2c2c]' : 'text-[#c4c4be]';
  const mutedText = isPaper ? 'text-[#444444]' : 'text-[#969690]';
  const linkClass = isPaper
    ? 'underline decoration-neutral-400 underline-offset-2 hover:text-black'
    : 'underline decoration-white/25 underline-offset-2 hover:text-white';

  const resumeProjects = PROJECTS.filter(
    (p) => p.id === 'ai-image-authenticity' || p.id === 'multi-model-llm-chat'
  );

  return (
    <article
      className={`font-serif-resume mx-auto w-full max-w-[816px] rounded-[6px] px-6 py-8 leading-[1.36] transition-colors sm:px-12 sm:py-11 ${
        isPaper
          ? 'bg-white text-[#111111] shadow-[0_24px_80px_rgba(0,0,0,0.65)]'
          : 'border border-white/[0.1] bg-[#0d0d0d] text-[#f4f4f2]'
      }`}
    >
      {/* Header */}
      <header className="text-center">
        <h1 className={`text-[30px] font-semibold tracking-tight sm:text-[34px] ${primaryText}`}>
          {PROFILE.name}
        </h1>
        <p
          className={`mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] sm:text-[13px] ${mutedText}`}
        >
          <a href={PROFILE.phoneHref} className="hover:underline">
            {PROFILE.phone}
          </a>
          <span aria-hidden="true">|</span>
          <a href={`mailto:${PROFILE.email}`} className={linkClass}>
            {PROFILE.email}
          </a>
          {PROFILE.socials.linkedin && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                <LinkedInIcon className="h-[11px] w-[11px]" />
                <span>LinkedIn</span>
              </a>
            </>
          )}
          {PROFILE.socials.github && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                <GitHubIcon className="h-[11px] w-[11px]" />
                <span>GitHub</span>
              </a>
            </>
          )}
          {PROFILE.socials.leetcode && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                <LeetCodeIcon className="h-[11px] w-[11px]" />
                <span>LeetCode</span>
              </a>
            </>
          )}
        </p>
      </header>

      {/* Education */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Education
        </h2>
        <div className="mt-2 space-y-2.5 text-[12.5px] sm:text-[13px]">
          {EDUCATION.map((edu) => (
            <div key={edu.institution}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className={`font-semibold ${primaryText}`}>{edu.institution}</span>
                <span className={secondaryText}>{edu.location}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic">
                <span className={secondaryText}>
                  {edu.degree} — <strong className={`font-semibold not-italic ${primaryText}`}>{edu.score}</strong>
                </span>
                <span className={`text-[12px] not-italic ${mutedText}`}>{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Experience
        </h2>
        <div className="mt-2 space-y-3 text-[12.5px] sm:text-[13px]">
          {EXPERIENCE.map((exp) => (
            <div key={exp.role + exp.organization}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className={`font-semibold ${primaryText}`}>{exp.role}</span>
                <span className={`text-[12px] ${secondaryText}`}>{exp.period}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic">
                <span className={secondaryText}>{exp.organization}</span>
                <span className={`text-[12px] ${mutedText}`}>{exp.location}</span>
              </div>
              <ul className={`mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-[1.42] sm:text-[12.5px] ${secondaryText}`}>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Projects
        </h2>
        <div className="mt-2 space-y-3 text-[12.5px] sm:text-[13px]">
          {resumeProjects.map((proj) => (
            <div key={proj.id}>
              <p>
                <span className={`font-semibold ${primaryText}`}>{proj.title}</span>{' '}
                <span className={mutedText}>|</span>{' '}
                <span className={`italic ${secondaryText}`}>
                  {proj.id === 'ai-image-authenticity'
                    ? 'Python, HTML, CSS, React.js'
                    : 'Python, FastAPI, Streamlit, LangChain, Ollama'}
                </span>
              </p>
              <ul className={`mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-[1.42] sm:text-[12.5px] ${secondaryText}`}>
                {proj.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Patents */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Patents
        </h2>
        <div className="mt-2 text-[12.5px] sm:text-[13px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className={`font-semibold ${primaryText}`}>{PATENT.status}</span>
            <span className={secondaryText}>{PATENT.year}</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 italic">
            <span className={secondaryText}>{PATENT.title}</span>
            <span className={`text-[12px] ${mutedText}`}>{PATENT.country}</span>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Technical Skills
        </h2>
        <div className={`mt-2 space-y-0.5 text-[12px] leading-[1.45] sm:text-[12.5px] ${secondaryText}`}>
          {SKILL_GROUPS.map((group) => (
            <p key={group.label}>
              <span className={`font-semibold ${primaryText}`}>{group.label}:</span> {group.items}
            </p>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="mt-5">
        <h2
          className={`border-b pb-0.5 text-[12.5px] font-medium uppercase tracking-[0.09em] ${headingRule}`}
        >
          Achievements
        </h2>
        <ul className={`mt-2 list-disc space-y-1 pl-5 text-[12px] leading-[1.42] sm:text-[12.5px] ${secondaryText}`}>
          {ACHIEVEMENTS.map((item) => (
            <li key={item.title}>
              <strong className={`font-semibold ${primaryText}`}>{item.title}</strong> — {item.detail}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeViewer({ isOpen, onClose }: ResumeViewerProps) {
  const [tone, setTone] = useState<'paper' | 'dark'>('dark');

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Resume viewer"
      onClick={onClose}
    >
      {/* Slim toolbar */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0a0a0a]/95 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="truncate text-[13px] font-medium text-[#f4f4f2]">
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">{PROFILE.name} — Resume</span>
          </div>
          <div className="font-mono-meta text-[10px] text-[#6d6d68]">A4 · 1 page</div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setTone((t) => (t === 'paper' ? 'dark' : 'paper'))}
            aria-label={tone === 'paper' ? 'Switch to dark view' : 'Switch to paper view'}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#141414] px-2.5 text-xs text-[#cfcfc9] transition-colors hover:border-white/25 hover:text-white"
          >
            {tone === 'paper' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{tone === 'paper' ? 'Dark' : 'Paper'}</span>
          </button>

          {PROFILE.resumePdfUrl ? (
            <a
              href={PROFILE.resumePdfUrl}
              download
              className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#d4eec4] px-3 text-xs font-medium text-[#0a0d08] transition-colors hover:bg-[#dff4d2]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="sm:hidden">PDF</span>
              <span className="hidden sm:inline">Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#d4eec4] px-3 text-xs font-medium text-[#0a0d08] transition-colors hover:bg-[#dff4d2]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="sm:hidden">Save PDF</span>
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume viewer"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] text-[#9c9c96] transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable sheet stage */}
      <div className="flex-1 overflow-y-auto px-3 py-6 sm:px-6 sm:py-10">
        <div onClick={(e) => e.stopPropagation()} className="mx-auto max-w-[816px]">
          <ResumeDocument tone={tone} />
        </div>
      </div>
    </div>
  );
}
