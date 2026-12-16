import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-ink-900/10 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-700">
                  {project.category} · {project.year}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink-950"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-900/10 bg-canvas-100 text-ink-700 hover:border-lime-500 hover:text-ink-950 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="hairline-divider my-5" />

            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-400 mb-2">
                  Abstract &amp; Methodology
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-ink-700">
                  {project.abstract}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-400 mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-lime-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-400 mb-2.5">
                  Technologies &amp; Methods
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink-900/10 bg-canvas-100 px-3 py-1 text-xs font-medium text-ink-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-ink-900/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-ink-900/15 px-4 py-2.5 text-sm text-ink-700 hover:border-ink-900/30 hover:text-ink-950 transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onInquire(project.title)}
                className="inline-flex items-center gap-2 rounded-xl bg-lime-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-lime-400"
              >
                <span>Request Full Document / Discuss</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
