function About() {
  return (
    <section id="about" className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Bold Uppercase Typographic Header */}
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
            03 // WHY UNIFYNECT
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.03em] leading-[1.02] text-white">
            ENGINEERED WITHOUT <span className="text-[#A3FF12]">COMPROMISE.</span>
          </h2>
        </div>

        {/* 4-Column Architectural Value Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 01: Creative Thinking */}
          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">01</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Creative Thinking
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Distinct visual systems and original digital concepts tailored to set your brand apart from templated competitors.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              ART DIRECTION // BESPOKE
            </div>
          </div>

          {/* 02: Modern Technology */}
          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">02</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Modern Technology
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Built on forward-compatible web stacks, clean modular architecture, and lightning-fast edge delivery.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              EDGE STACK // ZERO BLOAT
            </div>
          </div>

          {/* 03: Responsive Experiences */}
          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">03</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Responsive Experiences
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Fluid layouts engineered for effortless precision across large desktop monitors, tablets, and mobile devices.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              FLUID VIEWPORTS // ALL SCREENS
            </div>
          </div>

          {/* 04: Quality Development */}
          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">04</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-white mb-4">
                Quality Development
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Disciplined engineering, clean semantic code, accessibility best practices, and rigorous pre-launch QA.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              SEMANTIC CODE // RIGOROUS QA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
