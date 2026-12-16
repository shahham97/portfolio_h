import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, AlertCircle, Mail, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const QUICK_TOPICS = [
  'Research Collaboration',
  'Internship Opportunity',
  'Project Inquiry',
  'General Hello',
];

export default function ContactModal({ isOpen, onClose, initialSubject = '' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    subject: initialSubject || 'Research Collaboration',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [submissionId, setSubmissionId] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        subject: initialSubject || prev.subject || 'Research Collaboration',
      }));
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit your message.');
      }

      setSubmissionId(data.id);
      setStatus('success');
      setForm({
        name: '',
        email: '',
        organization: '',
        subject: 'Research Collaboration',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/55 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-ink-900/15 p-6 sm:p-8 shadow-[0_32px_80px_-20px_rgba(11,15,10,0.35)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime-100 border border-lime-500/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-600" />
                  Direct Inquiry
                </span>
                <h2
                  id="contact-modal-title"
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-950"
                >
                  Start a Conversation
                </h2>
                <p className="mt-1.5 text-sm text-ink-700">
                  Leave your details below or write directly to{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-semibold text-lime-700 underline decoration-lime-500/50 underline-offset-4 hover:text-ink-950"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact popup"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-900/15 bg-canvas-100 text-ink-900 transition-colors hover:border-lime-600 hover:bg-lime-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="hairline-divider my-5" />

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 text-center space-y-4"
              >
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-lime-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-3xl font-bold text-ink-950">
                  Message Received
                </h3>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-700">
                  Thank you for reaching out to Huda Saif. Your note has been delivered
                  {submissionId ? ` (Ref #${submissionId})` : ''}, and she will respond shortly.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="rounded-xl border border-ink-900/20 px-5 py-2.5 text-sm font-semibold text-ink-900 hover:border-lime-600 hover:bg-lime-50 transition-colors"
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl bg-ink-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-lime-500 hover:text-ink-950 transition-colors"
                  >
                    Return to Portfolio
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Quick Topic Chips */}
                <div>
                  <span className="block text-xs font-mono font-semibold uppercase tracking-[0.16em] text-ink-500 mb-2">
                    Topic
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => {
                      const active = form.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, subject: topic }))}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? 'border border-lime-600 bg-lime-200/80 text-ink-950'
                              : 'border border-ink-900/15 bg-canvas-100 text-ink-700 hover:border-lime-600/60'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-ink-900 mb-1.5"
                    >
                      Full Name <span className="text-lime-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Dr. Ayesha Khan"
                      className="w-full rounded-xl border border-ink-900/20 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-ink-900 mb-1.5"
                    >
                      Email Address <span className="text-lime-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-ink-900/20 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-ink-900 mb-1.5"
                    >
                      Organization / University
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-ink-900/20 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-ink-900 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Subject line"
                      className="w-full rounded-xl border border-ink-900/20 bg-white px-4 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-ink-900 mb-1.5"
                  >
                    Message <span className="text-lime-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={8}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your thoughts, research idea, or opportunity..."
                    className="w-full resize-none rounded-xl border border-ink-900/20 bg-white px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-200"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-700">
                    <Mail className="h-3.5 w-3.5 text-lime-700" />
                    <span>Replies sent to your email</span>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-sm transition-all hover:bg-lime-400 disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
