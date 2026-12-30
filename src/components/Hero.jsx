import { useRef, useState } from 'react';
import HeroGlobe from './hero/HeroGlobe.jsx';

const HERO_CONCEPTS = [
  {
    id: 'gym',
    label: 'Gym',
    title: 'Luxury Fitness & Gym Concept',
    src: '/images/concepts/gym.webp',
    alt: 'Concept website design for a modern luxury gym and fitness studio',
  },
  {
    id: 'salon',
    label: 'Beauty Salon',
    title: 'Luxury Beauty Salon Concept',
    src: '/images/concepts/salon.webp',
    alt: 'Concept website design for a modern luxury beauty salon and bridal studio',
  },
  {
    id: 'dental',
    label: 'Dental Clinic',
    title: 'Modern Dental Clinic Concept',
    src: '/images/concepts/dental.webp',
    alt: 'Concept website design for a calm modern dental clinic',
    fit: 'contain',
    bg: '#F5F4EF',
  },
  {
    id: 'hospital',
    label: 'Hospital',
    title: 'Hospital & Healthcare Concept',
    src: '/images/concepts/hospital.webp',
    alt: 'Concept website design for a modern hospital and healthcare center',
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    title: 'Fine Dining & Restaurant Concept',
    src: '/images/concepts/restaurant.webp',
    alt: 'Concept website design for an Italian restaurant and online ordering experience',
  },
  {
    id: 'cafe',
    label: 'Cafe',
    title: 'Artisan Coffee & Cafe Concept',
    src: '/images/concepts/cafe.webp',
    alt: 'Concept website design for a specialty coffee house and cafe',
  },
];

function BrowserBar({ title }) {
  return (
    <div className="px-3.5 py-2 bg-[#141416] border-b border-[rgba(214,183,122,0.14)] flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#D6B77A]/55" />
        <span className="w-2 h-2 rounded-full bg-[#F7F4ED]/25" />
        <span className="w-2 h-2 rounded-full bg-[#F7F4ED]/15" />
      </div>
      <span className="font-mono text-[10px] tracking-[0.08em] text-[#A6A19A] truncate">
        {title}
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#D6B77A]/80 shrink-0">
        Concept
      </span>
    </div>
  );
}

function Hero({ onOpenProjectModal }) {
  const [activeId, setActiveId] = useState('gym');
  const globeStageRef = useRef(null);

  const activeConcept = HERO_CONCEPTS.find((c) => c.id === activeId) || HERO_CONCEPTS[0];
  const secondaryLeft = HERO_CONCEPTS.find((c) => c.id === (activeId === 'hospital' ? 'dental' : 'hospital'));
  const secondaryRight = HERO_CONCEPTS.find((c) => c.id === (activeId === 'salon' ? 'restaurant' : 'salon'));

  return (
    <section
      id="home"
      className="relative bg-[#0B0B0D] overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Editorial Copy & CTAs */}
          <div className="lg:col-span-5 space-y-7">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#D6B77A]">
              <span className="w-6 h-[1px] bg-[#D6B77A]" />
              <span>Web Design &amp; Development Agency</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[62px] font-bold tracking-[-0.035em] leading-[1.03] text-[#F7F4ED]">
              Crafting Modern{' '}
              <span className="text-[#D6B77A]">Digital Presence</span>{' '}
              for Growing Businesses.
            </h1>

            <p className="text-base sm:text-[17px] text-[#A6A19A] leading-relaxed max-w-lg">
              We design and build fast, responsive websites for cafes, restaurants, hospitals, dental clinics, gyms, salons, and ambitious local brands.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Design & Development')}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-sm uppercase tracking-[0.06em] hover:bg-[#E8D5A8] transition-colors shadow-champagne-sm cursor-pointer"
              >
                <span>Start Your Project</span>
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-4 rounded-lg bg-[#171719] border border-[rgba(214,183,122,0.24)] text-[#F7F4ED] font-display font-semibold text-sm uppercase tracking-[0.06em] hover:border-[#D6B77A] hover:text-[#E8D5A8] transition-colors"
              >
                Explore Our Work
              </a>
            </div>

            <div className="pt-7 border-t border-[rgba(214,183,122,0.18)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-[#F7F4ED]">
                  Connecting Ideas. Building Digital Experiences.
                </p>
                <p className="text-xs text-[#A6A19A] mt-1">
                  Showcase visuals represent illustrative design concepts.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Layered Editorial Website Concept Showcase + Compact 3D Network Earth */}
          <div className="lg:col-span-7 space-y-5">
            {/* Main Layered Stage */}
            <div className="relative pt-4 pb-8 sm:px-6">
              {/* Top-Right Secondary Overlapping Preview (Desktop/Tablet) */}
              <button
                type="button"
                onClick={() => setActiveId(secondaryRight.id)}
                className="hidden sm:block absolute top-0 right-0 z-10 w-[34%] rounded-xl overflow-hidden bg-[#171719] border border-[rgba(214,183,122,0.22)] shadow-editorial hover:border-[#D6B77A] transition-colors text-left cursor-pointer"
                aria-label={`Preview ${secondaryRight.label} concept`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={secondaryRight.src}
                    alt={secondaryRight.alt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-2.5 py-1.5 bg-[#141416] flex items-center justify-between text-[10px] font-mono text-[#A6A19A]">
                  <span>{secondaryRight.label}</span>
                  <span className="text-[#D6B77A]">Concept</span>
                </div>
              </button>

              {/* Main Featured Browser Frame */}
              <div className="relative z-20 sm:mr-16 sm:mt-10 rounded-2xl overflow-hidden bg-[#171719] border border-[rgba(214,183,122,0.28)] shadow-editorial">
                <BrowserBar title={activeConcept.title} />
                <div
                  className="aspect-[16/10] w-full overflow-hidden"
                  style={{ backgroundColor: activeConcept.bg || '#111113' }}
                >
                  <img
                    src={activeConcept.src}
                    alt={activeConcept.alt}
                    loading="eager"
                    decoding="async"
                    className={`w-full h-full ${
                      activeConcept.fit === 'contain' ? 'object-contain object-center' : 'object-cover object-top'
                    } transition-opacity duration-300`}
                  />
                </div>
              </div>

              {/* Bottom-Left Secondary Overlapping Preview (Desktop/Tablet) */}
              <button
                type="button"
                onClick={() => setActiveId(secondaryLeft.id)}
                className="hidden sm:block absolute bottom-0 left-0 z-30 w-[32%] rounded-xl overflow-hidden bg-[#171719] border border-[rgba(214,183,122,0.24)] shadow-editorial hover:border-[#D6B77A] transition-colors text-left cursor-pointer"
                aria-label={`Preview ${secondaryLeft.label} concept`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={secondaryLeft.src}
                    alt={secondaryLeft.alt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-2.5 py-1.5 bg-[#141416] flex items-center justify-between text-[10px] font-mono text-[#A6A19A]">
                  <span>{secondaryLeft.label}</span>
                  <span className="text-[#D6B77A]">Concept</span>
                </div>
              </button>

              {/* Secondary Compact 3D Network Earth — Right-Hand Corner */}
              <div className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-1 right-2 z-30">
                <div
                  id="heroStage"
                  ref={globeStageRef}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#0E0E10] border border-[rgba(214,183,122,0.28)] overflow-hidden shadow-editorial"
                  title="Global Digital Connectivity — Interactive 3D Earth"
                >
                  <HeroGlobe stageRef={globeStageRef} compact />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#A6A19A]">
                  Global Web
                </span>
              </div>
            </div>

            {/* All 6 Industry Concept Switcher Thumbnails */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {HERO_CONCEPTS.map((concept) => {
                const isActive = concept.id === activeId;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setActiveId(concept.id)}
                    className={`group rounded-lg overflow-hidden bg-[#171719] border text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#D6B77A]'
                        : 'border-[rgba(214,183,122,0.16)] hover:border-[rgba(214,183,122,0.45)]'
                    }`}
                    aria-pressed={isActive}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#111113]">
                      <img
                        src={concept.src}
                        alt={concept.label}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover object-top transition-opacity duration-200 ${
                          isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-95'
                        }`}
                      />
                    </div>
                    <div
                      className={`px-2 py-1.5 font-mono text-[9.5px] truncate ${
                        isActive ? 'text-[#E8D5A8]' : 'text-[#A6A19A] group-hover:text-[#F7F4ED]'
                      }`}
                    >
                      {concept.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
