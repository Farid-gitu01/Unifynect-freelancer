function Services({ onOpenProjectModal }) {
  return (
    <section id="services" className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              01 // WHAT WE DO
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.05] text-white">
              Digital Solutions for Your Business.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            We create purposeful websites that help businesses present their services, build credibility, and connect with their audience.
          </p>
        </div>

        {/* Two Symmetrical Dark Charcoal Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* CARD 01: WEBSITE DESIGN & DEVELOPMENT */}
          <div className="studio-card group rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              {/* Top Bar: Icon & Index */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-xl bg-[#080B0A] border border-white/10 group-hover:border-[#A3FF12] flex items-center justify-center transition-colors">
                  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="22" height="16" rx="2" stroke="#A3FF12" strokeWidth="1.8" />
                    <line x1="3" y1="9" x2="25" y2="9" stroke="#A3FF12" strokeWidth="1.5" />
                    <path d="M11 13L8.5 15L11 17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17 13L19.5 15L17 17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="9" y1="24" x2="19" y2="24" stroke="#72D92A" strokeWidth="1.8" strokeLinecap="round" />
                    <line x1="14" y1="20" x2="14" y2="24" stroke="#72D92A" strokeWidth="1.8" />
                  </svg>
                </div>
                <span className="font-mono text-xs tracking-widest text-[#9CA3AF] group-hover:text-[#A3FF12] transition-colors">
                  SVC // 01
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Website Design &amp; Development
              </h3>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed mb-8">
                From business websites to landing pages, we build responsive and user-friendly websites that communicate your brand and make it easier for customers to discover your services.
              </p>

              {/* Interactive Hover-Inspired Visual Schematic: Architectural UI Layer Grid */}
              <div className="schematic-box rounded-xl border p-4 mb-8">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-3">
                  <span>COMPONENT_GRID // ARCHITECTURE</span>
                  <span className="text-[#72D92A] group-hover:text-[#A3FF12]">RESPONSIVE LAYOUT</span>
                </div>
                <div className="grid grid-cols-12 gap-2.5">
                  <div className="col-span-12 h-6 rounded border border-white/10 schematic-accent flex items-center justify-between px-2.5 text-[10px] font-mono text-white/60">
                    <span>NAV_BAR.TSX</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12]" />
                  </div>
                  <div className="col-span-7 h-16 rounded border border-white/10 schematic-accent p-2.5 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-white/50">HERO_VIEWPORT</span>
                    <div className="space-y-1">
                      <div className="h-1.5 w-4/5 rounded bg-white/20 group-hover:bg-[#A3FF12] transition-colors" />
                      <div className="h-1.5 w-3/5 rounded bg-white/10 group-hover:bg-[#72D92A]/70 transition-colors" />
                    </div>
                  </div>
                  <div className="col-span-5 h-16 rounded border border-white/10 schematic-accent p-2.5 flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-white/50">EDGE_CDN</span>
                    <div className="flex items-end gap-1 h-6">
                      <span className="flex-1 h-2 bg-white/15 group-hover:bg-[#72D92A] transition-colors" />
                      <span className="flex-1 h-4 bg-white/15 group-hover:bg-[#72D92A] transition-colors" />
                      <span className="flex-1 h-6 bg-white/20 group-hover:bg-[#A3FF12] transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Deliverables & Action */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Custom website design</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Responsive development</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Service and business pages</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Contact forms and inquiry integration</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Basic on-page SEO setup</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Design & Development')}
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#A3FF12] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Start a Project</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>

          {/* CARD 02: WEBSITE REDESIGN */}
          <div className="studio-card group rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              {/* Top Bar: Icon & Index */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-xl bg-[#080B0A] border border-white/10 group-hover:border-[#A3FF12] flex items-center justify-center transition-colors">
                  <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 10C6.6 6.5 10.1 4 14.2 4C19.3 4 23.5 7.8 24.1 12.7" stroke="#A3FF12" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M21 12.5H24.5V9" stroke="#A3FF12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M23 18C21.4 21.5 17.9 24 13.8 24C8.7 24 4.5 20.2 3.9 15.3" stroke="#72D92A" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M7 15.5H3.5V19" stroke="#72D92A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="11" y="11" width="6" height="6" stroke="#FFFFFF" strokeWidth="1.6" />
                  </svg>
                </div>
                <span className="font-mono text-xs tracking-widest text-[#9CA3AF] group-hover:text-[#A3FF12] transition-colors">
                  SVC // 02
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Website Redesign
              </h3>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed mb-8">
                Give your existing website a clearer structure and a more modern experience. We improve its design, usability, responsiveness, and overall presentation.
              </p>

              {/* Interactive Hover-Inspired Visual Schematic: Legacy Grid -> Modern System Morph */}
              <div className="schematic-box rounded-xl border p-4 mb-8">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-3">
                  <span>TRANSFORMATION_ENGINE // v1 &rarr; v2</span>
                  <span className="text-[#72D92A] group-hover:text-[#A3FF12]">MODERN STRUCTURE</span>
                </div>
                <div className="grid grid-cols-11 gap-2.5 items-center">
                  {/* Legacy Wireframe */}
                  <div className="col-span-5 h-24 rounded border border-dashed border-white/15 p-2.5 flex flex-col justify-between opacity-65 group-hover:opacity-40 transition-opacity">
                    <span className="text-[9px] font-mono text-[#9CA3AF]">LEGACY_UI</span>
                    <div className="space-y-1.5">
                      <div className="h-2 w-full bg-white/10" />
                      <div className="grid grid-cols-2 gap-1">
                        <div className="h-6 bg-white/10" />
                        <div className="h-6 bg-white/10" />
                      </div>
                    </div>
                  </div>

                  {/* Morph Arrow */}
                  <div className="col-span-1 flex items-center justify-center font-mono text-xs text-[#9CA3AF] group-hover:text-[#A3FF12] group-hover:translate-x-0.5 transition-all">
                    &rarr;
                  </div>

                  {/* Modern Flagship Wireframe */}
                  <div className="col-span-5 h-24 rounded border border-white/15 schematic-accent p-2.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-white group-hover:text-[#A3FF12]">MODERN_SYSTEM</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12]" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-4/5 rounded bg-white/25 group-hover:bg-[#A3FF12] transition-colors" />
                      <div className="h-7 rounded border border-white/15 group-hover:border-[#A3FF12]/60 bg-white/[0.03] flex items-center px-2">
                        <span className="text-[8px] font-mono text-white/70 group-hover:text-[#A3FF12]">OPTIMIZED_FLOW</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Deliverables & Action */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Modern visual redesign</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Layout and navigation improvements</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Mobile responsiveness</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Performance and usability improvements</span>
                <span className="px-2.5 py-1 rounded bg-[#080B0A] border border-white/10 text-xs font-medium text-white/90">Basic on-page SEO improvements</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Redesign')}
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#A3FF12] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Request Redesign</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
