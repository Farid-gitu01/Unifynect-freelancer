const PLATFORM_LOGIN_URL =
  import.meta.env.VITE_PLATFORM_LOGIN_URL ||
  'https://unifynect-agency-platform.vercel.app/login';

function Footer({ onOpenProjectModal }) {
  return (
    <footer className="bg-[#0B0B0D] border-t border-[rgba(214,183,122,0.18)]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#171719] border border-[rgba(214,183,122,0.28)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path
                    d="M5 4.5V13.5C5 16.8137 7.68629 19.5 11 19.5H13C16.3137 19.5 19 16.8137 19 13.5V4.5"
                    stroke="#D6B77A"
                    strokeWidth="2.1"
                    strokeLinecap="square"
                  />
                  <path
                    d="M9.5 4.5V12.5C9.5 13.8807 10.6193 15 12 15C13.3807 15 14.5 13.8807 14.5 12.5V4.5"
                    stroke="#F7F4ED"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />
                  <rect x="3.5" y="3" width="3" height="3" fill="#D6B77A" />
                  <rect x="17.5" y="3" width="3" height="3" fill="#D6B77A" />
                  <circle cx="12" cy="19.5" r="2.2" fill="#E8D5A8" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold tracking-[0.08em] uppercase text-[#F7F4ED]">
                UNIFY<span className="text-[#D6B77A]">NECT</span>
              </span>
            </a>

            <p className="font-display text-base font-semibold text-[#F7F4ED]">
              Connecting Ideas. Building Digital Experiences.
            </p>

            <p className="text-sm text-[#A6A19A] leading-relaxed max-w-sm">
              We design and develop modern websites that help businesses build a stronger digital presence.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B77A]">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm text-[#A6A19A]">
              <li>
                <a href="#services" className="hover:text-[#F7F4ED] transition-colors">Website Design &amp; Development</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F7F4ED] transition-colors">Website Redesign</a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B77A]">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-[#A6A19A]">
              <li><a href="#home" className="hover:text-[#F7F4ED] transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-[#F7F4ED] transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-[#F7F4ED] transition-colors">Work</a></li>
              <li><a href="#about" className="hover:text-[#F7F4ED] transition-colors">About</a></li>
              <li><a href="#process" className="hover:text-[#F7F4ED] transition-colors">Process</a></li>
              <li><a href="#contact" className="hover:text-[#F7F4ED] transition-colors">Contact</a></li>
              <li>
                <a
                  href={PLATFORM_LOGIN_URL}
                  rel="noopener noreferrer"
                  className="hover:text-[#E8D5A8] transition-colors"
                >
                  Login &#8599;
                </a>
              </li>
            </ul>
          </div>

          {/* Final CTA Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-base font-bold text-[#F7F4ED]">
              Ready to Build Your Website?
            </h4>
            <p className="text-sm text-[#A6A19A] leading-relaxed">
              Let&apos;s turn your business idea into a meaningful digital experience.
            </p>
            <button
              type="button"
              onClick={() => onOpenProjectModal('Website Design & Development')}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#E8D5A8] transition-colors shadow-champagne-sm cursor-pointer"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-16 pt-8 border-t border-[rgba(214,183,122,0.14)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A6A19A]">
          <p>&copy; 2026 Unifynect. All rights reserved.</p>
          <div className="font-mono text-[11px] tracking-[0.12em] text-[#A6A19A]/75">
            CONNECTING IDEAS. BUILDING DIGITAL EXPERIENCES.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
