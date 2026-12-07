function Process() {
  return (
    <section className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              04 // WORK PROCESS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.05] text-white">
              FROM CONCEPT TO LAUNCH
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            A transparent, four-stage engineering pipeline designed to eliminate guesswork and ship high-performing digital products on schedule.
          </p>
        </div>

        {/* Connected Horizontal Timeline */}
        <div className="relative">
          {/* Electric Green / Secondary Green Horizontal Track (Desktop) */}
          <div className="hidden lg:block absolute top-6 left-12 right-12 h-[2px] bg-gradient-to-r from-[#A3FF12] via-[#72D92A] to-[#A3FF12]/40 overflow-hidden">
            {/* Animated Traveling Light Pulse */}
            <span className="timeline-pulse-dot absolute top-1/2 -translate-y-1/2 w-20 h-[3px] bg-white shadow-[0_0_12px_#A3FF12]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* 01 Discover */}
            <div className="relative flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-[#A3FF12] text-[#080B0A] font-display font-bold text-base flex items-center justify-center shadow-electric-sm mb-6 relative z-10 ring-8 ring-[#080B0A]">
                01
              </div>
              <div className="flex-1 bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12]/70 rounded-2xl p-7 transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#72D92A] mb-2">PHASE 01</div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                  01 Discover
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Deep-dive strategy, brand alignment, audience research, and technical scoping.
                </p>
              </div>
            </div>

            {/* 02 Design */}
            <div className="relative flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-[#151A17] border-2 border-[#A3FF12] text-[#A3FF12] font-display font-bold text-base flex items-center justify-center mb-6 relative z-10 ring-8 ring-[#080B0A]">
                02
              </div>
              <div className="flex-1 bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12]/70 rounded-2xl p-7 transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#72D92A] mb-2">PHASE 02</div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                  02 Design
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Wireframing, high-fidelity UI systems, interactive prototypes, and art direction.
                </p>
              </div>
            </div>

            {/* 03 Develop */}
            <div className="relative flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-[#151A17] border-2 border-[#A3FF12] text-[#A3FF12] font-display font-bold text-base flex items-center justify-center mb-6 relative z-10 ring-8 ring-[#080B0A]">
                03
              </div>
              <div className="flex-1 bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12]/70 rounded-2xl p-7 transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#72D92A] mb-2">PHASE 03</div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                  03 Develop
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Clean, responsive frontend and backend engineering, animations, and performance tuning.
                </p>
              </div>
            </div>

            {/* 04 Deliver */}
            <div className="relative flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-[#A3FF12] text-[#080B0A] font-display font-bold text-base flex items-center justify-center shadow-electric-sm mb-6 relative z-10 ring-8 ring-[#080B0A]">
                04
              </div>
              <div className="flex-1 bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12]/70 rounded-2xl p-7 transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#72D92A] mb-2">PHASE 04</div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                  04 Deliver
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  Comprehensive QA testing, SEO readiness, seamless deployment, and post-launch support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
