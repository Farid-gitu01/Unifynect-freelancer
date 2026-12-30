const FOCUS_ITEMS = [
  {
    num: '01',
    title: 'Purpose-driven website design',
    description: 'Visual layouts structured around your brand, services, and customer journey.',
  },
  {
    num: '02',
    title: 'Clean and responsive development',
    description: 'Modern web code that adapts cleanly across desktop, tablet, and mobile screens.',
  },
  {
    num: '03',
    title: 'User-friendly experiences',
    description: 'Clear navigation and straightforward paths so visitors can reach you effortlessly.',
  },
  {
    num: '04',
    title: 'Clear communication and practical solutions',
    description: 'Straightforward scoping, regular updates, and builds aligned with real needs.',
  },
];

function About() {
  return (
    <section
      id="about"
      className="bg-[#0B0B0D] py-20 lg:py-32 border-t border-[rgba(214,183,122,0.18)]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#D6B77A]">
              03 // About Unifynect
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F7F4ED]">
              Building Digital Foundations for{' '}
              <span className="text-[#D6B77A]">Growing Businesses.</span>
            </h2>
          </div>

          {/* Right Editorial Narrative + Hairline Focus List */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-5 text-base sm:text-lg text-[#A6A19A] leading-relaxed">
              <p className="text-[#F7F4ED]/92">
                Unifynect is a web design and development agency focused on helping businesses establish and improve their digital presence.
              </p>
              <p>
                We believe a good website should do more than look attractive. It should communicate your business clearly, provide a smooth user experience, and make it easy for potential customers to connect with you.
              </p>
              <p>
                Our approach combines thoughtful design, practical functionality, and modern web technologies to create websites that serve real business needs.
              </p>
            </div>

            <div className="border-t border-[rgba(214,183,122,0.18)] divide-y divide-[rgba(214,183,122,0.14)]">
              {FOCUS_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-1 font-mono text-xs font-semibold text-[#D6B77A]">
                    {item.num}
                  </span>
                  <h3 className="sm:col-span-5 font-display text-lg font-semibold text-[#F7F4ED] leading-snug">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-[#A6A19A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
