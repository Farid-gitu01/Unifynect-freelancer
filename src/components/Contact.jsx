function Contact({ onOpenProjectModal }) {
  return (
    <section id="contact" className="relative bg-[#080B0A] py-20 lg:py-28 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        <div className="relative rounded-2xl bg-[#151A17] border border-white/[0.1] px-8 py-16 sm:px-16 sm:py-24 text-center overflow-hidden">
          {/* Subtle #A3FF12 Architectural Corner Brackets */}
          <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#A3FF12]" />
          <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#A3FF12]" />
          <span className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#A3FF12]" />
          <span className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#A3FF12]" />

          {/* Faint Geometric Grid Pattern & Controlled Green Radial Glow */}
          <div className="pointer-events-none absolute inset-0 arch-grid opacity-70" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] rounded-full bg-[#72D92A]/[0.12] blur-[120px]" />

          <div className="relative max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#080B0A] border border-white/10 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3FF12]">
              <span>LET&apos;S CONNECT</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.03em] leading-[1.03] text-white">
              Have a Project in <span className="text-[#A3FF12]">Mind?</span>
            </h2>

            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl mx-auto leading-relaxed">
              Let&apos;s discuss your business goals and explore how the right website can help you build a stronger online presence.
            </p>

            <p className="text-sm font-medium text-white/80">
              Let&apos;s build something meaningful together.
            </p>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Design & Development')}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-sm sm:text-base uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-electric-sm cursor-pointer"
              >
                <span>Send Project Inquiry</span>
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
