import { useState } from 'react';

const PLATFORM_LOGIN_URL =
  import.meta.env.VITE_PLATFORM_LOGIN_URL ||
  'https://unifynect-agency-platform.vercel.app/login';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

function Navbar({ onOpenProjectModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0D]/92 backdrop-blur-md border-b border-[rgba(214,183,122,0.18)]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 group focus:outline-none shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#171719] border border-[rgba(214,183,122,0.28)] group-hover:border-[#D6B77A] flex items-center justify-center transition-colors">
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

        {/* Primary Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[13px] font-medium tracking-[0.04em] text-[#A6A19A] hover:text-[#F7F4ED] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PLATFORM_LOGIN_URL}
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#A6A19A] hover:text-[#F7F4ED] transition-colors"
          >
            Login
          </a>

          <button
            type="button"
            onClick={() => onOpenProjectModal('Website Design & Development')}
            className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-xs sm:text-[13px] uppercase tracking-[0.04em] hover:bg-[#E8D5A8] transition-colors shadow-champagne-sm cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">Let&apos;s Talk</span>
            <span className="hidden sm:inline">Start a Project</span>
          </button>

          <button
            type="button"
            id="mobileMenuBtn"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-lg bg-[#171719] text-[#F7F4ED] border border-[rgba(214,183,122,0.22)] hover:border-[#D6B77A] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobileMenu"
        className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:hidden bg-[#0B0B0D] border-b border-[rgba(214,183,122,0.18)] px-6 py-5 space-y-2`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleMobileNavClick}
            className="block py-2.5 text-sm font-medium text-[#A6A19A] hover:text-[#E8D5A8] transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href={PLATFORM_LOGIN_URL}
          rel="noopener noreferrer"
          onClick={handleMobileNavClick}
          className="block pt-3 mt-2 border-t border-[rgba(214,183,122,0.14)] text-sm font-medium text-[#D6B77A] hover:text-[#E8D5A8]"
        >
          Client / Admin Login &rarr;
        </a>
      </div>
    </header>
  );
}

export default Navbar;
