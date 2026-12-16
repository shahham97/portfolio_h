import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

/**
 * Dynamic Header component:
 * - Crisp white glass bar with high-contrast ink typography & lime progress bar
 * - Tracks active section automatically via IntersectionObserver
 */
export default function Header({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Minimal lime scroll progress bar */}
      <div className="h-[3px] w-full bg-canvas-200/80">
        <div
          className="h-full bg-lime-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-3.5">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled
              ? 'surface-card shadow-[0_14px_36px_-18px_rgba(11,15,10,0.18)]'
              : 'bg-white/85 backdrop-blur-md border border-ink-900/10'
          }`}
        >
          {/* Brand Logo + Identity */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('overview');
            }}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-ink-900/15 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src="/logo.jpg"
                alt="Huda Saif HS Monogram Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-xl font-bold tracking-tight text-ink-950">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-lime-700">
                AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Dynamic Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-250 ${
                    isActive ? 'text-ink-950 font-semibold' : 'text-ink-700 hover:text-ink-950'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 bottom-1 h-[2.5px] rounded-full bg-lime-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Contact Popup Trigger */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-lime-500 hover:text-ink-950"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-900/15 bg-white text-ink-950"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="md:hidden mx-4 mt-2 rounded-2xl surface-card p-5 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-lime-100 text-ink-950'
                        : 'text-ink-700 hover:bg-canvas-200'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-lime-600" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-ink-900/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-500 px-4 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-lime-400"
              >
                <span>Open Contact Form</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
