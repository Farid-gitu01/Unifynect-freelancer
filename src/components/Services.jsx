import BeforeAfterSlider from './BeforeAfterSlider.jsx';

const BUILD_DELIVERABLES = [
  'Custom website design',
  'Responsive development',
  'Service and business pages',
  'Contact forms and inquiry integration',
  'Basic on-page SEO setup',
];

const REDESIGN_DELIVERABLES = [
  'Modern visual redesign',
  'Layout and navigation improvements',
  'Mobile responsiveness',
  'Performance and usability improvements',
  'Basic on-page SEO improvements',
];

function Services({ onOpenProjectModal }) {
  return (
    <section
      id="services"
      className="bg-[#0B0B0D] py-20 lg:py-32 border-t border-[rgba(214,183,122,0.18)]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#D6B77A] mb-3">
              01 // Services
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F7F4ED]">
              Digital Solutions for Your Business.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A6A19A] max-w-md leading-relaxed">
            We create purposeful websites that help businesses present their services, build credibility, and connect with their audience.
          </p>
        </div>

        {/* Two Large Visual Showcase Cards */}
        <div className="space-y-10">
          {/* SERVICE 01 — WEBSITE DESIGN & DEVELOPMENT */}
          <article className="rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-4 sm:p-6 flex items-center bg-[#121214] border-b lg:border-b-0 lg:border-r border-[rgba(214,183,122,0.14)]">
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[rgba(214,183,122,0.18)]">
                <img
                  src="/images/concepts/website-design.webp"
                  alt="Responsive website design concept displayed across desktop, laptop, tablet, and smartphone"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em]">
                  <span className="text-[#D6B77A]">Service 01</span>
                  <span className="text-[#A6A19A]">Built From Scratch</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F7F4ED] leading-tight">
                  Website Design &amp; Development
                </h3>

                <p className="text-sm sm:text-base text-[#A6A19A] leading-relaxed">
                  From business websites to landing pages, we build responsive and user-friendly websites that communicate your brand and make it easier for customers to discover your services.
                </p>

                <ul className="pt-2 space-y-2.5 border-t border-[rgba(214,183,122,0.14)]">
                  {BUILD_DELIVERABLES.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#F7F4ED]/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D6B77A] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenProjectModal('Website Design & Development')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#E8D5A8] transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </button>
              </div>
            </div>
          </article>

          {/* SERVICE 02 — WEBSITE REDESIGN (INTERACTIVE BEFORE vs AFTER) */}
          <article className="rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8 order-2 lg:order-1">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em]">
                  <span className="text-[#D6B77A]">Service 02</span>
                  <span className="text-[#A6A19A]">Before &amp; After</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F7F4ED] leading-tight">
                  Website Redesign
                </h3>

                <p className="text-sm sm:text-base text-[#A6A19A] leading-relaxed">
                  Give your existing website a clearer structure and a more modern experience. Drag the comparison handle to see how thoughtful layout, hierarchy, and responsive craft transform a dated page.
                </p>

                <ul className="pt-2 space-y-2.5 border-t border-[rgba(214,183,122,0.14)]">
                  {REDESIGN_DELIVERABLES.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#F7F4ED]/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D6B77A] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenProjectModal('Website Redesign')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#E8D5A8] transition-colors cursor-pointer"
                >
                  <span>Request Redesign</span>
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-center gap-3 bg-[#121214] border-b lg:border-b-0 lg:border-l border-[rgba(214,183,122,0.14)] order-1 lg:order-2">
              <BeforeAfterSlider
                afterImage="/images/concepts/salon.webp"
                afterAlt="Modern luxury redesigned beauty salon website concept"
              />
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A19A] px-1">
                <span>Drag slider to compare legacy vs modern layout</span>
                <span className="text-[#D6B77A]">Concept Comparison</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Services;
