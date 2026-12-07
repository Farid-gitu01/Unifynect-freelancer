import { useEffect, useState } from 'react';

const SERVICE_OPTIONS = [
  { value: 'Website Design & Development', label: 'Website Design & Dev' },
  { value: 'Website Redesign', label: 'Website Redesign' },
];

function ProjectModal({ isOpen, selectedService, onSelectService, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [confirmedService, setConfirmedService] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectScope, setProjectScope] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmedService(selectedService);
    setSubmitted(true);
    setClientName('');
    setClientEmail('');
    setProjectScope('');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      id="projectModal"
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-50 ${isOpen ? 'flex' : 'hidden'} items-center justify-center p-4 bg-[#080B0A]/85 backdrop-blur-md`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiryModalHeading"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#151A17] border border-white/15 p-6 sm:p-8 shadow-2xl">
        {/* Corner Accents */}
        <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#A3FF12]" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#A3FF12]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-[#080B0A] border border-white/10 text-[#9CA3AF] hover:text-white hover:border-[#A3FF12] flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Inquiry Form View */}
        <div id="inquiryFormView" className={submitted ? 'hidden' : ''}>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3FF12] mb-1.5">
            NEW PROJECT BRIEF
          </div>
          <h3 id="inquiryModalHeading" className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
            Let&apos;s Build Together
          </h3>
          <p className="text-sm text-[#9CA3AF] mt-1 mb-6">
            Select your project track and share a few details. Our lead architect will respond within 24 hours.
          </p>

          <form id="projectInquiryForm" onSubmit={handleSubmit} className="space-y-4">
            {/* Service Toggle Pills */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-2">
                Project Track
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_OPTIONS.map((option) => {
                  const isActive = selectedService === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      data-service={option.value}
                      onClick={() => onSelectService(option.value)}
                      className={`service-pill px-3.5 py-3 rounded-lg border text-left font-display text-xs font-bold uppercase tracking-wide transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#A3FF12] bg-[#A3FF12]/15 text-[#A3FF12]'
                          : 'border-white/10 bg-[#080B0A] text-[#9CA3AF] hover:border-white/25'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <input type="hidden" id="selectedServiceInput" value={selectedService} readOnly />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="clientName" className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Your Name
                </label>
                <input
                  id="clientName"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Jordan Vance"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B0A] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#A3FF12]"
                />
              </div>
              <div>
                <label htmlFor="clientEmail" className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Work Email
                </label>
                <input
                  id="clientEmail"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="jordan@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B0A] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#A3FF12]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="projectScope" className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                Project Goals &amp; URL
              </label>
              <textarea
                id="projectScope"
                rows={3}
                required
                value={projectScope}
                onChange={(e) => setProjectScope(e.target.value)}
                placeholder="Tell us about your vision, current website URL, or target launch timeline..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B0A] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#A3FF12]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all shadow-electric-sm cursor-pointer"
            >
              Transmit Project Brief &rarr;
            </button>
          </form>
        </div>

        {/* Studio Confirmation State */}
        <div id="inquirySuccessView" className={`${submitted ? '' : 'hidden'} py-8 text-center space-y-4`}>
          <div className="w-14 h-14 rounded-xl bg-[#A3FF12]/15 border border-[#A3FF12] text-[#A3FF12] flex items-center justify-center mx-auto">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#72D92A]">TRANSMISSION CONFIRMED</div>
          <h3 className="font-display text-2xl font-bold uppercase text-white">Brief Received by Studio</h3>
          <p className="text-sm text-[#9CA3AF] max-w-sm mx-auto leading-relaxed">
            We&apos;ve queued your <span id="confirmedServiceLabel" className="text-[#A3FF12] font-semibold">{confirmedService}</span> inquiry. A Unifynect lead strategist will connect with you shortly.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-lg bg-[#080B0A] border border-white/15 text-white font-display text-xs font-bold uppercase tracking-wider hover:border-[#A3FF12] transition-colors cursor-pointer"
            >
              Return to Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
