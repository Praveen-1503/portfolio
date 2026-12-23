import { useEffect, useState } from 'react';

interface TypewriterProps {
  phrases: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  holdMs?: number;
  pauseMs?: number;
  className?: string;
}

/**
 * Minimal editorial typewriter cycling concise phrases with a thin blinking caret.
 * Respects prefers-reduced-motion by rendering the first phrase statically.
 */
export function Typewriter({
  phrases,
  typeSpeed = 72,
  deleteSpeed = 38,
  holdMs = 2100,
  pauseMs = 340,
  className = '',
}: TypewriterProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [phase, setPhase] = useState<'holding' | 'deleting' | 'pausing' | 'typing'>('holding');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length <= 1) return;

    const current = phrases[phraseIndex] ?? '';
    let delay = typeSpeed;

    if (phase === 'holding') {
      delay = holdMs;
    } else if (phase === 'deleting') {
      delay = deleteSpeed;
    } else if (phase === 'pausing') {
      delay = pauseMs;
    }

    const timer = window.setTimeout(() => {
      if (phase === 'holding') {
        setPhase('deleting');
      } else if (phase === 'deleting') {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setPhraseIndex((i) => (i + 1) % phrases.length);
          setPhase('pausing');
        }
      } else if (phase === 'pausing') {
        setPhase('typing');
      } else if (phase === 'typing') {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setPhase('holding');
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleteSpeed, holdMs, pauseMs, phase, phraseIndex, phrases, reducedMotion, typeSpeed]);

  const currentPhrase = phrases[phraseIndex] ?? '';
  const displayText = reducedMotion ? phrases[0] ?? '' : currentPhrase.slice(0, charCount);

  return (
    <span className={`inline-flex h-[1.05em] items-center justify-center leading-none ${className}`}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">{displayText || '\u200B'}</span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="animate-caret ml-1 inline-block h-[0.76em] w-[2px] translate-y-[0.03em] rounded-full bg-[#d4eec4]"
        />
      )}
    </span>
  );
}
