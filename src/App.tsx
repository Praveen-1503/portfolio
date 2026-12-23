import { useCallback, useEffect, useState } from 'react';
import { GitHubIcon, LeetCodeIcon } from './components/BrandIcons';
import { CustomCursor } from './components/CustomCursor';
import { FloatingNav, type PageId } from './components/FloatingNav';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeDocument } from './components/ResumeViewer';
import { SideRails } from './components/SideRails';
import { SnowCanvas } from './components/SnowCanvas';
import { PROFILE, type ProjectItem } from './data/profile';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ResumePage } from './pages/ResumePage';
import { WorkPage } from './pages/WorkPage';

const VALID_PAGES: PageId[] = ['home', 'work', 'about', 'resume', 'contact'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [displayedPage, setDisplayedPage] = useState<PageId>(getInitialPage);
  const [transitionStage, setTransitionStage] = useState<'enter' | 'exit'>('enter');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Two-phase silky transition so pages fade/blur out cleanly before the next page enters
  const switchPage = useCallback(
    (next: PageId) => {
      if (next === displayedPage && transitionStage === 'enter') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setActivePage(next);
      setSelectedProject(null);
      setTransitionStage('exit');

      window.setTimeout(() => {
        setDisplayedPage(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setTransitionStage('enter');
      }, 175);
    },
    [displayedPage, transitionStage]
  );

  // Sync with browser back/forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      switchPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [switchPage]);

  // Subtle top scroll-progress hairline
  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [displayedPage]);

  const navigate = useCallback(
    (page: PageId) => {
      const targetHash = page === 'home' ? '' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash || window.location.pathname);
      }
      switchPage(page);
    },
    [switchPage]
  );

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-black text-[#f4f4f2]">
        <CustomCursor />
        <SnowCanvas />
        <SideRails activePage={activePage} />
        {/* Hairline scroll-progress indicator */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 z-50 h-px origin-left bg-[#d4eec4]/65 transition-transform duration-100"
          style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
        />

        <FloatingNav activePage={activePage} onNavigate={navigate} />

        <main
          key={displayedPage}
          className={`relative z-10 flex-1 ${
            transitionStage === 'exit' ? 'animate-page-exit' : 'animate-page-enter'
          }`}
        >
          {displayedPage === 'home' && (
            <HomePage onNavigate={navigate} onSelectProject={setSelectedProject} />
          )}
          {displayedPage === 'work' && <WorkPage onSelectProject={setSelectedProject} />}
          {displayedPage === 'about' && <AboutPage onNavigate={navigate} />}
          {displayedPage === 'resume' && <ResumePage />}
          {displayedPage === 'contact' && <ContactPage />}
        </main>

        {/* Quiet shared footer with mobile bottom-nav clearance */}
        <footer className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center justify-between gap-3 border-t border-white/[0.07] px-5 pt-7 pb-28 text-[12px] text-[#5e5e59] sm:flex-row sm:px-8 sm:pb-7">
          <div className="flex items-center gap-3">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            {PROFILE.socials.github && (
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="text-[#6e6e68] transition-colors hover:text-[#d4eec4]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {PROFILE.socials.leetcode && (
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
                className="text-[#6e6e68] transition-colors hover:text-[#d4eec4]"
              >
                <LeetCodeIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <div className="flex items-center gap-5">
            {VALID_PAGES.filter((p) => p !== activePage).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => navigate(p)}
                className="cursor-pointer capitalize transition-colors hover:text-[#d4d4ce]"
              >
                {p}
              </button>
            ))}
          </div>
          <span>{PROFILE.location}</span>
        </footer>
      </div>

      {/* Case-study detail drawer */}
      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Dedicated print-only target so Cmd/Ctrl+P or Save PDF always outputs 1 clean A4 page */}
      <div className="print-only-resume hidden">
        <ResumeDocument tone="paper" />
      </div>
    </>
  );
}
