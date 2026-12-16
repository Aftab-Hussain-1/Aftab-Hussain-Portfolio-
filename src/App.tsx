import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Send,
  Sun,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { CertificateModal } from './components/CertificateModal';
import { HeroAvatar } from './components/HeroAvatar';
import { Navbar } from './components/Navbar';
import { ProjectIllustration } from './components/ProjectIllustration';
import { ProjectModal } from './components/ProjectModal';
import {
  ABOUT,
  CERTIFICATES,
  type CertificateItem,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type ProjectItem,
  SKILLS,
} from './data/portfolioData';
import { downloadPortfolioCv } from './utils/downloadCv';

type ThemeMode = 'light' | 'dark';
type SkillFilter = 'all' | 'security' | 'development';
type ProjectFilter = 'all' | 'security' | 'web';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);

  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadCv = () => {
    downloadPortfolioCv();
    setCvDownloaded(true);
    window.setTimeout(() => setCvDownloaded(false), 3000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formName.trim();
    const trimmedEmail = formEmail.trim();
    const trimmedMessage = formMessage.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormName('');
    setFormEmail('');
    setFormMessage('');
    setFormError('');
    setFormSubmitted(false);
  };

  const filteredSkills =
    skillFilter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === skillFilter);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === projectFilter);

  return (
    <div className="min-h-screen bg-[#EBF1F8] text-slate-900 transition-colors duration-150 dark:bg-[#0B162C] dark:text-slate-100">
      <Navbar activeSection={activeSection} onDownloadCv={handleDownloadCv} />

      <main>
        {/* A. Home Section */}
        <section id="home" className="relative overflow-hidden">
          {/* Subtle Atmospheric Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-teal-500/[0.08] via-sky-500/[0.03] to-transparent dark:from-teal-400/[0.09] dark:via-sky-500/[0.04]"
          />

          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left Typographic Hierarchy */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D5DFEC] bg-white p-8 dark:border-[#24395E] dark:bg-[#132240] sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-teal-700 dark:text-teal-400">
                    {PROFILE.kicker}
                  </p>

                  <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                    {PROFILE.fullName}
                  </h1>

                  <p className="mt-2 font-display text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl">
                    {PROFILE.designation}
                  </p>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {PROFILE.introduction}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D5DFEC] pt-6 dark:border-[#24395E]">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 dark:focus-visible:ring-offset-[#132240] whitespace-nowrap shrink-0"
                    >
                      Explore My Work
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleDownloadCv}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D5DFEC] bg-[#EBF1F8] px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-teal-600/50 hover:bg-[#DFE8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-100 dark:hover:border-teal-400/50 dark:hover:bg-[#0E1B34] whitespace-nowrap shrink-0"
                    >
                      {cvDownloaded ? (
                        <>
                          <Check className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                          CV Downloaded
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4" />
                          Download CV
                        </>
                      )}
                    </button>
                  </div>

                  {/* Theme Switcher Segmented Control */}
                  <div
                    role="group"
                    aria-label="Color theme"
                    className="inline-flex items-center rounded-lg border border-[#D5DFEC] bg-[#EBF1F8] p-1 dark:border-[#24395E] dark:bg-[#0B162C]"
                  >
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      aria-pressed={theme === 'light'}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        theme === 'light'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" />
                      Light
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      aria-pressed={theme === 'dark'}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        theme === 'dark'
                          ? 'bg-[#1C3054] text-teal-300 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" />
                      Dark
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Visual Portrait Column */}
              <div className="lg:col-span-5">
                <HeroAvatar />
              </div>
            </div>

            {/* Full-Width 4-Column Summary Strip below Hero Split */}
            <div className="mt-8 grid grid-cols-2 divide-x divide-y divide-[#D5DFEC] overflow-hidden rounded-2xl border border-[#D5DFEC] bg-white dark:divide-[#24395E] dark:border-[#24395E] dark:bg-[#132240] lg:grid-cols-4 lg:divide-y-0">
              {PROFILE.metrics.map((metric) => (
                <div key={metric.label} className="px-6 py-5">
                  <div className="font-mono text-2xl font-semibold tracking-tight text-teal-700 tabular-nums dark:text-teal-400">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-300">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* B. About Me & Work Experience Section */}
        <section
          id="about"
          className="border-t border-[#D5DFEC] bg-[#F7FAFD] py-20 dark:border-[#24395E] dark:bg-[#0E1B34]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Profile</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  About Me
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Security-first front-end developer and digital forensics specialist based in {PROFILE.location}.
                </p>
              </div>

              <div className="space-y-6 lg:col-span-8">
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {ABOUT.summary}
                </p>

                <div className="grid grid-cols-1 gap-6 border-t border-[#D5DFEC] pt-6 dark:border-[#24395E] sm:grid-cols-2">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                      Core Competencies
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {ABOUT.coreCompetencies.join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                        Languages
                      </h3>
                      <ul className="mt-1.5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                        {ABOUT.languages.map((lang) => (
                          <li key={lang.name}>
                            <span className="font-medium text-slate-900 dark:text-white">{lang.name}</span>
                            <span aria-hidden="true"> — </span>
                            <span>{lang.level}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                        Interests
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {ABOUT.interests.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Work Experience Timeline */}
            <div className="mt-16 border-t border-[#D5DFEC] pt-14 dark:border-[#24395E]">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Career History</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Work Experience
                </h3>
              </div>

              <div className="mt-8 divide-y divide-[#D5DFEC] overflow-hidden rounded-2xl border border-[#D5DFEC] bg-white dark:divide-[#24395E] dark:border-[#24395E] dark:bg-[#132240]">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-4 p-6 sm:p-8 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:col-span-4">
                      <div className="font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                        {item.period}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.organization}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.location}</div>
                    </div>

                    <div className="lg:col-span-8">
                      <h4 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {item.role}
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. Skills Section */}
        <section id="skills" className="border-t border-[#D5DFEC] py-20 dark:border-[#24395E]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Capabilities</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Technical Skills
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">
                  Core digital forensics, threat analysis, and front-end web engineering skills applied in production and law-enforcement internships.
                </p>
              </div>

              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter technical skills"
                className="inline-flex items-center gap-1 self-start rounded-lg border border-[#D5DFEC] bg-white p-1 dark:border-[#24395E] dark:bg-[#132240]"
              >
                {[
                  { id: 'all', label: 'All Skills' },
                  { id: 'security', label: 'Cyber Security' },
                  { id: 'development', label: 'Development & Other' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={skillFilter === tab.id}
                    onClick={() => setSkillFilter(tab.id as SkillFilter)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      skillFilter === tab.id
                        ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-xl border border-[#D5DFEC] bg-white p-6 dark:border-[#24395E] dark:bg-[#132240]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                        {skill.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {skill.category === 'security' ? 'Cyber Security & Forensics' : 'Front-End & Digital Craft'}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Indicator */}
                  <div
                    className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#0B162C]"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency ${skill.level}%`}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-700 to-teal-500 transition-all duration-300 dark:from-teal-500 dark:to-cyan-400"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {skill.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D. Projects Section */}
        <section
          id="projects"
          className="border-t border-[#D5DFEC] bg-[#F7FAFD] py-20 dark:border-[#24395E] dark:bg-[#0E1B34]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Selected Work</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Featured Projects
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">
                  Security training tools, web booking platforms, and database applications. Click any card for full details.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects"
                className="inline-flex items-center gap-1 self-start rounded-lg border border-[#D5DFEC] bg-white p-1 dark:border-[#24395E] dark:bg-[#132240]"
              >
                {[
                  { id: 'all', label: 'All Projects' },
                  { id: 'security', label: 'Security Tools' },
                  { id: 'web', label: 'Web & Software' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab.id}
                    onClick={() => setProjectFilter(tab.id as ProjectFilter)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      projectFilter === tab.id
                        ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#D5DFEC] bg-white transition-transform duration-150 ease-out hover:-translate-y-1 hover:border-teal-600/60 dark:border-[#24395E] dark:bg-[#132240] dark:hover:border-teal-400/60"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                  >
                    <ProjectIllustration variant={project.illustration} title={project.title} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.technologies.slice(0, 2).join(' · ')}</span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#D5DFEC] pt-4 dark:border-[#24395E]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-teal-400 dark:hover:text-teal-300 whitespace-nowrap"
                      >
                        Details
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* E. Education & Certificates Section */}
        <section id="education" className="border-t border-[#D5DFEC] py-20 dark:border-[#24395E]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Academic Background</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Education &amp; Credentials
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Formal degree studies in Digital Forensics &amp; Cyber Security paired with verified technical certifications.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#D5DFEC] overflow-hidden rounded-2xl border border-[#D5DFEC] bg-white dark:divide-[#24395E] dark:border-[#24395E] dark:bg-[#132240]">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="grid grid-cols-1 gap-4 p-6 sm:p-8 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-4">
                    <div className="font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                      {edu.period}
                    </div>
                    <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {edu.institution}
                    </div>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{edu.location}</div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certificates & Credentials */}
            <div className="mt-12">
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                Certificates &amp; Credentials
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {CERTIFICATES.map((cert) =>
                  cert.imagePath ? (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#D5DFEC] bg-white p-5 text-left transition-colors hover:border-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#132240] dark:hover:border-teal-400"
                    >
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" />
                      <div>
                        <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {cert.issuer}
                          {cert.credentialId ? ` · ${cert.credentialId}` : ''}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div
                      key={cert.id}
                      className="flex items-start gap-3 rounded-xl border border-[#D5DFEC] bg-white p-5 dark:border-[#24395E] dark:bg-[#132240]"
                    >
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" />
                      <div>
                        <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* F. Contact Section */}
        <section
          id="contact"
          className="border-t border-[#D5DFEC] bg-[#F7FAFD] py-20 dark:border-[#24395E] dark:bg-[#0E1B34]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Contact Information & Links */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Get in Touch</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Contact Me
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Available for Cyber Security, SOC Analyst, Digital Forensics, and Front-End Web Development opportunities.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="rounded-xl border border-[#D5DFEC] bg-white p-4 dark:border-[#24395E] dark:bg-[#132240]">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email Address
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex min-w-0 items-center gap-2 truncate text-sm font-semibold text-slate-950 hover:text-teal-700 dark:text-white dark:hover:text-teal-400"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                        <span className="truncate">{PROFILE.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D5DFEC] bg-[#EBF1F8] px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600/50 hover:bg-[#DFE8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:bg-[#0E1B34] whitespace-nowrap shrink-0"
                      >
                        {emailCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#D5DFEC] bg-white p-4 dark:border-[#24395E] dark:bg-[#132240]">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Phone &amp; Location
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-slate-950 dark:text-white">
                      <a
                        href={`tel:${PROFILE.phone}`}
                        className="inline-flex items-center gap-2 font-mono tabular-nums hover:text-teal-700 dark:hover:text-teal-400"
                      >
                        <Phone className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                        {PROFILE.phone}
                      </a>
                      <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#D5DFEC] bg-white p-4 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#132240] dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-400"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        GitHub
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#D5DFEC] bg-white p-4 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#132240] dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-400"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#D5DFEC] bg-white p-4 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#24395E] dark:bg-[#132240] dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-400"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Website
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#D5DFEC] bg-white p-6 dark:border-[#24395E] dark:bg-[#132240] sm:p-8">
                  {formSubmitted ? (
                    <div className="py-6">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950">
                        <Check className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-white">
                        Message Ready to Send
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        Thank you, {formName}. Your inquiry has been validated. You can open it in your mail client or send another note below.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                            `Portfolio Inquiry from ${formName}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formName}\nEmail: ${formEmail}\n\n${formMessage}`
                          )}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 whitespace-nowrap"
                        >
                          <Mail className="h-4 w-4" />
                          Open in Email App
                        </a>
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="inline-flex cursor-pointer items-center rounded-lg border border-[#D5DFEC] bg-[#EBF1F8] px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#DFE8F3] dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-200 dark:hover:bg-[#0E1B34] whitespace-nowrap"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            placeholder="Alex Morgan"
                            className="mt-1.5 w-full rounded-lg border border-[#D5DFEC] bg-[#F7FAFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            placeholder="alex@example.com"
                            className="mt-1.5 w-full rounded-lg border border-[#D5DFEC] bg-[#F7FAFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder="Share details about your project, security assessment, or role..."
                          className="mt-1.5 w-full resize-y rounded-lg border border-[#D5DFEC] bg-[#F7FAFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-[#24395E] dark:bg-[#0B162C] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/20"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 whitespace-nowrap"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D5DFEC] py-8 dark:border-[#24395E]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.designation}
          </div>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-teal-700 dark:hover:text-teal-400">
              Home
            </a>
            <a href="#projects" className="hover:text-teal-700 dark:hover:text-teal-400">
              Projects
            </a>
            <a href="#contact" className="hover:text-teal-700 dark:hover:text-teal-400">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
      <BackToTop />
    </div>
  );
}
