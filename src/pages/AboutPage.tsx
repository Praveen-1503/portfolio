import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PATENT,
  SKILL_GROUPS,
} from '../data/profile';
import type { PageId } from '../components/FloatingNav';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-[920px] px-5 pt-14 pb-16 sm:px-8 sm:pt-40 sm:pb-28">
      <div className="mb-12 sm:mb-16">
        <p className="font-mono-meta animate-rise mb-3 text-[11px] uppercase tracking-[0.14em] text-[#6d6d68]">
          About
        </p>
        <h1 className="font-serif-display animate-rise-delay-1 text-[48px] leading-[1.0] font-normal tracking-[-0.02em] text-[#f4f4f2] sm:text-[68px]">
          <span className="text-[#80807b]">Experience &amp; </span>record.
        </h1>
        <p className="animate-rise-delay-2 mt-6 max-w-[60ch] text-[15px] leading-[1.65] text-[#9b9b95]">
          Computer Science (AI &amp; ML) undergraduate at Sri Sairam Engineering College, Chennai.
          Interested in practical applied ML, local-first privacy engineering, and fast, readable
          software interfaces.
        </p>
      </div>

      {/* Experience ledger with staggered scroll reveals */}
      <div className="divide-y divide-white/[0.09] border-t border-white/[0.09]">
        {EXPERIENCE.map((exp, idx) => (
          <Reveal key={exp.role + exp.organization} delay={idx * 90}>
            <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10">
              <div>
                <div className="font-mono-meta text-[12px] text-[#8a8a86]">{exp.period}</div>
                <div className="mt-1 text-[12.5px] text-[#62625d]">{exp.location}</div>
              </div>
              <div>
                <h2 className="text-[17px] font-medium text-[#f4f4f2]">{exp.role}</h2>
                <p className="mt-0.5 text-[14px] text-[#8f8f8a]">{exp.organization}</p>
                <ul className="mt-4 space-y-2.5 text-[13.5px] leading-[1.65] text-[#a2a29d]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-[10px] h-px w-2.5 shrink-0 bg-white/25" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}

        {/* Patent */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10">
            <div>
              <div className="font-mono-meta text-[12px] text-[#8a8a86]">
                Patent · {PATENT.year}
              </div>
              <div className="mt-1 text-[12.5px] text-[#62625d]">{PATENT.country}</div>
            </div>
            <div>
              <h2 className="text-[17px] font-medium text-[#f4f4f2]">{PATENT.status}</h2>
              <p className="mt-1 text-[14px] leading-[1.6] text-[#a2a29d]">{PATENT.title}</p>
            </div>
          </div>
        </Reveal>

        {/* Recognition */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10">
            <div>
              <div className="font-mono-meta text-[12px] text-[#8a8a86]">Recognition</div>
              <div className="mt-1 text-[12.5px] text-[#d4eec4]">1st Place</div>
            </div>
            <div>
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title}>
                  <h2 className="text-[17px] font-medium text-[#f4f4f2]">{item.title}</h2>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#a2a29d]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10">
            <div>
              <div className="font-mono-meta text-[12px] text-[#8a8a86]">Education</div>
            </div>
            <div className="space-y-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h2 className="text-[16px] font-medium text-[#f4f4f2]">{edu.institution}</h2>
                    <p className="mt-0.5 text-[13.5px] text-[#9b9b95]">
                      {edu.degree} — <span className="text-[#e2e2dd]">{edu.score}</span>
                    </p>
                  </div>
                  <div className="font-mono-meta shrink-0 text-[11.5px] text-[#6d6d68] sm:text-right">
                    <div>{edu.period}</div>
                    <div className="font-sans text-[12px] text-[#5c5c58]">{edu.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Technical Skills */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10">
            <div>
              <div className="font-mono-meta text-[12px] text-[#8a8a86]">Technical Skills</div>
            </div>
            <div className="space-y-3 text-[13.5px] leading-[1.6]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 gap-0.5 sm:grid-cols-[130px_1fr] sm:gap-4"
                >
                  <span className="text-[#787873]">{group.label}</span>
                  <span className="text-[#d4d4ce]">{group.items}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom handoff */}
      <Reveal delay={100}>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] pt-8">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] text-[#9b9b95] transition-colors hover:text-[#f4f4f2]"
          >
            Explore projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="cta-sage cursor-pointer rounded-[11px] px-5 py-2.5 text-[13px] font-medium"
          >
            View full resume
          </button>
        </div>
      </Reveal>
    </div>
  );
}
