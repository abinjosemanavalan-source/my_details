import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1200px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className={`glass-floating flex items-center justify-between gap-4 px-3 sm:px-4 h-[60px] transition-all duration-300 ${
            scrolled ? '!bg-[#0A0E17]/88 border-white/20 shadow-[0_18px_50px_rgba(0,0,0,0.55)]' : ''
          }`}
        >
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 min-h-[44px] px-2 rounded-full text-[#F5F7FF] shrink-0"
            aria-label="Abin Jose home"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#368BFF]/30 to-[#8B5CFF]/30 border border-white/20 font-display font-bold text-xs tracking-tight text-[#F5F7FF]">
              {PROFILE.monogram}
            </span>
            <span className="font-display font-semibold text-sm tracking-[0.04em] hidden sm:inline">
              {PROFILE.fullName}
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center min-h-[44px] px-3.5 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                      isActive ? 'text-[#F5F7FF]' : 'text-[#929BAF] hover:text-[#F5F7FF]'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'nav-active-pill'}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-x-1 inset-y-1.5 rounded-full bg-white/[0.09] border border-white/15 -z-10"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-[#F5F7FF] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-navigation"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-2.5 glass-raised p-3"
            >
              <ul className="flex flex-col gap-1" role="list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#368BFF]/20 text-[#F5F7FF] border border-[#368BFF]/35'
                            : 'text-[#C6CEE0] hover:bg-white/[0.06] hover:text-[#F5F7FF]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#368BFF]" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}