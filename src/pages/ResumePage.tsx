import { useState } from 'react';
import { Download, Moon, Printer, Sun } from 'lucide-react';
import { ResumeDocument } from '../components/ResumeViewer';
import { PROFILE } from '../data/profile';

export function ResumePage() {
  const [tone, setTone] = useState<'dark' | 'paper'>('dark');

  return (
    <div className="mx-auto max-w-[920px] px-4 pt-14 pb-16 sm:px-8 sm:pt-40 sm:pb-28">
      {/* Header + Controls */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-meta animate-rise mb-3 text-[11px] uppercase tracking-[0.14em] text-[#6d6d68]">
            Resume
          </p>
          <h1 className="font-serif-display animate-rise-delay-1 text-[48px] leading-[1.0] font-normal tracking-[-0.02em] text-[#f4f4f2] sm:text-[64px]">
            Curriculum <span className="text-[#80807b]">vitae.</span>
          </h1>
        </div>

        <div className="animate-rise-delay-2 flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setTone((t) => (t === 'paper' ? 'dark' : 'paper'))}
            aria-label={tone === 'paper' ? 'Switch to dark view' : 'Switch to paper view'}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-white/[0.11] bg-[#121212] px-3 text-xs font-medium text-[#d4d4ce] transition-colors hover:border-white/25 hover:text-white"
          >
            {tone === 'paper' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span>{tone === 'paper' ? 'Dark' : 'Paper'}</span>
          </button>

          {PROFILE.resumePdfUrl ? (
            <a
              href={PROFILE.resumePdfUrl}
              download
              className="cta-sage inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-4 text-xs font-medium"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="cta-sage inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[10px] px-4 text-xs font-medium"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="sm:hidden">Save PDF</span>
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Live A4 document */}
      <div className="animate-rise-delay-3">
        <ResumeDocument tone={tone} />
      </div>
    </div>
  );
}
