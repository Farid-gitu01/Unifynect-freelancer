import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchPublicPortfolio,
  getSafeGithubUrl,
  getSafeHttpUrl,
} from '../services/portfolioService.js';

const REVALIDATE_INTERVAL_MS = 15000;

const COVER_THEME_CLASSES = {
  lime: 'from-[#1F1D19] to-[#111113]',
  amber: 'from-[#241E17] to-[#111113]',
  emerald: 'from-[#1A1C1A] to-[#111113]',
  slate: 'from-[#1A1B20] to-[#111113]',
  teal: 'from-[#1A1E1E] to-[#111113]',
};

function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeImage = getSafeHttpUrl(project.coverImageUrl);
  const safeLiveUrl = getSafeHttpUrl(project.projectUrl);
  const safeGithubUrl = getSafeGithubUrl(project.githubUrl);
  const showImage = Boolean(safeImage) && !imgFailed;
  const themeClass = COVER_THEME_CLASSES[project.coverTheme] || COVER_THEME_CLASSES.lime;

  useEffect(() => {
    setImgFailed(false);
  }, [project.coverImageUrl]);

  return (
    <article className="studio-card group rounded-2xl overflow-hidden flex flex-col">
      {/* Clean Thumbnail Presentation */}
      <div className={`relative aspect-[16/10] w-full bg-gradient-to-br ${themeClass} border-b border-[rgba(214,183,122,0.14)] overflow-hidden`}>
        {showImage ? (
          <img
            src={safeImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-8">
            <span className="font-display text-xl font-bold tracking-[-0.02em] text-[#F7F4ED]/80 text-center line-clamp-2">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Editorial Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em]">
            <span className="text-[#D6B77A]">{project.category}</span>
            <div className="flex items-center gap-2 text-[#A6A19A]">
              {project.isDemoShowcase && <span>Concept</span>}
              {project.featured && <span className="text-[#E8D5A8]">Featured</span>}
            </div>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F7F4ED] group-hover:text-[#E8D5A8] transition-colors line-clamp-2">
            {project.title}
          </h3>

          <p className="text-sm text-[#A6A19A] leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {Array.isArray(project.techStack) && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#0B0B0D] border border-[rgba(214,183,122,0.14)] font-mono text-[10px] text-[#F7F4ED]/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {(safeLiveUrl || safeGithubUrl) && (
          <div className="pt-4 border-t border-[rgba(214,183,122,0.14)] flex flex-wrap items-center gap-3">
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display text-xs font-bold uppercase tracking-[0.06em] hover:bg-[#E8D5A8] transition-colors"
              >
                <span>Live Preview</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            )}
            {safeGithubUrl && (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.24)] text-[#F7F4ED] font-display text-xs font-semibold uppercase tracking-[0.06em] hover:border-[#D6B77A] hover:text-[#E8D5A8] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function PortfolioSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" aria-busy="true" aria-label="Loading portfolio projects">
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.14)] overflow-hidden animate-pulse"
        >
          <div className="aspect-[16/10] w-full bg-[#121214]" />
          <div className="p-6 space-y-4">
            <div className="h-3 w-24 rounded bg-[#D6B77A]/20" />
            <div className="h-5 w-2/3 rounded bg-[#F7F4ED]/10" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-[#F7F4ED]/[0.07]" />
              <div className="h-3.5 w-4/5 rounded bg-[#F7F4ED]/[0.07]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const lastFetchedRef = useRef(0);
  const abortRef = useRef(null);

  const loadPortfolio = useCallback(async ({ silent = false } = {}) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    if (!silent) {
      setLoading(true);
      setError('');
    }

    try {
      const items = await fetchPublicPortfolio({ signal: controller.signal });
      if (!controller.signal.aborted) {
        setProjects(items);
        setError('');
        lastFetchedRef.current = Date.now();
      }
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) return;
      if (!silent) {
        setError(err?.message || 'Unable to load portfolio projects right now.');
      }
    } finally {
      if (!controller.signal.aborted && !silent) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadPortfolio({ silent: false });

    const handleRevalidate = () => {
      if (document.visibilityState === 'hidden') return;
      if (Date.now() - lastFetchedRef.current < REVALIDATE_INTERVAL_MS) return;
      loadPortfolio({ silent: true });
    };

    window.addEventListener('focus', handleRevalidate);
    document.addEventListener('visibilitychange', handleRevalidate);

    return () => {
      window.removeEventListener('focus', handleRevalidate);
      document.removeEventListener('visibilitychange', handleRevalidate);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [loadPortfolio]);

  return (
    <section
      id="projects"
      className="bg-[#0B0B0D] py-20 lg:py-32 border-t border-[rgba(214,183,122,0.18)]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#D6B77A] mb-3">
              02 // Selected Work
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F7F4ED]">
              Ideas Turned Into Digital Experiences.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A6A19A] max-w-md leading-relaxed">
            Explore website concepts and digital experiences created to demonstrate our approach to design, functionality, and user experience.
          </p>
        </div>

        {/* Dynamic Portfolio Content */}
        {loading ? (
          <PortfolioSkeleton />
        ) : error ? (
          <div className="rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.2)] px-8 py-14 text-center">
            <div className="max-w-md mx-auto space-y-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6B77A]">
                Temporarily Unavailable
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7F4ED]">
                Unable to Load Portfolio
              </h3>
              <p className="text-sm text-[#A6A19A] leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={() => loadPortfolio({ silent: false })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#E8D5A8] transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.2)] px-8 py-16 sm:px-16 sm:py-24 text-center">
            <div className="max-w-xl mx-auto space-y-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B77A]">
                Concept Projects — Coming Soon
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F7F4ED]">
                Concept Portfolio in Progress
              </h3>

              <p className="text-sm sm:text-base text-[#A6A19A] leading-relaxed">
                Our concept portfolio is currently being developed. Check back soon to explore our work.
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#A6A19A]">
                <span className="px-3 py-1 rounded-full bg-[#0B0B0D] border border-[rgba(214,183,122,0.16)]">Restaurants &amp; Cafes</span>
                <span className="px-3 py-1 rounded-full bg-[#0B0B0D] border border-[rgba(214,183,122,0.16)]">Gyms &amp; Fitness</span>
                <span className="px-3 py-1 rounded-full bg-[#0B0B0D] border border-[rgba(214,183,122,0.16)]">Clinics &amp; Healthcare</span>
                <span className="px-3 py-1 rounded-full bg-[#0B0B0D] border border-[rgba(214,183,122,0.16)]">Startups</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.slug || project.title} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
