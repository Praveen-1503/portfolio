import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Lock, Cloud, X } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { RedactionSlider } from './RedactionSlider';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const [boundaryTab, setBoundaryTab] = useState<'local' | 'cloud'>('local');
  const [openChallenge, setOpenChallenge] = useState<number | null>(0);
  const [zoomImage, setZoomImage] = useState(false);

  useEffect(() => {
    if (!project) return;
    setBoundaryTab('local');
    setOpenChallenge(0);
    setZoomImage(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomImage) {
          setZoomImage(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, zoomImage]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
    >
      <div
        className="animate-modal-reveal relative max-h-[92vh] w-full max-w-[920px] overflow-y-auto rounded-t-[20px] border border-white/[0.1] bg-[#0a0a0a] text-[#f4f4f2] shadow-[0_32px_100px_rgba(0,0,0,0.95)] sm:rounded-[18px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#0a0a0a]/92 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-[11px] text-[#6d6d68]">{project.index}</span>
            <span className="h-3 w-px bg-white/[0.12]" />
            <span className="text-xs text-[#9c9c96]">{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] text-[#9c9c96] transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="space-y-10 px-5 py-8 sm:px-8 sm:py-10">
          {/* Heading */}
          <div>
            <p className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.12em] text-[#7c7c77]">
              {project.status} · {project.year}
            </p>
            <h2
              id="project-drawer-title"
              className="font-serif-display text-[36px] leading-[1.06] font-normal tracking-[-0.015em] text-[#f4f4f2] sm:text-[48px]"
            >
              {project.title}
            </h2>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.65] text-[#a3a39e]">
              {project.summary}
            </p>

            {project.context && (
              <p className="mt-4 border-l border-white/[0.14] pl-3.5 text-[13px] text-[#7f7f7a]">
                {project.context}
              </p>
            )}

            {project.links && project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#141414] px-3.5 py-2 text-xs font-medium text-[#f4f4f2] transition-colors hover:border-white/30"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Metrics hairline strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-y-5 border-y border-white/[0.08] py-5 sm:grid-cols-4 sm:gap-x-6">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-mono-meta text-[11px] text-[#6d6d68]">{metric.label}</div>
                  <div className="mt-1 text-[15px] font-medium text-[#f4f4f2]">{metric.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Architecture diagram */}
          {project.architectureImage && (
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h3 className="text-[13px] font-medium text-[#e4e4e0]">System architecture</h3>
                <span className="font-mono-meta text-[11px] text-[#6b6b67]">
                  click image to expand
                </span>
              </div>
              <button
                type="button"
                onClick={() => setZoomImage(true)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/[0.1] bg-[#121417] transition-colors hover:border-white/[0.2]"
              >
                <img
                  src={project.architectureImage}
                  alt={`${project.title} architecture diagram`}
                  className="block h-auto w-full object-cover"
                />
              </button>
              {project.architectureCaption && (
                <p className="mt-2.5 text-[12px] text-[#787873]">{project.architectureCaption}</p>
              )}
            </div>
          )}

          {/* Interactive Before/After redaction demo */}
          {project.id === 'privacy-browser-agent' && <RedactionSlider />}

          {/* Pipeline flow */}
          {project.pipelineSteps && (
            <div>
              <h3 className="mb-4 text-[13px] font-medium text-[#e4e4e0]">
                Execution loop (Observe → Protect → Reason → Act)
              </h3>
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
                {project.pipelineSteps.map((item) => (
                  <div key={item.step} className="bg-[#0b0b0b] p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-meta text-[11px] text-[#d4eec4]">
                        {item.step}
                      </span>
                      <span className="text-[13px] font-medium text-[#f4f4f2]">{item.label}</span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#8a8a86]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust boundary segmented switcher */}
          {project.trustBoundary && (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[13px] font-medium text-[#e4e4e0]">Trust boundary split</h3>
                <div className="inline-flex rounded-lg border border-white/[0.1] bg-[#121212] p-0.5">
                  <button
                    type="button"
                    onClick={() => setBoundaryTab('local')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      boundaryTab === 'local'
                        ? 'bg-[#d4eec4] text-[#0a0d08]'
                        : 'text-[#8a8a86] hover:text-white'
                    }`}
                  >
                    <Lock className="h-3 w-3" />
                    Stays local
                  </button>
                  <button
                    type="button"
                    onClick={() => setBoundaryTab('cloud')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      boundaryTab === 'cloud'
                        ? 'bg-white text-black'
                        : 'text-[#8a8a86] hover:text-white'
                    }`}
                  >
                    <Cloud className="h-3 w-3" />
                    Sent to Gemini
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0e0e0e] p-5">
                <ul className="space-y-2.5">
                  {(boundaryTab === 'local'
                    ? project.trustBoundary.local
                    : project.trustBoundary.cloud
                  ).map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#c8c8c3]"
                    >
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          boundaryTab === 'local' ? 'bg-[#d4eec4]' : 'bg-[#8a8a86]'
                        }`}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Key implementation notes (for non-featured projects or complementary highlights) */}
          {!project.challenges && (
            <div>
              <h3 className="mb-4 text-[13px] font-medium text-[#e4e4e0]">Implementation notes</h3>
              <ul className="space-y-3 border-t border-white/[0.08] pt-4">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#b4b4af]"
                  >
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-white/30" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Engineering Challenges accordion */}
          {project.challenges && (
            <div>
              <h3 className="mb-3 text-[13px] font-medium text-[#e4e4e0]">
                Engineering decisions &amp; trade-offs
              </h3>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {project.challenges.map((challenge, idx) => {
                  const isOpen = openChallenge === idx;
                  return (
                    <div key={challenge.title}>
                      <button
                        type="button"
                        onClick={() => setOpenChallenge(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white"
                        aria-expanded={isOpen}
                      >
                        <span className="text-[14px] font-medium text-[#e6e6e2]">
                          {challenge.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#6d6d68] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#f4f4f2]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="grid gap-4 pb-5 text-[13px] leading-[1.6] sm:grid-cols-2">
                          <div>
                            <div className="font-mono-meta mb-1 text-[10px] uppercase tracking-wider text-[#6f6f6a]">
                              Challenge
                            </div>
                            <p className="text-[#94948f]">{challenge.problem}</p>
                          </div>
                          <div>
                            <div className="font-mono-meta mb-1 text-[10px] uppercase tracking-wider text-[#d4eec4]/80">
                              Solution
                            </div>
                            <p className="text-[#c8c8c3]">{challenge.solution}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7-action schema table */}
          {project.actionSchema && (
            <div>
              <h3 className="mb-3 text-[13px] font-medium text-[#e4e4e0]">
                Structured action schema (<span className="font-mono-meta text-xs text-[#9c9c96]">AgentAction</span>)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full min-w-[560px] border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#111111] text-[#7c7c77]">
                      <th className="font-mono-meta px-4 py-2.5 font-normal">action</th>
                      <th className="font-mono-meta px-4 py-2.5 font-normal">target</th>
                      <th className="font-mono-meta px-4 py-2.5 font-normal">extra</th>
                      <th className="font-mono-meta px-4 py-2.5 font-normal">behavior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] bg-[#0a0a0a]">
                    {project.actionSchema.map((row) => (
                      <tr key={row.action}>
                        <td className="font-mono-meta whitespace-nowrap px-4 py-2.5 text-[#d4eec4]">
                          {row.action}
                        </td>
                        <td className="px-4 py-2.5 text-[#b8b8b2]">{row.target}</td>
                        <td className="font-mono-meta whitespace-nowrap px-4 py-2.5 text-[11.5px] text-[#8a8a86]">
                          {row.extra}
                        </td>
                        <td className="px-4 py-2.5 text-[#94948f]">{row.behavior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {project.autofillKeys && (
                <p className="mt-3 text-[12px] leading-[1.6] text-[#787873]">
                  Local-only <span className="font-mono-meta text-[#a8a8a2]">personalProfile</span>{' '}
                  keys:{' '}
                  <span className="font-mono-meta text-[#9c9c96]">
                    {project.autofillKeys.join(', ')}
                  </span>
                </p>
              )}
            </div>
          )}

          {/* Prototype scope & next steps */}
          {project.roadmap && (
            <div>
              <h3 className="mb-3 text-[13px] font-medium text-[#e4e4e0]">
                Current prototype scope &amp; next steps
              </h3>
              <ul className="space-y-2 border-t border-white/[0.08] pt-4">
                {project.roadmap.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[13px] leading-[1.6] text-[#969690]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/35" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stack */}
          <div className="border-t border-white/[0.08] pt-6">
            <div className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.1em] text-[#6d6d68]">
              Stack
            </div>
            <p className="text-[13px] leading-[1.7] text-[#a3a39e]">{project.stack.join(' · ')}</p>
          </div>
        </div>
      </div>

      {/* Fullscreen architecture zoom overlay */}
      {zoomImage && project.architectureImage && (
        <div
          className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setZoomImage(false);
          }}
        >
          <button
            type="button"
            onClick={() => setZoomImage(false)}
            aria-label="Close expanded diagram"
            className="fixed top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
          <img
            src={project.architectureImage}
            alt={`${project.title} architecture diagram expanded`}
            className="max-h-[90vh] max-w-full rounded-lg border border-white/10"
          />
        </div>
      )}
    </div>
  );
}
