interface SkillsMarqueeProps {
  skills: string[];
}

/**
 * Edge-faded continuous horizontal skills marquee matching the minimalist hero pill strip.
 * Pauses gently on hover; duplicates the item list for a seamless zero-jump loop.
 */
export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  return (
    <div
      aria-label="Core technical skills"
      className="marquee-viewport edge-fade-mask animate-rise relative mx-auto mb-8 w-full max-w-[660px] overflow-hidden py-1 sm:mb-10"
    >
      <div className="marquee-track">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-2 pr-2 sm:gap-2.5 sm:pr-2.5"
          >
            {skills.map((skill) => (
              <span
                key={`${dupIndex}-${skill}`}
                className="shrink-0 whitespace-nowrap rounded-full border border-white/[0.11] bg-[#0d0d0d] px-3.5 py-1.5 text-[11.5px] font-normal tracking-[0.01em] text-[#cfcfca] transition-colors duration-200 hover:border-[#d4eec4]/40 hover:text-white sm:px-4 sm:text-[12px]"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
