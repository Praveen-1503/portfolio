import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { PROJECTS, type ProjectItem } from '../data/profile';

interface WorkPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS = ['All', 'Systems', 'AI & Vision'] as const;
type FilterValue = (typeof FILTERS)[number];

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const [filter, setFilter] = useState<FilterValue>('All');

  const featured = PROJECTS[0];
  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <div className="mx-auto max-w-[960px] px-5 pt-14 pb-16 sm:px-8 sm:pt-40 sm:pb-28">
      {/* Page header */}
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-meta animate-rise mb-3 text-[11px] uppercase tracking-[0.14em] text-[#6d6d68]">
            Work
          </p>
          <h1 className="font-serif-display animate-rise-delay-1 text-[48px] leading-[1.0] font-normal tracking-[-0.02em] text-[#f4f4f2] sm:text-[68px]">
            <span className="text-[#80807b]">Selected </span>projects.
          </h1>
        </div>

        {/* Minimal segmented filter */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="animate-rise-delay-2 inline-flex w-fit rounded-full border border-white/[0.1] bg-[#0e0e0e] p-1"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                  active
                    ? 'bg-[#f4f4f2] text-black shadow-[0_2px_10px_rgba(255,255,255,0.16)]'
                    : 'text-[#8a8a86] hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Privacy Browser Agent visual spotlight (shown in All / Systems) */}
      {(filter === 'All' || filter === 'Systems') && (
        <Reveal className="mb-14 sm:mb-18">
          <div className="overflow-hidden rounded-[18px] border border-white/[0.1] bg-[#0b0b0b] transition-colors duration-300 hover:border-white/[0.2]">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="group relative block w-full cursor-pointer overflow-hidden border-b border-white/[0.08] bg-[#121417] text-left"
              aria-label="Open Privacy Browser Vision Agent case study"
            >
              <img
                src={featured.architectureImage}
                alt="Privacy Browser Vision Agent system architecture"
                className="block h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
              />
            </button>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:gap-10">
              <div className="min-w-0 max-w-[60ch]">
                <div className="flex items-center gap-2.5">
                  <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-[#d4eec4]" />
                  <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.12em] text-[#d4eec4]">
                    Featured case study · {featured.year}
                  </span>
                </div>
                <h2 className="font-serif-display mt-2.5 text-[32px] leading-[1.08] font-normal text-[#f4f4f2] sm:text-[40px]">
                  {featured.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#9b9b95]">
                  {featured.tagline}
                </p>

                {/* Mini animated flow strip */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.pipelineSteps?.map((s) => (
                    <span
                      key={s.step}
                      className="rounded-md border border-white/[0.08] bg-[#131313] px-2 py-1 font-mono-meta text-[10.5px] text-[#b4b4ae]"
                    >
                      <span className="text-[#d4eec4]">{s.step}</span> {s.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/[0.08] pt-5 lg:border-t-0 lg:pt-0">
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="cta-sage inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] px-5 py-2.5 text-[13px] font-medium"
                >
                  Read case study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Clean hairline-divided project index */}
      <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 70}>
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="group block w-full cursor-pointer py-8 text-left transition-colors duration-200 hover:bg-white/[0.015] sm:px-3 sm:py-10"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_1fr_auto] sm:items-start sm:gap-6">
                <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1 sm:pt-1.5">
                  <span className="font-mono-meta text-[12px] text-[#6d6d68]">{project.index}</span>
                  <span className="font-mono-meta whitespace-nowrap text-[11px] text-[#52524e]">
                    {project.year}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-serif-display text-[30px] leading-[1.1] font-normal tracking-[-0.01em] text-[#f4f4f2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white sm:text-[36px]">
                      {project.shortTitle}
                    </h3>
                    {project.featured && (
                      <span className="rounded-full border border-[#d4eec4]/25 bg-[#d4eec4]/[0.07] px-2.5 py-0.5 font-mono-meta text-[10px] tracking-wide text-[#d4eec4]">
                        featured
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 font-mono-meta text-[11.5px] text-[#787873]">
                    {project.category}
                  </p>
                  <p className="mt-3 max-w-[58ch] text-[14px] leading-[1.6] text-[#9b9b95]">
                    {project.tagline}
                  </p>
                  <p className="mt-4 text-[12px] leading-[1.6] text-[#666661]">
                    {project.stack.slice(0, 6).join(' · ')}
                    {project.stack.length > 6 ? ` · +${project.stack.length - 6}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-1 text-[12.5px] text-[#7c7c77] transition-colors group-hover:text-[#d4eec4] sm:justify-end">
                  <span className="sm:hidden">Read case study</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
