const PLATFORM_LOGIN_URL =
  import.meta.env.VITE_PLATFORM_LOGIN_URL ||
  'https://unifynect-agency-platform.vercel.app/login';

function Footer() {
  return (
    <footer className="bg-[#080B0A] border-t border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#151A17] border border-white/10 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M5 4.5V13.5C5 16.8137 7.68629 19.5 11 19.5H13C16.3137 19.5 19 16.8137 19 13.5V4.5"
                    stroke="#A3FF12"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                  />
                  <path
                    d="M9.5 4.5V12.5C9.5 13.8807 10.6193 15 12 15C13.3807 15 14.5 13.8807 14.5 12.5V4.5"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeOpacity="0.75"
                  />
                  <rect x="3.5" y="3" width="3" height="3" fill="#A3FF12" />
                  <rect x="17.5" y="3" width="3" height="3" fill="#A3FF12" />
                  <circle cx="12" cy="19.5" r="2.2" fill="#A3FF12" />
                </svg>
              </div>
              <span className="font-display text-xl font-bold tracking-[0.06em] uppercase text-white">
                UNIFY<span className="text-[#A3FF12]">NECT</span>
              </span>
            </a>

            <p className="font-display text-base font-semibold text-white">
              Connecting Ideas. Building Digital Experiences.
            </p>

            {/* Studio Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#151A17] border border-white/[0.08]">
              <span className="w-2 h-2 rounded-full bg-[#A3FF12] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                STUDIO STATUS: ACCEPTING NEW PROJECTS
              </span>
            </div>
          </div>

          {/* Services Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-[#9CA3AF]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">Website Design &amp; Development</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Website Redesign</a>
              </li>
            </ul>
          </div>

          {/* Navigation Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-[#9CA3AF]">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li>
                <a
                  href={PLATFORM_LOGIN_URL}
                  rel="noopener noreferrer"
                  className="hover:text-[#A3FF12] transition-colors"
                >
                  Login &#8599;
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
              Social
            </h4>
            <ul className="space-y-3 text-sm text-[#9CA3AF]">
              <li><a href="#contact" className="hover:text-[#A3FF12] transition-colors">LinkedIn &#8599;</a></li>
              <li><a href="#contact" className="hover:text-[#A3FF12] transition-colors">X (Twitter) &#8599;</a></li>
              <li><a href="#contact" className="hover:text-[#A3FF12] transition-colors">GitHub &#8599;</a></li>
              <li><a href="#contact" className="hover:text-[#A3FF12] transition-colors">Dribbble &#8599;</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>&copy; 2026 Unifynect Digital Agency. All rights reserved.</p>
          <div className="font-mono text-[11px] text-white/50">
            ENGINEERED BY UNIFYNECT STUDIO
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
