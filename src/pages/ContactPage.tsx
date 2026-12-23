import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const socialLinks = [
    { label: 'LinkedIn', href: PROFILE.socials.linkedin },
    { label: 'GitHub', href: PROFILE.socials.github },
    { label: 'LeetCode', href: PROFILE.socials.leetcode },
  ].filter((item) => Boolean(item.href));

  return (
    <div className="mx-auto flex min-h-[calc(100svh-120px)] max-w-[720px] flex-col items-center justify-center px-5 pt-32 pb-20 text-center sm:px-8">
      <div className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0e0e0e] px-3.5 py-1.5">
        <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-[#d4eec4]" />
        <span className="font-mono-meta text-[11px] text-[#a8a8a2]">
          Available for internships &amp; collaborations
        </span>
      </div>

      <h1 className="font-serif-display animate-rise-delay-1 text-[56px] leading-[0.98] font-normal tracking-[-0.02em] text-[#f4f4f2] sm:text-[84px]">
        <span className="text-[#80807b]">Let&apos;s </span>talk.
      </h1>

      <p className="animate-rise-delay-2 mt-6 max-w-[46ch] text-[15px] leading-[1.65] text-[#83837e]">
        Open to software engineering and AI/ML roles, privacy-engineering research, and building
        thoughtful systems together.
      </p>

      <div className="animate-rise-delay-2 mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="cta-sage inline-flex cursor-pointer items-center gap-2 rounded-[12px] px-5 py-3 text-[13.5px] font-medium"
        >
          {copiedEmail ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.2} />
              Copied email
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={1.85} />
              {PROFILE.email}
            </>
          )}
        </button>

        <a
          href={PROFILE.phoneHref}
          className="rounded-[12px] border border-white/[0.1] bg-[#131313] px-5 py-3 text-[13.5px] font-medium text-[#e4e4e0] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#1a1a1a]"
        >
          {PROFILE.phone}
        </a>
      </div>

      {socialLinks.length > 0 && (
        <div className="animate-rise-delay-3 mt-12 flex flex-wrap items-center justify-center gap-6 text-[13px] text-[#8a8a86]">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#f4f4f2]"
            >
              {social.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      )}

      <div className="animate-rise-delay-3 mt-16 border-t border-white/[0.08] pt-6 text-[12px] text-[#5e5e59]">
        Based in {PROFILE.location}
      </div>
    </div>
  );
}
