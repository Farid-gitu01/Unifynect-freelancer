import { useState } from 'react';
import { submitPublicInquiry } from '../services/inquiryService.js';

const SERVICE_OPTIONS = [
  { value: 'Website Design & Development', label: 'Website Design & Dev' },
  { value: 'Website Redesign', label: 'Website Redesign' },
];

function Contact() {
  const [selectedService, setSelectedService] = useState('Website Design & Development');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectScope, setProjectScope] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedService, setConfirmedService] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMsg('');
    setSubmitting(true);

    try {
      await submitPublicInquiry({
        fullName: clientName,
        email: clientEmail,
        companyName,
        serviceInterest: selectedService,
        projectScope,
        phone,
        website,
      });

      setConfirmedService(selectedService);
      setSubmitted(true);
      setClientName('');
      setClientEmail('');
      setCompanyName('');
      setPhone('');
      setProjectScope('');
      setWebsite('');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to submit your inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0B0B0D] py-20 lg:py-32 border-t border-[rgba(214,183,122,0.18)]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Contact Intro */}
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#D6B77A]">
              05 // Let&apos;s Connect
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.05] text-[#F7F4ED]">
              Have a Project in{' '}
              <span className="text-[#D6B77A]">Mind?</span>
            </h2>

            <p className="text-base text-[#A6A19A] leading-relaxed max-w-md">
              Let&apos;s discuss your business goals and explore how the right website can help you build a stronger online presence.
            </p>

            <p className="text-sm font-medium text-[#F7F4ED]/88">
              Let&apos;s build something meaningful together.
            </p>

            <div className="pt-6 border-t border-[rgba(214,183,122,0.18)] space-y-4 text-sm text-[#A6A19A]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6B77A] mb-1">
                  Services Available
                </div>
                <p className="text-[#F7F4ED]/90">
                  Website Design &amp; Development &middot; Website Redesign
                </p>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6B77A] mb-1">
                  Ideal For
                </div>
                <p className="text-[#F7F4ED]/85">
                  Cafes, restaurants, hospitals, dental clinics, gyms, salons, startups, and growing local businesses.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Always-Visible Real Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#171719] border border-[rgba(214,183,122,0.2)] p-6 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#D6B77A]/14 border border-[#D6B77A] text-[#E8D5A8] flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#D6B77A]">
                  Inquiry Received
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F7F4ED]">
                  Brief Received by Studio
                </h3>
                <p className="text-sm text-[#A6A19A] max-w-sm mx-auto leading-relaxed">
                  We&apos;ve queued your <span className="text-[#E8D5A8] font-semibold">{confirmedService}</span> inquiry. A Unifynect strategist will connect with you shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.24)] text-[#F7F4ED] font-display text-xs font-bold uppercase tracking-[0.08em] hover:border-[#D6B77A] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Hidden honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contactWebsite">Website</label>
                  <input
                    id="contactWebsite"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 leading-relaxed"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-2">
                    Service Required
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICE_OPTIONS.map((option) => {
                      const isActive = selectedService === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          disabled={submitting}
                          onClick={() => setSelectedService(option.value)}
                          className={`px-4 py-3 rounded-lg border text-left font-display text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer disabled:opacity-60 ${
                            isActive
                              ? 'border-[#D6B77A] bg-[#D6B77A]/14 text-[#E8D5A8]'
                              : 'border-[rgba(214,183,122,0.16)] bg-[#0B0B0D] text-[#A6A19A] hover:border-[rgba(214,183,122,0.36)] hover:text-[#F7F4ED]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inlineClientName" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="inlineClientName"
                      type="text"
                      required
                      maxLength={120}
                      disabled={submitting}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Jordan Vance"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.18)] text-sm text-[#F7F4ED] placeholder-[#A6A19A]/45 focus:outline-none focus:border-[#D6B77A] disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label htmlFor="inlineClientEmail" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="inlineClientEmail"
                      type="email"
                      required
                      maxLength={180}
                      disabled={submitting}
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.18)] text-sm text-[#F7F4ED] placeholder-[#A6A19A]/45 focus:outline-none focus:border-[#D6B77A] disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inlineCompanyName" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-1.5">
                      Business / Company <span className="text-[#A6A19A]/55">(Optional)</span>
                    </label>
                    <input
                      id="inlineCompanyName"
                      type="text"
                      maxLength={160}
                      disabled={submitting}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Acme Studio"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.18)] text-sm text-[#F7F4ED] placeholder-[#A6A19A]/45 focus:outline-none focus:border-[#D6B77A] disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label htmlFor="inlinePhone" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-1.5">
                      Phone <span className="text-[#A6A19A]/55">(Optional)</span>
                    </label>
                    <input
                      id="inlinePhone"
                      type="tel"
                      maxLength={30}
                      disabled={submitting}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.18)] text-sm text-[#F7F4ED] placeholder-[#A6A19A]/45 focus:outline-none focus:border-[#D6B77A] disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inlineProjectScope" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A19A] mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="inlineProjectScope"
                    rows={4}
                    required
                    maxLength={2000}
                    disabled={submitting}
                    value={projectScope}
                    onChange={(e) => setProjectScope(e.target.value)}
                    placeholder="Tell us about your business, goals, current website (if any), and what you need..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0B0D] border border-[rgba(214,183,122,0.18)] text-sm text-[#F7F4ED] placeholder-[#A6A19A]/45 focus:outline-none focus:border-[#D6B77A] disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-lg bg-[#D6B77A] text-[#0B0B0D] font-display font-bold text-sm uppercase tracking-[0.06em] hover:bg-[#E8D5A8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-champagne-sm cursor-pointer"
                >
                  {submitting ? 'Sending Inquiry...' : 'Send Project Inquiry \u2192'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
