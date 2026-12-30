const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Discussion',
    description:
      'We understand your business, goals, target audience, and website requirements.',
  },
  {
    num: '02',
    title: 'Planning & Structure',
    description:
      "We define the website's pages, content structure, features, and project scope.",
  },
  {
    num: '03',
    title: 'Design & Development',
    description:
      'We create the visual design and build the website around your requirements.',
  },
  {
    num: '04',
    title: 'Testing & Refinement',
    description:
      'We check responsiveness, functionality, usability, and fix identified issues.',
  },
  {
    num: '05',
    title: 'Launch & Handover',
    description:
      'We deploy the approved website and provide the agreed project handover.',
  },
];

function Process() {
  return (
    <section
      id="process"
      className="bg-[#0B0B0D] py-20 lg:py-32 border-t border-[rgba(214,183,122,0.18)]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#D6B77A] mb-3">
              04 // Our Process
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F7F4ED]">
              A Clear Process. From Idea to Launch.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A6A19A] max-w-md leading-relaxed">
            We follow a structured approach to turn your requirements into a functional, well-designed website.
          </p>
        </div>

        {/* Clean Ruled Horizontal Index */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[rgba(214,183,122,0.22)]">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className={`py-8 sm:py-10 lg:pr-7 ${
                idx !== 0 ? 'border-t sm:border-t-0 lg:pl-7 border-[rgba(214,183,122,0.14)] lg:border-l' : ''
              }`}
            >
              <div className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D6B77A] mb-5">
                {step.num}
              </div>
              <h3 className="font-display text-xl font-bold text-[#F7F4ED] mb-3 leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-[#A6A19A] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
