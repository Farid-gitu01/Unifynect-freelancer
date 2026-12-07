function Projects({ onOpenPreviewModal }) {
  return (
    <section id="projects" className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              02 // SELECTED PROJECTS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.05] text-white">
              CRAFTED DIGITAL EXPERIENCES
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            Interactive flagship web platforms designed and engineered across hospitality, institutional finance, and direct-to-consumer hardware.
          </p>
        </div>

        {/* 3-Column Project Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PROJECT 1: KŌROKU — Modern Omakase & Fire Dining */}
          <article onClick={() => onOpenPreviewModal('koroku')} className="studio-card group rounded-2xl overflow-hidden flex flex-col cursor-pointer">
            {/* Browser Window Frame */}
            <div className="bg-[#0E1210] px-4 py-3 flex items-center justify-between border-b border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FF5F56] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FFBD2E] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#A3FF12] transition-colors" />
              </div>
              <div className="px-3 py-1 rounded bg-[#080B0A] border border-white/[0.06] font-mono text-[11px] text-[#9CA3AF]">
                koroku.tokyo
              </div>
              <span className="font-mono text-[10px] text-[#72D92A]">HTTPS</span>
            </div>

            {/* Realistic Dark Luxury Culinary Website Viewport */}
            <div className="relative h-[270px] bg-[#110D0A] p-5 flex flex-col justify-between overflow-hidden select-none">
              <div className="pointer-events-none absolute -right-8 -top-8 w-44 h-44 rounded-full bg-amber-500/15 blur-2xl" />

              {/* Mini Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
                <span className="font-display font-bold tracking-[0.26em] text-amber-300">KŌROKU</span>
                <div className="flex items-center gap-3 text-stone-400">
                  <span>Omakase</span>
                  <span>Cellar</span>
                  <span className="text-amber-300">Ginza</span>
                </div>
              </div>

              {/* Mini Culinary Hero */}
              <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
                <div className="col-span-7 space-y-2">
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-amber-400">BINCHŌTAN &amp; COUNTER</div>
                  <div className="font-display text-lg font-bold uppercase leading-tight text-white">
                    14-Course Fire Omakase
                  </div>
                  <p className="text-[10px] text-stone-400 leading-snug">
                    Seasonal Toyosu market selection charred over Kishu white oak.
                  </p>
                </div>

                {/* Warm-Lit Dish Composition SVG Artwork */}
                <div className="col-span-5 flex items-center justify-center">
                  <svg className="w-24 h-24" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="60" cy="60" r="50" fill="#1C1510" stroke="#F59E0B" strokeOpacity="0.35" strokeWidth="1.2" />
                    <circle cx="60" cy="60" r="35" fill="#140F0B" stroke="#F59E0B" strokeOpacity="0.2" />
                    <path d="M36 68C45 45 75 43 84 64C89 76 66 85 49 77" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                    <circle cx="58" cy="58" r="12" fill="#9A3412" />
                    <circle cx="64" cy="53" r="4.5" fill="#FBBF24" />
                    <circle cx="49" cy="66" r="3" fill="#72D92A" />
                  </svg>
                </div>
              </div>

              {/* Interactive-Looking Reserve a Table Bar */}
              <div className="bg-[#1B140F] border border-amber-400/25 rounded-lg p-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-stone-300 pl-1.5">2 SEATS &middot; 20:30 JST</span>
                <span className="px-2.5 py-1 rounded bg-amber-400 text-[#110D0A] font-display font-bold text-[10px] uppercase tracking-wider">
                  Reserve a Table
                </span>
              </div>
            </div>

            {/* Card Metadata Footer */}
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-white/[0.08]">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3FF12]">
                    Hospitality &amp; Culinary
                  </span>
                  <span className="font-mono text-[10px] text-[#9CA3AF]">01</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#A3FF12] transition-colors">
                  KŌROKU — Modern Omakase &amp; Fire Dining
                </h3>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-[#9CA3AF]">Restaurant Website</span>
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#A3FF12] transition-colors">
                  <span>Inspect Preview</span>
                  <span>&#8599;</span>
                </span>
              </div>
            </div>
          </article>

          {/* PROJECT 2: VECTRA CAPITAL — Enterprise Advisory */}
          <article onClick={() => onOpenPreviewModal('vectra')} className="studio-card group rounded-2xl overflow-hidden flex flex-col cursor-pointer">
            {/* Browser Window Frame */}
            <div className="bg-[#0E1210] px-4 py-3 flex items-center justify-between border-b border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FF5F56] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FFBD2E] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#A3FF12] transition-colors" />
              </div>
              <div className="px-3 py-1 rounded bg-[#080B0A] border border-white/[0.06] font-mono text-[11px] text-[#9CA3AF]">
                vectracapital.io
              </div>
              <span className="font-mono text-[10px] text-[#72D92A]">HTTPS</span>
            </div>

            {/* Realistic Institutional Corporate Website Viewport */}
            <div className="relative h-[270px] bg-[#0B0F0D] p-5 flex flex-col justify-between overflow-hidden select-none">
              {/* Mini Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
                <div className="flex items-center gap-1.5 font-display font-bold tracking-wider text-white">
                  <span className="w-2 h-2 bg-[#A3FF12]" />
                  <span>VECTRA CAPITAL</span>
                </div>
                <div className="flex items-center gap-3 text-[#9CA3AF]">
                  <span>Advisory</span>
                  <span>Governance</span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[9px]">LP LOGIN</span>
                </div>
              </div>

              {/* Executive Headline + Structured Data Metric Cards */}
              <div className="space-y-3 my-auto py-1">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#72D92A] mb-1">INSTITUTIONAL STRATEGY</div>
                  <div className="font-display text-lg font-bold uppercase leading-tight text-white">
                    Precision Capital for Global Markets
                  </div>
                </div>

                {/* Metric Cards Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded-lg bg-[#151A17] border border-white/10">
                    <div className="font-display text-base font-bold text-[#A3FF12]">$4.2B</div>
                    <div className="text-[9px] font-mono uppercase text-[#9CA3AF]">Assets Advised</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#151A17] border border-white/10">
                    <div className="font-display text-base font-bold text-white">18 Countries</div>
                    <div className="text-[9px] font-mono uppercase text-[#9CA3AF]">Sovereign &amp; Private</div>
                  </div>
                </div>
              </div>

              {/* Clean Governance Grid Footer */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[9px] font-mono text-[#9CA3AF]">
                <div className="bg-[#151A17] px-2 py-1 rounded text-center">M&amp;A ADVISORY</div>
                <div className="bg-[#151A17] px-2 py-1 rounded text-center">INFRASTRUCTURE</div>
                <div className="bg-[#151A17] px-2 py-1 rounded text-center text-[#A3FF12]">Q4 REPORT &rarr;</div>
              </div>
            </div>

            {/* Card Metadata Footer */}
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-white/[0.08]">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3FF12]">
                    Corporate &amp; Finance
                  </span>
                  <span className="font-mono text-[10px] text-[#9CA3AF]">02</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#A3FF12] transition-colors">
                  VECTRA CAPITAL — Enterprise Advisory
                </h3>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-[#9CA3AF]">Corporate Business Website</span>
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#A3FF12] transition-colors">
                  <span>Inspect Preview</span>
                  <span>&#8599;</span>
                </span>
              </div>
            </div>
          </article>

          {/* PROJECT 3: AETHER AUDIO — Flagship Acoustic Hardware */}
          <article onClick={() => onOpenPreviewModal('aether')} className="studio-card group rounded-2xl overflow-hidden flex flex-col cursor-pointer">
            {/* Browser Window Frame */}
            <div className="bg-[#0E1210] px-4 py-3 flex items-center justify-between border-b border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FF5F56] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#FFBD2E] transition-colors" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#A3FF12] transition-colors" />
              </div>
              <div className="px-3 py-1 rounded bg-[#080B0A] border border-white/[0.06] font-mono text-[11px] text-[#9CA3AF]">
                aetheraudio.com
              </div>
              <span className="font-mono text-[10px] text-[#72D92A]">HTTPS</span>
            </div>

            {/* Realistic Flagship D2C E-Commerce Website Viewport */}
            <div className="relative h-[270px] bg-[#0A0D0B] p-5 flex flex-col justify-between overflow-hidden select-none">
              {/* Mini Store Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
                <span className="font-display font-bold tracking-[0.2em] text-white">AETHER // 01</span>
                <div className="flex items-center gap-3 text-[#9CA3AF]">
                  <span>Drivers</span>
                  <span>Specs</span>
                  <span className="px-2 py-0.5 rounded bg-[#A3FF12] text-[#080B0A] font-bold">CART (1)</span>
                </div>
              </div>

              {/* Product Launch Showcase */}
              <div className="grid grid-cols-12 gap-3 items-center my-auto py-1">
                {/* Sculptural Studio Headphones SVG Render */}
                <div className="col-span-5 bg-[#151A17] border border-white/10 rounded-xl p-2.5 flex items-center justify-center">
                  <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="52" r="36" stroke="#A3FF12" strokeOpacity="0.2" strokeDasharray="3 3" />
                    <path d="M23 55C23 35.5 35 21 50 21C65 21 77 35.5 77 55" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                    <path d="M31 28C36.5 23.5 43 21 50 21C57 21 63.5 23.5 69 28" stroke="#A3FF12" strokeWidth="2.4" strokeLinecap="round" />
                    <rect x="17" y="48" width="13" height="25" rx="6.5" fill="#151A17" stroke="#FFFFFF" strokeWidth="2" />
                    <rect x="28" y="51" width="4" height="19" rx="2" fill="#A3FF12" />
                    <rect x="70" y="48" width="13" height="25" rx="6.5" fill="#151A17" stroke="#FFFFFF" strokeWidth="2" />
                    <rect x="68" y="51" width="4" height="19" rx="2" fill="#A3FF12" />
                  </svg>
                </div>

                <div className="col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase text-[#72D92A]">REFERENCE PLANAR</span>
                    <span className="px-2 py-0.5 rounded bg-white/10 font-display text-xs font-bold text-white">$490</span>
                  </div>
                  <div className="font-display text-base font-bold uppercase text-white leading-tight">
                    Aether Studio One
                  </div>
                  {/* Acoustic Frequency Spec Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-[#151A17] border border-white/10 font-mono text-[8px] text-[#9CA3AF]">5Hz–45kHz</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#151A17] border border-white/10 font-mono text-[8px] text-[#9CA3AF]">0.02% THD</span>
                  </div>
                </div>
              </div>

              {/* Pre-Order CTA Bar */}
              <div className="w-full py-2 rounded-lg bg-[#A3FF12] text-[#080B0A] text-center font-display font-bold text-[10px] uppercase tracking-wider">
                Pre-Order Edition 01 &rarr;
              </div>
            </div>

            {/* Card Metadata Footer */}
            <div className="p-6 flex-1 flex flex-col justify-between border-t border-white/[0.08]">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3FF12]">
                    E-Commerce &amp; D2C
                  </span>
                  <span className="font-mono text-[10px] text-[#9CA3AF]">03</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#A3FF12] transition-colors">
                  AETHER AUDIO — Flagship Acoustic Hardware
                </h3>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-[#9CA3AF]">E-commerce Website</span>
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#A3FF12] transition-colors">
                  <span>Inspect Preview</span>
                  <span>&#8599;</span>
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Projects;
