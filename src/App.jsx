import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  GraduationCap,
  Mail,
} from 'lucide-react';
import ScrollTideCanvas from './components/ScrollTideCanvas';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ProjectDetailModal from './components/ProjectDetailModal';
import { AI_PILLARS, CREDENTIALS, PROFILE, PROJECTS } from './data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const openContact = (subject = '') => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const handleProjectInquiry = (projectTitle) => {
    setSelectedProject(null);
    openContact(`Inquiry: ${projectTitle}`);
  };

  return (
    <div className="relative min-h-screen text-ink-950">
      {/* Simple, elegant scroll-reactive 3D sculpture */}
      <ScrollTideCanvas />

      {/* Dynamic Header Component */}
      <Header onOpenContact={openContact} />

      <main className="relative z-10">
        {/* ================= HERO / OVERVIEW ================= */}
        <section
          id="overview"
          className="relative flex min-h-screen flex-col justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16"
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-3xl">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0.05}
                className="inline-flex items-center gap-2.5 rounded-full border border-lime-600/35 bg-lime-100/90 px-4 py-1.5 backdrop-blur-sm"
              >
                <span className="h-2 w-2 rounded-full bg-lime-600" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-800">
                  {PROFILE.role} · {PROFILE.shortUniversity}
                </span>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0.14}
                className="mt-7 font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold leading-[1.03] tracking-tight text-ink-950"
              >
                Designing{' '}
                <span className="italic font-semibold text-lime-700 underline decoration-lime-400/70 decoration-[3px] underline-offset-8">
                  Intelligent
                </span>{' '}
                Systems with Clarity &amp; Grace.
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0.26}
                className="mt-7 max-w-2xl border-l-2 border-lime-500 pl-5 text-base sm:text-lg leading-relaxed text-ink-900"
              >
                {PROFILE.heroSubtitle}
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0.36}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => openContact()}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-lime-500 px-7 py-3.5 text-sm font-bold text-ink-950 shadow-[0_14px_32px_-12px_rgba(92,150,12,0.55)] transition-all duration-300 hover:bg-lime-400 hover:-translate-y-0.5"
                >
                  <span>Contact Huda Saif</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 bg-white/95 px-6 py-3.5 text-sm font-semibold text-ink-950 backdrop-blur-sm transition-all duration-300 hover:border-lime-600 hover:bg-lime-50"
                >
                  <span>Explore Projects</span>
                  <ChevronDown className="h-4 w-4 text-lime-700" />
                </a>
              </motion.div>
            </div>

            {/* Academic Highlights Strip */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0.48}
              className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card surface-card-hover rounded-2xl px-5 py-4 border-t-2 border-t-lime-500/80"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-lime-700">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-ink-950">
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= ABOUT / INTRODUCTION & FOCUS AREAS ================= */}
        <section
          id="story"
          className="relative border-y border-ink-900/[0.08] bg-canvas-100/80 backdrop-blur-[2px] px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Editorial Narrative */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                variants={fadeUp}
                className="lg:col-span-6 space-y-6"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-lime-700">
                  01 / Introduction &amp; Vision
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-ink-950">
                  {PROFILE.introHeadline}
                </h2>
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-900">
                  {PROFILE.introParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Personal Journey Card */}
                <div className="surface-card rounded-2xl p-6 border-l-4 border-l-lime-500">
                  <div className="flex items-center gap-2 text-lime-700">
                    <GraduationCap className="h-4 w-4" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Academic Journey
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink-950">
                    {PROFILE.storyTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                    {PROFILE.storyBody}
                  </p>
                </div>
              </motion.div>

              {/* Core Focus Pillars */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AI_PILLARS.map((pillar, idx) => (
                  <motion.div
                    key={pillar.number}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.08 }}
                    variants={fadeUp}
                    custom={idx * 0.07}
                    className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-lime-700">
                          {pillar.number}
                        </span>
                        <span className="h-1.5 w-7 rounded-full bg-lime-400" />
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-lime-100/90 border border-lime-500/25 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROJECTS SHOWCASE ================= */}
        <section id="projects" className="relative px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={fadeUp}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-lime-700">
                  02 / Selected Work
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink-950">
                  Research, Analytics &amp;{' '}
                  <span className="italic font-semibold text-lime-700">
                    Applied Studies
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-ink-700">
                Each project reflects hands-on work in machine learning, statistical data
                analysis, and undergraduate AI research at UET Lahore.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.08 }}
                  variants={fadeUp}
                  custom={idx * 0.07}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer surface-card surface-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-lime-700">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-canvas-200 px-3 py-0.5 font-mono text-[11px] font-semibold text-ink-900">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-bold text-ink-950 transition-colors group-hover:text-lime-700">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink-700">
                      {project.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-ink-900/10 bg-canvas-100 px-3.5 py-2.5"
                        >
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                            {m.label}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-ink-950">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-ink-900/10 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-lime-100 border border-lime-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-ink-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-950 group-hover:text-lime-700 transition-colors">
                      <span>Read Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CREDENTIALS & HONORS ================= */}
        <section
          id="credentials"
          className="relative border-t border-ink-900/[0.08] bg-canvas-100/80 backdrop-blur-[2px] px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={fadeUp}
              className="max-w-2xl mb-14"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-lime-700">
                03 / Honors &amp; Certifications
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink-950">
                Academic Credentials &amp;{' '}
                <span className="italic font-semibold text-lime-700">
                  Recognition
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-700">
                A curated record of accredited coursework, competitive distinctions, and student
                society engagement supporting my BS Artificial Intelligence studies.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CREDENTIALS.map((cred, idx) => (
                <motion.div
                  key={cred.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.08 }}
                  variants={fadeUp}
                  custom={idx * 0.07}
                  className="surface-card surface-card-hover rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded-full bg-lime-100 border border-lime-500/30 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-lime-800">
                      {cred.badge}
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold text-ink-950">
                      {cred.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-lime-700">
                      {cred.issuer}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-ink-700">
                      {cred.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-ink-900/10">
                    <button
                      type="button"
                      onClick={() => openContact(`Credential Verification: ${cred.title}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-950 hover:text-lime-700 transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5 text-lime-700" />
                      <span>Request Verified Copy</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SIGNATURE CLOSING CTA ================= */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={fadeUp}
              className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-8 py-12 sm:p-16 text-center text-white shadow-[0_28px_70px_-24px_rgba(11,15,10,0.45)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-10 h-60 w-60 rounded-full bg-lime-400/20 blur-3xl"
              />
              <p className="relative font-mono text-xs font-semibold uppercase tracking-[0.22em] text-lime-300">
                Let’s Connect
              </p>
              <h2 className="relative mt-4 font-display text-4xl sm:text-5xl font-bold text-white">
                Have a Research Idea, Internship, or{' '}
                <span className="italic font-semibold text-lime-300">Opportunity?</span>
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-canvas-200">
                I welcome thoughtful conversations with professors, mentors, and teams. Share your
                message through the quick form below and I will get back to you promptly.
              </p>
              <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openContact()}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-lime-400 px-8 py-3.5 text-sm font-bold text-ink-950 transition-all hover:bg-lime-300 hover:-translate-y-0.5"
                >
                  <span>Open Contact Form</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:border-lime-400 hover:text-lime-300 transition-colors"
                >
                  <Mail className="h-4 w-4 text-lime-300" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Dynamic Footer Component */}
      <Footer onOpenContact={openContact} />

      {/* Contact Popup Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialSubject={contactSubject}
      />

      {/* Project Deep-Dive Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleProjectInquiry}
      />
    </div>
  );
}
