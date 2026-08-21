'use client';

import React, { useState, useEffect } from 'react';

interface CountdownProps {
  heading?: string;
  daysLabel: string;
  hoursLabel: string;
  minutesLabel: string;
  secondsLabel: string;
  completedText: string;
}

export function CountdownTimer({
  heading,
  daysLabel,
  hoursLabel,
  minutesLabel,
  secondsLabel,
  completedText,
}: CountdownProps) {
  const target = new Date('2026-09-13T11:51:00+05:30').getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return <div className="h-14" />;
  }

  const diff = Math.max(0, target - now);
  const done = diff <= 0;

  const d = Math.floor(diff / 86400000);
  const hr = Math.floor((diff % 86400000) / 3600000);
  const mn = Math.floor((diff % 3600000) / 60000);
  const sc = Math.floor((diff % 60000) / 1000);

  const units = [
    { v: d, l: daysLabel },
    { v: hr, l: hoursLabel },
    { v: mn, l: minutesLabel },
    { v: sc, l: secondsLabel },
  ];

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto lg:mx-0 text-center">
      {/* Sleek Compact Vintage Timer Strip */}
      <div
        className="relative px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg border border-[#C8A261]/40 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md"
        style={{
          background: 'linear-gradient(135deg, rgba(251,248,243,0.92) 0%, rgba(245,239,230,0.85) 100%)',
        }}
      >
        {/* Subtle decorative inner hairline border */}
        <div
          className="absolute inset-1 rounded-md pointer-events-none"
          style={{ border: '1px solid rgba(200, 162, 97, 0.2)' }}
        />

        {/* Heading */}
        {heading && (
          <p
            className="text-[8px] sm:text-[9px] tracking-[0.25em] uppercase font-semibold mb-1"
            style={{ color: '#8C682A', fontFamily: 'var(--font-cinzel), serif' }}
          >
            {heading}
          </p>
        )}

        {done ? (
          <p
            className="text-sm sm:text-base font-light italic"
            style={{ fontFamily: 'var(--font-cormorant), serif', color: '#7A1E2D' }}
          >
            {completedText}
          </p>
        ) : (
          <div className="flex items-center justify-center gap-1.5 sm:gap-3">
            {units.map((u, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <span
                    className="text-xs sm:text-sm font-bold select-none opacity-40 pb-2"
                    style={{ color: '#8C682A' }}
                    aria-hidden="true"
                  >
                    :
                  </span>
                )}

                {/* Individual Plate */}
                <div className="flex flex-col items-center">
                  <div
                    className="relative w-8 sm:w-11 h-8 sm:h-10 flex items-center justify-center rounded border border-[#C8A261]/35 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.05)] overflow-hidden"
                    style={{
                      background: 'linear-gradient(180deg, #FAF7F2 0%, #EFE9DE 50%, #E8E0D2 51%, #F3EDE3 100%)',
                    }}
                  >
                    {/* Mechanical Center Seam */}
                    <div
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px z-10 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(140, 104, 42, 0.45), transparent)',
                      }}
                    />

                    {/* Numerals */}
                    <span
                      className="relative z-0 text-base sm:text-xl font-normal tabular-nums leading-none"
                      style={{
                        fontFamily: 'var(--font-cormorant), serif',
                        color: '#141211',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {String(u.v).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Label underneath */}
                  <span
                    className="mt-1 text-[7px] sm:text-[8px] tracking-[0.2em] uppercase font-bold"
                    style={{
                      fontFamily: 'var(--font-inter), sans-serif',
                      color: '#6B6258',
                    }}
                  >
                    {u.l}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
