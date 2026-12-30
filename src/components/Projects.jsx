import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchPublicPortfolio,
  getSafeGithubUrl,
  getSafeHttpUrl,
} from '../services/portfolioService.js';

const REVALIDATE_INTERVAL_MS = 15000;

const COVER_THEME_CLASSES = {
  lime: 'from-[#172118] via-[#101612] to-[#080B0A]',
  amber: 'from-[#1D1812] via-[#121512] to-[#080B0A]',
  emerald: 'from-[#102019] via-[#0E1512] to-[#080B0A]',
  slate: 'from-[#131A20] via-[#0F1416] to-[#080B0A]',
  teal: 'from-[#101D1C] via-[#0E1413] to-[#080B0A]',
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
    <article className="studio-card group relative rounded-2xl overflow-hidden flex flex-col">
      {/* Thumbnail Area */}
      <div className={`relative aspect-[16/10] w-full bg-gradient-to-br ${themeClass} border-b border-white/[0.08] overflow-hidden`}>
        {showImage ? (
          <img
            src={safeImage}
            alt={project.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <div className="pointer-events-none absolute inset-0 arch-grid opacity-55" />
            <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#A3FF12]/60" />
            <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#A3FF12]/60" />
            <span className="relative font-display text-lg font-bold uppercase tracking-[-0.02em] text-[#F5F7F2]/80 text-center line-clamp-2">
              {project.title}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B0A]/80 via-transparent to-[#080B0A]/25" />

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md bg-[#080B0A]/85 backdrop-blur-sm border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A3FF12]">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.isDemoShowcase && (
              <span className="px-2 py-1 rounded-md bg-[#080B0A]/85 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F5F7F2]/80">
                Concept
              </span>
            )}
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#080B0A]/85 backdrop-blur-sm border border-[#A3FF12]/35 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A3FF12]">
                <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Featured
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#F5F7F2] group-hover:text-[#A3FF12] transition-colors line-clamp-2">
            {project.title}
          </h3>
          <p className="text-sm text-[#9CA3AF] leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {Array.isArray(project.techStack) && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/[0.08] font-mono text-[10px] tracking-[0.04em] text-[#F5F7F2]/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {(safeLiveUrl || safeGithubUrl) && (
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all"
              >
                <span>Live Preview</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            )}
            {safeGithubUrl && (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#080B0A] border border-white/15 text-[#F5F7F2] font-display text-xs font-semibold uppercase tracking-wider hover:border-[#A3FF12] hover:text-[#A3FF12] transition-colors"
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading portfolio projects">
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-[#151A17] border border-white/[0.08] overflow-hidden animate-pulse"
        >
          <div className="aspect-[16/10] w-full bg-[#0E1311] border-b border-white/[0.06]" />
          <div className="p-6 space-y-4">
            <div className="h-5 w-2/3 rounded bg-white/10" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-white/[0.07]" />
              <div className="h-3.5 w-5/6 rounded bg-white/[0.07]" />
              <div className="h-3.5 w-3/4 rounded bg-white/[0.07]" />
            </div>
            <div className="flex gap-2 pt-1">
              <div className="h-6 w-16 rounded bg-[#080B0A] border border-white/[0.06]" />
              <div className="h-6 w-20 rounded bg-[#080B0A] border border-white/[0.06]" />
              <div className="h-6 w-14 rounded bg-[#080B0A] border border-white/[0.06]" />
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

    // Silently revalidate when the visitor returns to the tab so newly published updates appear automatically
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
    <section id="projects" className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              02 // OUR WORK
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.05] text-white">
              Ideas Turned Into Digital Experiences.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            Explore website concepts and digital experiences created to demonstrate our approach to design, functionality, and user experience.
          </p>
        </div>

        {/* Dynamic Portfolio Content */}
        {loading ? (
          <PortfolioSkeleton />
        ) : error ? (
          <div className="relative rounded-2xl bg-[#151A17] border border-white/[0.1] px-8 py-14 text-center overflow-hidden">
            <span className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#A3FF12]" />
            <span className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#A3FF12]" />
            <div className="relative max-w-md mx-auto space-y-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
                Temporarily Unavailable
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#F5F7F2]">
                Unable to Load Portfolio
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={() => loadPortfolio({ silent: false })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="relative rounded-2xl bg-[#151A17] border border-white/[0.1] px-8 py-16 sm:px-16 sm:py-24 text-center overflow-hidden">
            {/* Architectural Corner Brackets */}
            <span className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#A3FF12]" />
            <span className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#A3FF12]" />
            <span className="pointer-events-none absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#A3FF12]" />
            <span className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#A3FF12]" />

            <div className="pointer-events-none absolute inset-0 arch-grid opacity-40" />

            <div className="relative max-w-xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#080B0A] border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#A3FF12] animate-pulse" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
                  Concept Projects — Coming Soon
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-white">
                Concept Portfolio in Progress
              </h3>

              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                Our concept portfolio is currently being developed. Check back soon to explore our work.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-white/50">
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/[0.08]">Restaurants &amp; Cafes</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/[0.08]">Gyms &amp; Fitness</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/[0.08]">Clinics &amp; Healthcare</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/[0.08]">Startups</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
