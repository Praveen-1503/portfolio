import { Briefcase, FileText, FolderKanban, Home, Mail } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export type PageId = 'home' | 'work' | 'about' | 'resume' | 'contact';

interface FloatingNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'work', label: 'Work', icon: FolderKanban },
  { id: 'about', label: 'About', icon: Briefcase },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Apple Liquid Glass floating navigation pill:
 * - Bottom-docked on mobile (with iOS safe-area clearance)
 * - Top-centered on laptop/desktop
 * - Supports both tap/click AND real press-and-slide scrubbing across icons
 */
export function FloatingNav({ activePage, onNavigate }: FloatingNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isPointerDownRef = useRef(false);
  const previewRef = useRef<PageId>(activePage);

  const [previewPage, setPreviewPage] = useState<PageId>(activePage);
  const [isDragging, setIsDragging] = useState(false);
  const [lens, setLens] = useState<{ x: number; w: number; h: number; ready: boolean }>({
    x: 0,
    w: 44,
    h: 44,
    ready: false,
  });

  const measureForPage = useCallback((page: PageId) => {
    const navEl = navRef.current;
    const btnEl = buttonRefs.current[page];
    if (!navEl || !btnEl) return;

    const navRect = navEl.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();
    setLens({
      x: btnRect.left - navRect.left,
      w: btnRect.width,
      h: btnRect.height,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isDragging) {
      setPreviewPage(activePage);
      previewRef.current = activePage;
      measureForPage(activePage);
    }
  }, [activePage, isDragging, measureForPage]);

  useEffect(() => {
    const onResize = () => measureForPage(activePage);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [activePage, measureForPage]);

  const scrubToClientX = useCallback((clientX: number) => {
    const navEl = navRef.current;
    if (!navEl) return;

    const navRect = navEl.getBoundingClientRect();
    const firstBtn = buttonRefs.current[NAV_ITEMS[0].id];
    const lastBtn = buttonRefs.current[NAV_ITEMS[NAV_ITEMS.length - 1].id];
    if (!firstBtn || !lastBtn) return;

    const firstRect = firstBtn.getBoundingClientRect();
    const lastRect = lastBtn.getBoundingClientRect();

    const btnW = firstRect.width;
    const btnH = firstRect.height;
    const minX = firstRect.left - navRect.left;
    const maxX = lastRect.left - navRect.left;

    // Position the sliding glass droplet directly under the pointer, clamped to the track
    const rawX = clientX - navRect.left - btnW / 2;
    const clampedX = Math.max(minX, Math.min(maxX, rawX));

    setLens({ x: clampedX, w: btnW, h: btnH, ready: true });

    // Determine closest icon center for live highlight & release navigation
    let closestPage: PageId = NAV_ITEMS[0].id;
    let bestDist = Infinity;
    for (const item of NAV_ITEMS) {
      const btn = buttonRefs.current[item.id];
      if (!btn) continue;
      const r = btn.getBoundingClientRect();
      const centerX = r.left + r.width / 2;
      const dist = Math.abs(clientX - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        closestPage = item.id;
      }
    }

    if (closestPage !== previewRef.current) {
      previewRef.current = closestPage;
      setPreviewPage(closestPage);
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    // Only primary mouse button / touch / pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    isPointerDownRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isPointerDownRef.current) return;
    scrubToClientX(e.clientX);
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>, commit: boolean) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const targetPage = previewRef.current;
    setIsDragging(false);

    if (commit) {
      measureForPage(targetPage);
      onNavigate(targetPage);
    } else {
      previewRef.current = activePage;
      setPreviewPage(activePage);
      measureForPage(activePage);
    }
  };

  const highlightedPage = isDragging ? previewPage : activePage;

  return (
    <header className="no-print fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 sm:top-6 sm:bottom-auto">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        data-cursor="interactive"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, true)}
        onPointerCancel={(e) => finishDrag(e, false)}
        className="liquid-glass-nav relative flex touch-none select-none items-center gap-1 rounded-full p-1.5 sm:gap-1.5 sm:p-2"
      >
        {/* Sliding specular Liquid Glass active pill */}
        <span
          aria-hidden="true"
          style={{
            width: `${lens.w}px`,
            height: `${lens.h}px`,
            transform: `translate3d(${lens.x}px, 0, 0) scale(${isDragging ? 1.1 : 1})`,
          }}
          className={`liquid-glass-lens pointer-events-none absolute top-1.5 left-0 rounded-full sm:top-2 ${
            isDragging ? 'liquid-glass-lens-active' : ''
          } ${lens.ready ? 'opacity-100' : 'opacity-0'}`}
        />

        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isHighlighted = highlightedPage === id;
          const isCurrent = activePage === id;

          return (
            <button
              key={id}
              ref={(el) => {
                buttonRefs.current[id] = el;
              }}
              type="button"
              onClick={(e) => {
                // Only handle keyboard/assistive clicks directly; pointer clicks finish via finishDrag
                if (e.detail === 0) {
                  onNavigate(id);
                }
              }}
              aria-label={label}
              aria-current={isCurrent ? 'page' : undefined}
              title={label}
              className={`group relative z-10 flex h-11 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 sm:h-11 sm:w-11 ${
                isHighlighted
                  ? 'text-[#f8f9f7]'
                  : 'text-[#9b9b96] hover:text-[#f4f4f2]'
              }`}
            >
              <Icon
                className={`pointer-events-none h-[18px] w-[18px] transition-transform duration-200 ${
                  isHighlighted
                    ? isDragging
                      ? 'scale-[1.16] drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]'
                      : 'scale-105 drop-shadow-[0_0_8px_rgba(255,255,255,0.28)]'
                    : 'group-hover:scale-110'
                }`}
                strokeWidth={isHighlighted ? 2 : 1.7}
              />

              {/* Subtle tooltip: floats below on desktop only while not actively dragging */}
              {!isDragging && (
                <span className="liquid-glass-tooltip pointer-events-none absolute -bottom-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#e8eae5] opacity-0 transition-all duration-200 group-hover:translate-y-0.5 group-hover:opacity-100 sm:block">
                  {label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
