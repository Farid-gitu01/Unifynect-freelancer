import { useRef } from 'react';
import HeroGlobe from './hero/HeroGlobe.jsx';

function Hero({ onOpenProjectModal }) {
  const stageRef = useRef(null);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center bg-[#080B0A] overflow-hidden py-16 lg:py-20">
      {/* Faint Architectural Line Grid */}
      <div className="pointer-events-none absolute inset-0 arch-grid arch-grid-masked" />

      {/* Restrained Atmospheric Dark-Green Radial Lighting Behind Right Visual */}
      <div className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#72D92A]/[0.09] blur-[140px]" />

      <div className="relative max-w-[1380px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (7 Cols): Technical Badge, Bold Uppercase Display Headline, CTAs & Metrics */}
          <div className="lg:col-span-7 space-y-8">
            {/* Monospace/Uppercase Technical Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#151A17] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#A3FF12]" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90">
                WEB DESIGN &amp; DEVELOPMENT FOR GROWING BUSINESSES
              </span>
            </div>

            {/* Large Bold Uppercase Display Headline */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[68px] font-bold uppercase tracking-[-0.03em] leading-[0.99] text-white">
              Your Business Deserves a <span className="text-[#A3FF12]">Better Website.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl leading-relaxed">
              We design and develop modern, responsive websites that help businesses build a strong online presence, showcase their services, and connect with potential customers.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Design & Development')}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-sm uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-electric-sm cursor-pointer"
              >
                <span>Start a Project</span>
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-[#151A17]/70 border border-white/20 text-white font-display font-semibold text-sm uppercase tracking-wider hover:border-[#A3FF12] hover:text-[#A3FF12] transition-all duration-200"
              >
                Explore Our Services
              </a>
            </div>

            {/* Subtle Bottom Strip — Genuine Tagline & Focus */}
            <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-2xl">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3FF12]">
                  UNIFYNECT
                </div>
                <div className="font-display text-sm sm:text-base font-semibold text-white mt-0.5">
                  Connecting Ideas. Building Digital Experiences.
                </div>
              </div>
              <div className="text-xs text-[#9CA3AF] sm:text-right max-w-xs">
                Built for startups, restaurants &amp; cafes, gyms, clinics, and local growing businesses.
              </div>
            </div>
          </div>

          {/* Right Column (5 Cols): Interactive 3D Network Earth with HUD Crosshairs */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              id="heroStage"
              ref={stageRef}
              className="relative w-full aspect-square max-w-[540px] bg-[#0B100E]/65 border border-white/[0.08] rounded-2xl overflow-hidden select-none"
            >
              {/* Architectural HUD Corner Crosshairs */}
              <span className="pointer-events-none absolute top-3 left-3 z-30 w-3.5 h-3.5 border-t-2 border-l-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute top-3 right-3 z-30 w-3.5 h-3.5 border-t-2 border-r-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute bottom-3 left-3 z-30 w-3.5 h-3.5 border-b-2 border-l-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute bottom-3 right-3 z-30 w-3.5 h-3.5 border-b-2 border-r-2 border-[#A3FF12]" />

              {/* Minimalist Honest HUD Labels */}
              <div className="pointer-events-none absolute top-4 left-6 z-30 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#F5F7F2]/65">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12]" />
                <span>GLOBAL // NETWORK</span>
              </div>
              <div className="pointer-events-none absolute top-4 right-6 z-30 font-mono text-[10px] tracking-[0.12em] text-[#A3FF12]/80">
                CONCEPT VIEW
              </div>
              <div className="pointer-events-none absolute bottom-4 right-6 z-30 font-mono text-[10px] tracking-[0.14em] text-[#F5F7F2]/55">
                INTERACTIVE_3D
              </div>

              {/* Subtle Center Atmospheric Backdrop Glow */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-[#A3FF12]/[0.05] blur-3xl" />
              </div>

              {/* 3D Network Earth Canvas + Synchronized Arcs & Category Markers */}
              <HeroGlobe stageRef={stageRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
