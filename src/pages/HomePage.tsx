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
      {/* Calm pitch-black hero with editorial layered B&W portrait */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-x-clip px-5 pt-12 sm:px-8 sm:pt-32">
        <div className="mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-center text-center">
          {/* Moving horizontal skills marquee inside edge-faded capsule strip */}
          <SkillsMarquee skills={PROFILE.focusTags} />

          {/* 3-layer magazine sandwich: Back serif name → B&W cutout → Front typewriter */}
          <div className="relative mx-auto mt-1 flex w-full max-w-[780px] flex-col items-center">
            {/* Soft backlight halo so hair & dark shoulders separate gracefully from #000 */}
            <div
              aria-hidden="true"
              className="portrait-rim-glow pointer-events-none absolute top-0 left-1/2 z-0 h-[340px] w-[340px] -translate-x-1/2 sm:h-[440px] sm:w-[480px]"
            />

            {/* Layer 1 (Back): Giant muted editorial serif name behind head */}
            <h1 className="font-serif-display animate-rise-delay-1 relative z-0 w-full select-none text-[58px] leading-[0.88] font-normal tracking-[-0.025em] sm:text-[98px] lg:text-[124px]">
              <span className="block text-[#8c8c86]/90">{PROFILE.headlineLine1}</span>
              <span className="sr-only"> {PROFILE.headlineLine2}</span>
            </h1>

            {/* Layer 2 (Middle): Real B&W cutout overlapping the baseline of "Praveen V." */}
            <div className="animate-rise-delay-1 relative z-10 -mt-[34px] w-[225px] sm:-mt-[58px] sm:w-[290px] lg:-mt-[74px] lg:w-[330px]">
              <img
                src="/images/praveen-portrait-bw.png"
                alt="Portrait of Praveen V"
                draggable={false}
                className="portrait-fade-mask pointer-events-none block h-auto w-full select-none object-contain"
              />
            </div>

            {/* Layer 3 (Front): High-contrast typewriter cutting across the dark faded shirt */}
            <div
              aria-hidden="true"
              className="font-serif-display animate-rise-delay-2 relative z-20 -mt-[56px] whitespace-nowrap text-[44px] leading-[1.0] font-normal tracking-[-0.02em] text-[#f4f4f2] drop-shadow-[0_6px_28px_rgba(0,0,0,0.92)] sm:-mt-[76px] sm:text-[78px] lg:-mt-[90px] lg:text-[92px]"
            >
              <Typewriter phrases={HERO_PHRASES} />
            </div>
          </div>

          {/* Concise single muted subtitle */}
          <p className="animate-rise-delay-2 relative z-20 mt-4 max-w-[50ch] text-[14px] leading-[1.6] font-normal text-[#82827c] sm:mt-5 sm:text-[15px]">
            Computer Science (AI &amp; ML) undergraduate in Chennai building privacy-first browser
            agents, deepfake detection, and fast web interfaces.
          </p>

          {/* Primary sage CTA + subtle charcoal button */}
          <div className="animate-rise-delay-2 relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-3.5">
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

        {/* Restrained matte-obsidian artifact peeking gently below */}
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
