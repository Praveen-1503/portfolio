/**
 * Subtle matte-obsidian browser frame peeking softly from the bottom of the hero,
 * echoing the quiet silhouette anchor in the reference layout.
 * Represents Privacy Browser Vision Agent redacting PII locally before cloud reasoning.
 */
export function HeroArtifact({ onClick }: { onClick: () => void }) {
  return (
    <div className="bottom-fade-mask animate-rise-delay-3 pointer-events-auto relative mx-auto mt-14 w-full max-w-[680px] px-4 sm:mt-20">
      <button
        type="button"
        onClick={onClick}
        aria-label="Inspect Privacy Browser Vision Agent case study"
        className="animate-soft-float group block w-full cursor-pointer text-left focus:outline-none"
      >
        <div className="relative overflow-hidden rounded-t-[20px] border border-b-0 border-white/[0.11] bg-gradient-to-b from-[#131313] via-[#0a0a0a] to-black shadow-[0_-24px_80px_rgba(255,255,255,0.03)] transition-all duration-300 group-hover:border-white/[0.22]">
          {/* Subtle top specular edge */}
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Minimal window bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </div>
            <div className="font-mono-meta min-w-0 truncate text-[10px] tracking-wide text-[#6b6b67] sm:text-[11px]">
              privacy-browser-agent<span className="hidden sm:inline"> · redacted view</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-[#d4eec4]" />
              <span className="font-mono-meta hidden text-[10px] text-[#7c7c78] sm:inline">
                local
              </span>
            </div>
          </div>

          {/* Quiet schematic of a sanitized viewport */}
          <div className="grid grid-cols-1 gap-4 px-5 pt-5 pb-10 sm:grid-cols-[1.3fr_0.9fr] sm:px-7 sm:pt-6 sm:pb-14">
            <div className="space-y-3.5">
              <div className="h-2 w-24 rounded-full bg-white/[0.12]" />
              {/* Redacted fields */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="font-mono-meta text-[10px] text-[#6a6a66]">email</span>
                  <span className="h-2.5 w-28 rounded-[3px] bg-black ring-1 ring-white/[0.1]" />
                </div>
                <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="font-mono-meta text-[10px] text-[#6a6a66]">phone</span>
                  <span className="h-2.5 w-24 rounded-[3px] bg-black ring-1 ring-white/[0.1]" />
                </div>
                <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="font-mono-meta text-[10px] text-[#6a6a66]">address</span>
                  <span className="h-2.5 w-32 rounded-[3px] bg-black ring-1 ring-white/[0.1]" />
                </div>
              </div>
            </div>

            <div className="hidden flex-col justify-between rounded-lg border border-white/[0.06] bg-[#080808] p-3.5 sm:flex">
              <div className="space-y-1.5">
                <div className="font-mono-meta text-[10px] text-[#6a6a66]">action_schema</div>
                <pre className="font-mono-meta text-[10px] leading-[1.6] text-[#9a9a95]">
{`{
  "action": "fill",
  "target": "Email",
  "profile_field": "email"
}`}
                </pre>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                <span className="font-mono-meta text-[9px] text-[#5c5c58]">PII stays local</span>
                <span className="font-mono-meta text-[10px] text-[#d4eec4]/80 transition-transform duration-200 group-hover:translate-x-0.5">
                  inspect →
                </span>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
