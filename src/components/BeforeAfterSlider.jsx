import { useState } from 'react';

/**
 * Accessible interactive Before vs After website redesign comparison slider.
 * Left ("Before"): Authentic intentionally dated legacy layout rendered in crisp HTML/CSS (zero gibberish text).
 * Right ("After"): Modern luxury concept screenshot rendered in full clarity.
 */
function BeforeAfterSlider({ afterImage, afterAlt }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[rgba(214,183,122,0.22)] bg-[#111113] select-none">
      {/* AFTER Layer (Full Background — Modern Redesigned Website) */}
      <img
        src={afterImage}
        alt={afterAlt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top"
      />

      {/* BEFORE Layer (Clipped Left — Deliberately Outdated Legacy Website) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-[#E6E6E2] text-[#222222] flex flex-col justify-between"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          {/* Clunky 2000s blue bar */}
          <div className="bg-[#2C4B70] text-white px-4 py-2 flex items-center justify-between border-b-2 border-[#1B314B]">
            <span className="text-xs sm:text-sm font-bold tracking-tight">MyBusiness Website</span>
            <div className="flex gap-2 sm:gap-3 text-[9px] sm:text-[10px] underline">
              <span>Home</span>
              <span>About</span>
              <span>Services</span>
              <span>Contact</span>
            </div>
          </div>

          {/* Cramped legacy two-column body */}
          <div className="flex-1 grid grid-cols-12 gap-2.5 p-3 sm:p-5 overflow-hidden">
            <div className="col-span-8 bg-white border border-[#B8B8B0] p-2.5 sm:p-4 space-y-2">
              <div className="text-sm sm:text-lg font-bold text-[#1B314B] leading-tight">
                Welcome to Our Official Webpage!
              </div>
              <div className="h-1 w-full bg-[#2C4B70]" />
              <p className="text-[9px] sm:text-[11px] leading-snug text-[#444]">
                We offer services for customers in your area. Please call our office during working hours for prices, schedules, and general information about our company.
              </p>
              <div className="pt-1 flex gap-2">
                <span className="px-2 py-1 bg-[#D6D6CE] border border-[#8E8E85] text-[9px] text-black">
                  Click Here
                </span>
                <span className="px-2 py-1 bg-[#D6D6CE] border border-[#8E8E85] text-[9px] text-black">
                  Read More
                </span>
              </div>
              <div className="mt-2 p-2 bg-[#F4F2DC] border border-[#C6BE8A] text-[9px] text-[#5B4F1F]">
                Site best viewed on desktop monitors. Mobile layout not available.
              </div>
            </div>

            <div className="col-span-4 space-y-2">
              <div className="bg-[#D9DFE5] border border-[#A5B1BD] p-2 text-[9px] space-y-1">
                <div className="font-bold text-[#1B314B] border-b border-[#A5B1BD] pb-0.5">Quick Menu</div>
                <div className="underline text-[#1D4E89]">Company Profile</div>
                <div className="underline text-[#1D4E89]">Price List (PDF)</div>
                <div className="underline text-[#1D4E89]">Office Timing</div>
                <div className="underline text-[#1D4E89]">Location Map</div>
              </div>
              <div className="bg-white border border-[#B8B8B0] p-2 text-[8px] sm:text-[9px] text-[#555]">
                <div className="font-bold text-[#222] mb-0.5">Updates</div>
                <div>Last updated 2016. Call for inquiries.</div>
              </div>
            </div>
          </div>

          <div className="bg-[#CCCCC4] border-t border-[#9E9E95] px-4 py-1 text-[8px] sm:text-[9px] text-[#444] text-center">
            Copyright 2016 MyBusiness — All Rights Reserved
          </div>
        </div>
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded bg-[#0B0B0D]/88 border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F7F4ED]/95">
        Before
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded bg-[#D6B77A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
        After
      </span>

      {/* Hairline Champagne Divider + Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#D6B77A]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0B0B0D] border-2 border-[#D6B77A] text-[#E8D5A8] flex items-center justify-center shadow-lg">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </div>
      </div>

      {/* Invisible accessible range input spanning the full frame for smooth mouse, touch & keyboard dragging */}
      <input
        type="range"
        min={10}
        max={90}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare outdated before website and modern redesigned after website"
        className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}

export default BeforeAfterSlider;
