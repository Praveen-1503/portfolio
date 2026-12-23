import { ArrowUpRight } from 'lucide-react';
import { HeroArtifact } from '../components/HeroArtifact';
import { Reveal } from '../components/Reveal';
import { SkillsMarquee } from '../components/SkillsMarquee';
import { Typewriter } from '../components/Typewriter';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/profile';
import type { PageId } from '../components/FloatingNav';

const HERO_PHRASES = [
  'Software & AI.',
  'Privacy Agents.',
  'Computer Vision.',
  'Local LLMs.',
];

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const EXPLORE_LINKS: { page: PageId; index: string; title: string; detail: string }[] = [
  {
    page: 'work',
    index: '01',
    title: 'Work',
    detail: 'Privacy Browser Vision Agent, deepfake detection, and local LLM systems.',
  },
  {
    page: 'about',
    index: '02',
    title: 'About',
    detail: 'Internships at AICTE & NIT Trichy, 2026 patent filing, and hackathon win.',
  },
  {
    page: 'resume',
    index: '03',
    title: 'Resume',
    detail: 'Clean one-page A4 curriculum vitae with dark/paper reading and PDF export.',
  },
];

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  return (
    <div>
      {/* Calm pitch-black hero matching the reference minimalism */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-x-clip px-5 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto flex w-full max-w-[780px] flex-1 flex-col items-center justify-center text-center">
          {/* Moving horizontal skills marquee inside edge-faded capsule strip */}
          <SkillsMarquee skills={PROFILE.focusTags} />

          {/* Two-line high-contrast editorial serif display headline */}
          <h1 className="font-serif-display animate-rise-delay-1 text-[46px] leading-[1.02] font-normal tracking-[-0.02em] sm:text-[82px] lg:text-[96px]">
            <span className="block text-[#80807b]">{PROFILE.headlineLine1}</span>
            <span className="block whitespace-nowrap text-[#f4f4f2]">
              <Typewriter phrases={HERO_PHRASES} />
            </span>
          </h1>

          {/* Concise single muted subtitle */}
          <p className="animate-rise-delay-2 mt-6 max-w-[52ch] text-[14.5px] leading-[1.6] font-normal text-[#7f7f7a] sm:mt-7 sm:text-[15.5px]">
            Computer Science (AI &amp; ML) undergraduate in Chennai building privacy-first browser
            agents, deepfake detection, and fast web interfaces.
          </p>

          {/* Primary sage CTA + subtle charcoal button */}
          <div className="animate-rise-delay-2 mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="cta-sage cursor-pointer rounded-[12px] px-6 py-3 text-[13.5px] font-medium tracking-[-0.005em] sm:px-7 sm:text-[14px]"
            >
              See work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="cursor-pointer rounded-[12px] border border-white/[0.09] bg-[#131313] px-6 py-3 text-[13.5px] font-medium tracking-[-0.005em] text-[#f0f0ec] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.2] hover:bg-[#191919] sm:px-7 sm:text-[14px]"
            >
              View resume
            </button>
          </div>
        </div>

        {/* Restrained matte-obsidian artifact peeking gently from the bottom edge */}
        <HeroArtifact onClick={() => onSelectProject(PROJECTS[0])} />
      </section>

      {/* Quiet staggered navigation index below the hero fold */}
      <section className="mx-auto max-w-[920px] px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
        <Reveal>
          <p className="font-mono-meta mb-8 text-[11px] uppercase tracking-[0.14em] text-[#6d6d68]">
            Index
          </p>
        </Reveal>

        <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
          {EXPLORE_LINKS.map((item, idx) => (
            <Reveal key={item.page} delay={idx * 75}>
              <button
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-colors duration-200 hover:bg-white/[0.015] sm:px-3 sm:py-8"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-10">
                  <span className="font-mono-meta text-[11.5px] text-[#5e5e59]">
                    {item.index}
                  </span>
                  <div>
                    <h2 className="font-serif-display text-[32px] leading-none font-normal text-[#f4f4f2] transition-transform duration-200 group-hover:translate-x-1 sm:text-[40px]">
                      {item.title}
                    </h2>
                    <p className="mt-2 max-w-[48ch] text-[13.5px] leading-[1.6] text-[#83837e]">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#6d6d68] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4eec4]"
                  strokeWidth={1.65}
                />
              </button>
            </Reveal>
          ))}
        </div>

        {/* Selected snapshot metrics */}
        <Reveal delay={160}>
          <div className="mt-14 grid grid-cols-2 gap-y-6 border-t border-white/[0.06] pt-10 sm:grid-cols-4 sm:gap-x-6">
            <div>
              <div className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#64645f]">
                SIATP Portal
              </div>
              <div className="font-serif-display mt-1 text-[34px] leading-none text-[#f4f4f2]">
                −60%
              </div>
              <div className="mt-1 text-[12px] text-[#7c7c77]">page load time</div>
            </div>
            <div>
              <div className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#64645f]">
                Deepfake Prototype
              </div>
              <div className="font-serif-display mt-1 text-[34px] leading-none text-[#f4f4f2]">
                82.6%
              </div>
              <div className="mt-1 text-[12px] text-[#7c7c77]">test accuracy</div>
            </div>
            <div>
              <div className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#64645f]">
                YOLOv8 Pipeline
              </div>
              <div className="font-serif-display mt-1 text-[34px] leading-none text-[#f4f4f2]">
                30 FPS
              </div>
              <div className="mt-1 text-[12px] text-[#7c7c77]">live inference</div>
            </div>
            <div>
              <div className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#64645f]">
                Patent Filing
              </div>
              <div className="font-serif-display mt-1 text-[34px] leading-none text-[#f4f4f2]">
                2026
              </div>
              <div className="mt-1 text-[12px] text-[#7c7c77]">ensemble deepfake</div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
