import { useEffect, useState } from 'react';
import type { PageId } from './FloatingNav';

const PAGE_INDEX: Record<PageId, string> = {
  home: '01',
  work: '02',
  about: '03',
  resume: '04',
  contact: '05',
};

function formatIST(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  } catch {
    return '';
  }
}

/**
 * Restrained architectural side rails + subtle edge drafting dots strictly on wide screens (lg+/xl+).
 * Keeps the center content pure pitch-black while eliminating dead side margins tastefully.
 */
export function SideRails({ activePage }: { activePage: PageId }) {
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatIST()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-[2] hidden lg:block">
      {/* Subtle fading drafting dot texture strictly along outer left & right margins */}
      <div className="side-dots-left fixed inset-y-0 left-0 w-[22vw] max-w-[300px]" />
      <div className="side-dots-right fixed inset-y-0 right-0 w-[22vw] max-w-[300px]" />

      {/* Left vertical telemetry rail */}
      <div className="fixed inset-y-0 left-6 hidden flex-col items-center justify-between py-12 xl:left-9 xl:flex">
        <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#4d4d48] [writing-mode:vertical-rl] rotate-180">
          13.08° N · 80.27° E
        </span>

        <div className="relative h-48 w-px overflow-hidden bg-gradient-to-b from-transparent via-white/[0.11] to-transparent">
          <span className="animate-rail-down absolute top-0 left-0 h-16 w-px bg-gradient-to-b from-transparent via-[#d4eec4]/70 to-transparent" />
        </div>

        <span className="font-mono-meta text-[10px] tracking-[0.18em] text-[#4d4d48] [writing-mode:vertical-rl] rotate-180">
          CHENNAI, IN
        </span>
      </div>

      {/* Right vertical telemetry rail */}
      <div className="fixed inset-y-0 right-6 hidden flex-col items-center justify-between py-12 xl:right-9 xl:flex">
        <span className="font-mono-meta text-[10px] tracking-[0.2em] text-[#4d4d48] [writing-mode:vertical-rl]">
          {PAGE_INDEX[activePage]} / 05
        </span>

        <div className="relative h-48 w-px overflow-hidden bg-gradient-to-b from-transparent via-white/[0.11] to-transparent">
          <span className="animate-rail-up absolute bottom-0 left-0 h-16 w-px bg-gradient-to-t from-transparent via-[#d4eec4]/70 to-transparent" />
        </div>

        <span className="font-mono-meta text-[10px] tracking-[0.18em] text-[#4d4d48] [writing-mode:vertical-rl]">
          {time ? `${time} IST` : 'IST'}
        </span>
      </div>
    </div>
  );
}
