const PROJECT_DOMAINS = {
  koroku: 'koroku.tokyo',
  vectra: 'vectracapital.io',
  aether: 'aetheraudio.com',
};

function renderPreviewBody(projectKey) {
  if (projectKey === 'koroku') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#A3FF12] mb-1">
              HOSPITALITY &amp; CULINARY // CASE 01
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              KŌROKU — Modern Omakase &amp; Fire Dining
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Bespoke UI/UX</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Live Table Engine</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-[#A3FF12]">99 Lighthouse</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#110D0A] border border-amber-400/20 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              GINZA, TOKYO &middot; BINCHŌTAN COUNTER
            </div>
            <h4 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight">
              14-Course Fire Omakase &amp; Private Cellar
            </h4>
            <p className="text-sm text-stone-300 leading-relaxed">
              Unifynect engineered an atmospheric editorial flagship for Kōroku, integrating real-time counter seat availability, multi-language guest concierge flows, and sub-second image delivery.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
              <div>
                <div className="font-display text-2xl font-bold text-amber-300">+72%</div>
                <div className="text-xs text-stone-400">Direct Counter Bookings</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">0.6s</div>
                <div className="text-xs text-stone-400">First Contentful Paint</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">EN / JP</div>
                <div className="text-xs text-stone-400">Bilingual Architecture</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 bg-[#1B140F] border border-amber-400/30 rounded-xl p-6 space-y-4">
            <div className="font-display text-base font-bold uppercase text-white">Counter Reservation</div>
            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-3 rounded bg-black/40 border border-white/10 flex justify-between text-stone-300">
                <span>GUESTS</span>
                <span className="text-white font-bold">2 SEATS</span>
              </div>
              <div className="p-3 rounded bg-black/40 border border-white/10 flex justify-between text-stone-300">
                <span>SEATING</span>
                <span className="text-white font-bold">20:30 JST</span>
              </div>
              <div className="p-3 rounded bg-black/40 border border-white/10 flex justify-between text-stone-300">
                <span>COURSE</span>
                <span className="text-amber-300 font-bold">WINTER OMAKASE</span>
              </div>
            </div>
            <div className="w-full py-3 rounded bg-amber-400 text-[#110D0A] text-center font-display font-bold text-xs uppercase tracking-wider">
              Reserve a Table
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectKey === 'vectra') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#A3FF12] mb-1">
              CORPORATE &amp; FINANCE // CASE 02
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              VECTRA CAPITAL — Enterprise Advisory
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Website Redesign</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Investor Portal</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-[#A3FF12]">100 SEO</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0B0F0D] border border-white/15 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#72D92A]">
              INSTITUTIONAL M&amp;A &amp; INFRASTRUCTURE
            </div>
            <h4 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight">
              Precision Capital for Global Markets
            </h4>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              A full-scale digital transformation replacing Vectra&apos;s legacy site with an authoritative institutional platform featuring interactive market research, governance documentation, and encrypted LP access.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
              <div>
                <div className="font-display text-2xl font-bold text-[#A3FF12]">$4.2B</div>
                <div className="text-xs text-[#9CA3AF]">Assets Advised</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">18</div>
                <div className="text-xs text-[#9CA3AF]">Global Jurisdictions</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">+145%</div>
                <div className="text-xs text-[#9CA3AF]">Executive Inquiries</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 bg-[#151A17] border border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#9CA3AF]">PORTFOLIO ALLOCATION</span>
              <span className="text-[#A3FF12]">2026 INDEX</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>CLEAN INFRASTRUCTURE</span>
                  <span>48%</span>
                </div>
                <div className="h-2 rounded bg-[#080B0A] overflow-hidden">
                  <div className="h-full w-[48%] bg-[#A3FF12]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>ENTERPRISE SOFTWARE</span>
                  <span>34%</span>
                </div>
                <div className="h-2 rounded bg-[#080B0A] overflow-hidden">
                  <div className="h-full w-[34%] bg-[#72D92A]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono text-white mb-1">
                  <span>STRATEGIC CREDIT</span>
                  <span>18%</span>
                </div>
                <div className="h-2 rounded bg-[#080B0A] overflow-hidden">
                  <div className="h-full w-[18%] bg-white/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectKey === 'aether') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#A3FF12] mb-1">
              E-COMMERCE &amp; D2C // CASE 03
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              AETHER AUDIO — Flagship Acoustic Hardware
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Headless Storefront</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">Instant Checkout</span>
            <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-[#A3FF12]">+41% Conversion</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0A0D0B] border border-white/15 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 bg-[#151A17] border border-white/10 rounded-xl p-8 flex items-center justify-center">
            <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="52" r="38" stroke="#A3FF12" strokeOpacity="0.25" strokeDasharray="3 3" />
              <path d="M23 55C23 35.5 35 21 50 21C65 21 77 35.5 77 55" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
              <path d="M31 28C36.5 23.5 43 21 50 21C57 21 63.5 23.5 69 28" stroke="#A3FF12" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="17" y="48" width="13" height="25" rx="6.5" fill="#151A17" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="28" y="51" width="4" height="19" rx="2" fill="#A3FF12" />
              <rect x="70" y="48" width="13" height="25" rx="6.5" fill="#151A17" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="68" y="51" width="4" height="19" rx="2" fill="#A3FF12" />
            </svg>
          </div>
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#72D92A]">EDITION 01 // PLANAR MAGNETIC</span>
              <span className="font-display text-2xl font-bold text-[#A3FF12]">$490</span>
            </div>
            <h4 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white leading-tight">
              Aether Studio One
            </h4>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              High-contrast direct-to-consumer launch experience built for Aether Audio, pairing interactive frequency response specs with a frictionless one-step pre-order checkout.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">5Hz – 45kHz</span>
              <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">0.02% THD</span>
              <span className="px-3 py-1 rounded bg-[#151A17] border border-white/10 font-mono text-xs text-white">CNC ANODIZED CHASSIS</span>
            </div>
            <div className="pt-3">
              <div className="inline-block px-6 py-3 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-xs uppercase tracking-wider">
                Pre-Order Edition 01 &rarr;
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function PreviewModal({ projectKey, onClose, onBuildSimilar }) {
  const isOpen = Boolean(projectKey && PROJECT_DOMAINS[projectKey]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      id="previewModal"
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-50 ${isOpen ? 'flex' : 'hidden'} items-center justify-center p-4 bg-[#0B0B0D]/90 backdrop-blur-md`}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.2)] shadow-2xl overflow-hidden">
        {/* Top Browser Bar */}
        <div className="bg-[#121214] px-4 py-3 flex items-center justify-between border-b border-[rgba(214,183,122,0.16)]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D6B77A]" />
            <span id="previewDomainLabel" className="ml-3 px-3 py-1 rounded bg-[#0B0B0D] border border-[rgba(214,183,122,0.16)] font-mono text-xs text-[#A6A19A]">
              {PROJECT_DOMAINS[projectKey] || 'koroku.tokyo'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBuildSimilar}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display text-xs font-bold uppercase tracking-wider hover:bg-[#E8D5A8] cursor-pointer"
            >
              Build Similar Platform &rarr;
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Preview"
              className="p-1.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.2)] text-[#A6A19A] hover:text-[#F7F4ED] hover:border-[#D6B77A] cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div id="previewModalBody" className="p-6 sm:p-10 bg-[#0B0B0D] max-h-[82vh] overflow-y-auto">
          {renderPreviewBody(projectKey)}
        </div>
      </div>
    </div>
  );
}

export default PreviewModal;
