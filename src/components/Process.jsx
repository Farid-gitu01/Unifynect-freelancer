const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Discussion',
    description:
      'We understand your business, goals, target audience, and website requirements.',
    solid: true,
  },
  {
    num: '02',
    title: 'Planning & Structure',
    description:
      "We define the website's pages, content structure, features, and project scope.",
    solid: false,
  },
  {
    num: '03',
    title: 'Design & Development',
    description:
      'We create the visual design and build the website around your requirements.',
    solid: false,
  },
  {
    num: '04',
    title: 'Testing & Refinement',
    description:
      'We check responsiveness, functionality, usability, and fix identified issues.',
    solid: false,
  },
  {
    num: '05',
    title: 'Launch & Handover',
    description:
      'We deploy the approved website and provide the agreed project handover.',
    solid: true,
  },
];

function Process() {
  return (
    <section className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              04 // OUR PROCESS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.05] text-white">
              A Clear Process. From Idea to Launch.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            We follow a structured approach to turn your requirements into a functional, well-designed website.
          </p>
        </div>

        {/* Connected Horizontal Timeline (5 Steps) */}
        <div className="relative">
          <div className="hidden lg:block absolute top-6 left-12 right-12 h-[2px] bg-gradient-to-r from-[#A3FF12] via-[#72D92A] to-[#A3FF12]/40 overflow-hidden">
            <span className="timeline-pulse-dot absolute top-1/2 -translate-y-1/2 w-20 h-[3px] bg-white shadow-[0_0_12px_#A3FF12]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="relative flex flex-col">
                <div
                  className={`w-12 h-12 rounded-xl font-display font-bold text-base flex items-center justify-center mb-6 relative z-10 ring-8 ring-[#080B0A] ${
                    step.solid
                      ? 'bg-[#A3FF12] text-[#080B0A] shadow-electric-sm'
                      : 'bg-[#151A17] border-2 border-[#A3FF12] text-[#A3FF12]'
                  }`}
                >
                  {step.num}
                </div>
                <div className="flex-1 bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12]/70 rounded-2xl p-6 transition-colors">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#72D92A] mb-2">
                    STEP {step.num}
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase text-white mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
