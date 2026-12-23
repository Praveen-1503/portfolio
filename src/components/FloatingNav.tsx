import { Briefcase, FileText, FolderKanban, Home, Mail } from 'lucide-react';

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

export function FloatingNav({ activePage, onNavigate }: FloatingNavProps) {
  return (
    <header className="no-print fixed top-5 left-1/2 z-40 -translate-x-1/2 sm:top-7">
      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#111111]/85 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:gap-1.5 sm:p-2"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activePage === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              title={label}
              className={`group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-11 sm:w-11 ${
                isActive
                  ? 'scale-[1.03] bg-[#f4f4f2] text-black shadow-[0_2px_14px_rgba(255,255,255,0.2)]'
                  : 'text-[#8a8a86] hover:bg-white/[0.07] hover:text-[#f4f4f2]'
              }`}
            >
              <Icon
                className="h-[17px] w-[17px] transition-transform duration-200 group-hover:scale-105 sm:h-[18px] sm:w-[18px]"
                strokeWidth={1.75}
              />
              <span className="pointer-events-none absolute -bottom-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/[0.08] bg-[#0f0f0f] px-2 py-0.5 text-[11px] font-medium text-[#d4d4d0] opacity-0 transition-all duration-150 group-hover:translate-y-0.5 group-hover:opacity-100 sm:block">
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
