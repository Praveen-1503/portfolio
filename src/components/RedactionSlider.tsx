import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface FormField {
  label: string;
  value: string;
  tag: string;
}

const SAMPLE_FIELDS: FormField[] = [
  { label: 'Full name', value: 'Aarav Nair', tag: 'PERSON' },
  { label: 'Email address', value: 'aarav.nair@example.com', tag: 'EMAIL' },
  { label: 'Phone number', value: '+91 98765 43210', tag: 'PHONE' },
  { label: 'Residential address', value: '42 Anna Nagar, Chennai 600040', tag: 'LOCATION' },
  { label: 'Account password', value: '••••••••••••', tag: 'DOM:PASSWORD' },
];

function MockForm({ redacted }: { redacted: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0f1012] p-4 sm:p-6">
      {/* Mini browser top chrome */}
      <div>
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <span className="font-mono-meta rounded border border-white/[0.07] bg-black/50 px-2.5 py-0.5 text-[10px] text-[#7c7c77]">
            careers.example.com/apply
          </span>
          <span
            className={`font-mono-meta text-[10px] uppercase tracking-wider ${
              redacted ? 'text-[#d4eec4]' : 'text-[#8a8a86]'
            }`}
          >
            {redacted ? 'Redacted' : 'Raw tab'}
          </span>
        </div>

        {/* Form heading */}
        <div className="mb-3.5">
          <div className="text-[13px] font-medium text-[#e8e8e4] sm:text-[14px]">
            Application Form
          </div>
          <div className="text-[11px] text-[#6d6d68]">
            Local DOM + OCR scan — labels stay readable, values are blacked out.
          </div>
        </div>

        {/* Pixel-locked form fields */}
        <div className="space-y-2">
          {SAMPLE_FIELDS.map((field) => (
            <div
              key={field.label}
              className="grid grid-cols-[120px_1fr] items-center gap-2 rounded-md border border-white/[0.07] bg-[#16171a] px-3 py-2 sm:grid-cols-[150px_1fr]"
            >
              <span className="truncate text-[11px] text-[#8a8a86] sm:text-[11.5px]">
                {field.label}
              </span>
              {redacted ? (
                <div className="flex items-center justify-between gap-2 rounded-[4px] bg-black px-2 py-0.5 ring-1 ring-white/[0.14]">
                  <span className="font-mono-meta truncate text-[10px] tracking-[0.06em] text-[#52524e] select-none">
                    ██████████
                  </span>
                  <span className="font-mono-meta hidden shrink-0 text-[9px] text-[#d4eec4]/80 sm:inline">
                    {field.tag}
                  </span>
                </div>
              ) : (
                <span className="truncate px-2 py-0.5 text-[11.5px] text-[#e4e4e0] sm:text-[12px]">
                  {field.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form action bar */}
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
        <span className="font-mono-meta text-[10px] text-[#64645f]">
          {redacted ? 'Gemini sees labels + layout only' : 'Raw screenshot contains 5 PII fields'}
        </span>
        <span className="rounded-md bg-[#202226] px-3 py-1 text-[11px] font-medium text-[#d4d4ce] ring-1 ring-white/[0.09]">
          Submit
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Before/After redaction comparison slider for Privacy Browser Vision Agent.
 * Uses CSS clip-path so both layers remain pixel-locked at any screen width.
 */
export function RedactionSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPercent((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPercent((p) => Math.min(96, p + 5));
    }
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[13px] font-medium text-[#e4e4e0]">
            Interactive redaction preview
          </h3>
          <p className="text-[12px] text-[#787873]">
            Illustrative mock form — drag to compare the raw page vs. what crosses to Gemini.
          </p>
        </div>
        <div className="flex items-center gap-1.5 font-mono-meta text-[10.5px]">
          <button
            type="button"
            onClick={() => setPercent(96)}
            className={`cursor-pointer rounded-md border px-2 py-1 transition-colors ${
              percent >= 80
                ? 'border-white/25 bg-white/10 text-white'
                : 'border-white/[0.08] text-[#7c7c77] hover:text-white'
            }`}
          >
            Raw
          </button>
          <button
            type="button"
            onClick={() => setPercent(50)}
            className="cursor-pointer rounded-md border border-white/[0.08] px-2 py-1 text-[#7c7c77] transition-colors hover:text-white"
          >
            Split
          </button>
          <button
            type="button"
            onClick={() => setPercent(4)}
            className={`cursor-pointer rounded-md border px-2 py-1 transition-colors ${
              percent <= 20
                ? 'border-[#d4eec4]/45 bg-[#d4eec4]/10 text-[#d4eec4]'
                : 'border-white/[0.08] text-[#7c7c77] hover:text-white'
            }`}
          >
            Redacted
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare raw webpage against redacted screenshot sent to Gemini"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative cursor-ew-resize touch-none select-none overflow-hidden rounded-xl border border-white/[0.11] bg-[#0f1012] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4eec4]/60"
      >
        {/* Base layer: Redacted screenshot (right side) */}
        <MockForm redacted />

        {/* Clipped overlay: Raw unredacted screenshot (left side) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <MockForm redacted={false} />
        </div>

        {/* Vertical divider line & tactile handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#d4eec4]/80 shadow-[0_0_12px_rgba(212,238,196,0.45)]"
          style={{ left: `${percent}%` }}
        >
          <div className="flex h-full items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4eec4]/70 bg-[#0b0c0a] text-[#d4eec4] shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
              <MoveHorizontal className="h-3.5 w-3.5" strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
