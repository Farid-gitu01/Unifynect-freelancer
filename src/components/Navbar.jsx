import { useState } from 'react';

const PLATFORM_LOGIN_URL =
  import.meta.env.VITE_PLATFORM_LOGIN_URL ||
  'https://unifynect-agency-platform.vercel.app/login';

function Navbar({ onOpenProjectModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080B0A]/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Left: Minimal Geometric Node Icon in #A3FF12 + Bold Uppercase Wordmark */}
        <a href="#home" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-9 h-9 rounded-lg bg-[#151A17] border border-white/10 group-hover:border-[#A3FF12] flex items-center justify-center transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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

        {/* Center: Clean Horizontal Navigation Links */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary Navigation">
          <a href="#home" className="nav-link text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">Home</a>
          <a href="#services" className="nav-link text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">Services</a>
          <a href="#projects" className="nav-link text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">Projects</a>
          <a href="#about" className="nav-link text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">About</a>
          <a href="#contact" className="nav-link text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Right: Login Link + Bright Electric Green CTA Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PLATFORM_LOGIN_URL}
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-white/15 text-sm font-medium text-white/90 hover:text-white hover:border-[#A3FF12] transition-colors"
          >
            Login
          </a>

          <button
            type="button"
            onClick={() => onOpenProjectModal('Website Design & Development')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-sm tracking-tight hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-electric-sm cursor-pointer"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            id="mobileMenuBtn"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg bg-[#151A17] text-white border border-white/10 hover:border-[#A3FF12]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        id="mobileMenu"
        className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-[#080B0A] border-b border-white/10 px-6 py-5 space-y-3`}
      >
        <a href="#home" onClick={handleMobileNavClick} className="block py-2 text-sm font-medium text-[#9CA3AF] hover:text-[#A3FF12]">Home</a>
        <a href="#services" onClick={handleMobileNavClick} className="block py-2 text-sm font-medium text-[#9CA3AF] hover:text-[#A3FF12]">Services</a>
        <a href="#projects" onClick={handleMobileNavClick} className="block py-2 text-sm font-medium text-[#9CA3AF] hover:text-[#A3FF12]">Projects</a>
        <a href="#about" onClick={handleMobileNavClick} className="block py-2 text-sm font-medium text-[#9CA3AF] hover:text-[#A3FF12]">About</a>
        <a href="#contact" onClick={handleMobileNavClick} className="block py-2 text-sm font-medium text-[#9CA3AF] hover:text-[#A3FF12]">Contact</a>
        <a
          href={PLATFORM_LOGIN_URL}
          rel="noopener noreferrer"
          onClick={handleMobileNavClick}
          className="block py-2 text-sm font-medium text-[#A3FF12] hover:underline"
        >
          Login &rarr;
        </a>
      </div>
    </header>
  );
}

export default Navbar;
