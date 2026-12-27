function About() {
  return (
    <section id="about" className="relative bg-[#080B0A] py-24 lg:py-32 border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        {/* Bold Uppercase Typographic Header & Approved Story */}
        <div className="max-w-3xl mb-16 space-y-6">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[#A3FF12] mb-3">
              03 // ABOUT UNIFYNECT
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.03em] leading-[1.03] text-white">
              Building Digital Foundations for <span className="text-[#A3FF12]">Growing Businesses.</span>
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            <p>
              Unifynect is a web design and development agency focused on helping businesses establish and improve their digital presence.
            </p>
            <p>
              We believe a good website should do more than look attractive. It should communicate your business clearly, provide a smooth user experience, and make it easy for potential customers to connect with you.
            </p>
            <p>
              Our approach combines thoughtful design, practical functionality, and modern web technologies to create websites that serve real business needs.
            </p>
          </div>
        </div>

        {/* 4-Column Architectural Value Grid — Our Focus */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">01</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-white mb-3">
                Purpose-driven website design
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Visual layouts structured around your brand, services, and customer journey.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              OUR FOCUS // 01
            </div>
          </div>

          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">02</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-white mb-3">
                Clean and responsive development
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Modern web code that adapts cleanly across desktop, tablet, and mobile screens.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              OUR FOCUS // 02
            </div>
          </div>

          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">03</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-white mb-3">
                User-friendly experiences
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Clear navigation and straightforward paths so visitors can reach you effortlessly.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              OUR FOCUS // 03
            </div>
          </div>

          <div className="group bg-[#151A17] border border-white/[0.08] hover:border-[#A3FF12] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-bold text-[#A3FF12]">04</span>
                <span className="w-8 h-[2px] bg-[#A3FF12]/40 group-hover:w-14 group-hover:bg-[#A3FF12] transition-all duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-white mb-3">
                Clear communication and practical solutions
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Straightforward scoping, regular updates, and builds aligned with real needs.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/[0.06] font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-[#72D92A] transition-colors">
              OUR FOCUS // 04
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
