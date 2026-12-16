import { useState } from 'react';
import { Mail, MapPin, ArrowUpRight, Check, Copy, GraduationCap } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

/**
 * Dynamic Footer component:
 * - Clean editorial surface with strong ink contrast & lime accents
 * - One-click email copy + Contact Popup trigger + dynamic year
 */
export default function Footer({ onOpenContact }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative z-10 mt-20 border-t border-ink-900/12 bg-canvas-100/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 overflow-hidden rounded-xl border border-ink-900/15 bg-white shadow-sm">
                <img
                  src="/logo.jpg"
                  alt="Huda Saif HS Monogram"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink-950">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lime-700">
                  AI Engineer
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-700">
              {PROFILE.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-ink-700">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-lime-700" />
                {PROFILE.shortUniversity}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-lime-700" />
                Lahore, Pakistan
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-ink-900 transition-colors hover:text-lime-700"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">
              Direct Correspondence
            </h3>
            <div className="flex items-center justify-between gap-2 rounded-xl border border-ink-900/15 bg-white px-3.5 py-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-950 hover:text-lime-700 truncate"
              >
                <Mail className="h-4 w-4 shrink-0 text-lime-700" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email address"
                className="inline-flex items-center gap-1 rounded-lg border border-ink-900/15 bg-canvas-100 px-2.5 py-1 text-xs font-medium text-ink-900 hover:border-lime-600 hover:bg-lime-100 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-lime-700" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ink-950 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-lime-500 hover:text-ink-950"
            >
              <span>Send a Message</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="hairline-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-ink-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-ink-500">
            AI Engineer · UET Lahore
          </p>
        </div>
      </div>
    </footer>
  );
}
