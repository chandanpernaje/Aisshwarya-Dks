import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profileData';

function getCurrentScrollY(): number {
  return (
    window.scrollY ||
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0
  );
}

function setImmediateScrollY(y: number) {
  window.scrollTo(0, y);
  if (document.scrollingElement) {
    document.scrollingElement.scrollTop = y;
  } else {
    document.documentElement.scrollTop = y;
    document.body.scrollTop = y;
  }
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const scrollLockUntilRef = useRef<number>(0);
  const scrollRafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const cancelOngoingScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  const scrollToTarget = useCallback(
    (targetId: string) => {
      cancelOngoingScroll();
      setMobileOpen(false);

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const element =
        targetId === 'top' ? null : document.getElementById(targetId);

      if (targetId !== 'top' && !element) return;

      setActiveId(targetId === 'top' ? '' : targetId);
      scrollLockUntilRef.current = Date.now() + 850;

      const barHeight = barRef.current?.offsetHeight ?? 60;
      const startY = getCurrentScrollY();
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      // If rendered inside an auto-height frame where window itself does not scroll, delegate to scrollIntoView
      if (maxScrollY <= 2) {
        const fallbackEl = element ?? document.getElementById('top');
        fallbackEl?.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }

      const rawTargetY =
        targetId === 'top' || !element
          ? 0
          : element.getBoundingClientRect().top + startY - barHeight;

      const targetY = Math.min(maxScrollY, Math.max(0, Math.round(rawTargetY)));
      const distance = targetY - startY;

      if (Math.abs(distance) < 2) {
        return;
      }

      if (prefersReduced) {
        setImmediateScrollY(targetY);
        return;
      }

      const duration = Math.min(750, Math.max(380, Math.abs(distance) * 0.32));
      const startTime = performance.now();
      let checkedFallback = false;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth editorial ease-in-out-cubic
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const nextY = startY + distance * eased;
        setImmediateScrollY(nextY);

        // If window scrolling is prevented by an outer scroll container, fall back to scrollIntoView
        if (!checkedFallback && progress > 0.15) {
          checkedFallback = true;
          const actualY = getCurrentScrollY();
          if (Math.abs(actualY - startY) < 1 && Math.abs(nextY - startY) > 10) {
            scrollRafRef.current = null;
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              document
                .getElementById('top')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            return;
          }
        }

        if (progress < 1) {
          scrollRafRef.current = requestAnimationFrame(step);
        } else {
          setImmediateScrollY(targetY);
          scrollRafRef.current = null;
        }
      };

      scrollRafRef.current = requestAnimationFrame(step);
    },
    [cancelOngoingScroll]
  );

  // Cancel programmatic scroll immediately if the user manually scrolls
  useEffect(() => {
    const onUserInteract = () => {
      if (scrollRafRef.current !== null) {
        cancelOngoingScroll();
        scrollLockUntilRef.current = 0;
      }
    };

    window.addEventListener('wheel', onUserInteract, { passive: true });
    window.addEventListener('touchmove', onUserInteract, { passive: true });
    return () => {
      window.removeEventListener('wheel', onUserInteract);
      window.removeEventListener('touchmove', onUserInteract);
      cancelOngoingScroll();
    };
  }, [cancelOngoingScroll]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  // Track active section cleanly from scroll position
  useEffect(() => {
    const updateScrollState = () => {
      const currentY = getCurrentScrollY();
      setScrolled(currentY > 24);

      if (Date.now() < scrollLockUntilRef.current) return;

      if (currentY < 140) {
        setActiveId('');
        return;
      }

      const nearBottom =
        window.innerHeight + currentY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastItem = PROFILE_DATA.navItems[PROFILE_DATA.navItems.length - 1];
        if (lastItem) {
          setActiveId(lastItem.id);
        }
        return;
      }

      const barHeight = barRef.current?.offsetHeight ?? 60;
      const probeLine = barHeight + window.innerHeight * 0.28;
      let currentSection = '';

      for (const item of PROFILE_DATA.navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeLine) {
          currentSection = item.id;
        }
      }

      if (currentSection) {
        setActiveId(currentSection);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-plum-950/88 shadow-[0_10px_30px_-15px_rgba(18,5,28,0.65)] backdrop-blur-xl'
          : 'border-b border-white/8 bg-plum-950/75 backdrop-blur-md'
      }`}
    >
      {/* Fluid scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-left bg-gradient-to-r from-peach-400 via-peach-300 to-rose-600"
      />

      <div
        ref={barRef}
        className="mx-auto flex h-15 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <button
          type="button"
          onClick={() => scrollToTarget('top')}
          className="cursor-pointer bg-transparent p-0 text-left font-serif text-[1.0625rem] font-medium tracking-[-0.015em] whitespace-nowrap text-white/95 transition-colors hover:text-peach-300 sm:text-[1.15rem]"
        >
          {PROFILE_DATA.brand}
        </button>

        {/* Desktop navigation */}
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {PROFILE_DATA.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    type="button"
                    onClick={() => scrollToTarget(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-block cursor-pointer bg-transparent py-2 text-[0.875rem] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? 'text-peach-300'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-peach-400"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/8 hover:text-peach-300 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile collapsible navigation drawer positioned cleanly beneath the bar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Sections"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full right-0 left-0 overflow-hidden border-t border-white/10 bg-plum-950/96 shadow-[0_20px_40px_-15px_rgba(12,4,20,0.75)] backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col divide-y divide-white/8 px-5 py-2 sm:px-8">
              {PROFILE_DATA.navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.25,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => scrollToTarget(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between bg-transparent text-left text-[0.95rem] font-medium transition-colors ${
                        isActive ? 'text-peach-300' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-peach-400" />
                      )}
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
