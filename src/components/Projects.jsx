function Projects() {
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

        {/* Honest Empty State — Concept Portfolio Coming Soon */}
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
      </div>
    </section>
  );
}

export default Projects;
