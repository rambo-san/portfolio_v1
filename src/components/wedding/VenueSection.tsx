'use client';

import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { MapPin, Calendar, Share2, Copy, Check, Navigation } from 'lucide-react';

interface VenueSectionProps {
  heading: string;
  name: string;
  date: string;
  time: string;
  directionsLabel: string;
  addCalendarLabel: string;
  shareWhatsAppLabel: string;
  copyLinkLabel: string;
  linkCopiedLabel: string;
}

export function VenueSection({
  heading,
  name,
  date,
  time,
  directionsLabel,
  addCalendarLabel,
  shareWhatsAppLabel,
  copyLinkLabel,
  linkCopiedLabel,
}: VenueSectionProps) {
  const [copied, setCopied] = useState(false);
  const mapsUrl = 'https://maps.app.goo.gl/N8CLU9vAYK916U7G7';

  const handleCopy = async () => {
    try {
      const url =
        typeof window !== 'undefined'
          ? window.location.href
          : 'https://rambox.in/anjanawedsjishnu';
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* noop */
    }
  };

  const handleWhatsApp = () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://rambox.in/anjanawedsjishnu';
    const msg = `Wedding Invitation: Anjana & Jishnu\n\nSunday, 13 September 2026\nSubha Muhurtham: 11:51 AM - 12:10 PM\n\nView Digital Invitation: ${url}\n\nVenue: ${name}\nGoogle Maps: ${mapsUrl}`;

    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const handleCalendar = () => {
    const gcUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      'Wedding Ceremony: Anjana & Jishnu'
    )}&dates=20260913T050000Z/20260913T090000Z&details=${encodeURIComponent(
      'Wedding of Anjana & Jishnu.\nSubha Muhurtham: 11:51 AM - 12:10 PM IST.\nVenue: ' + mapsUrl
    )}&location=${encodeURIComponent(mapsUrl)}`;
    window.open(gcUrl, '_blank');
  };

  return (
    <div className="relative bg-[#FFFFFF]/90 sm:bg-[#FBF8F3]/92 backdrop-blur-xl rounded-[2rem] sm:rounded-3xl p-8 sm:p-12 border border-[#C8A261]/40 shadow-[0_20px_50px_rgba(0,0,0,0.08)] text-center">
      
      {/* Decorative Gold Corner Accents */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#8C682A]/40 rounded-tl-md" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#8C682A]/40 rounded-tr-md" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#8C682A]/40 rounded-bl-md" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#8C682A]/40 rounded-br-md" />

      {/* Section Overline */}
      <ScrollReveal
        as="p"
        baseOpacity={0.15}
        enableBlur={true}
        blurStrength={4}
        containerClassName="mb-3"
        textClassName="text-xs sm:text-sm tracking-[0.35em] uppercase font-semibold text-[#8C682A]"
        style={{ fontFamily: 'var(--font-cinzel), serif' }}
      >
        {heading}
      </ScrollReveal>

      {/* Gold Hairline Flourish */}
      <div
        className="mx-auto mb-6"
        style={{
          width: '50px',
          height: '1.5px',
          background: 'linear-gradient(90deg, transparent, #8C682A, transparent)',
        }}
        aria-hidden="true"
      />

      {/* Hall Name */}
      <ScrollReveal
        as="h3"
        baseOpacity={0.15}
        enableBlur={true}
        blurStrength={4}
        containerClassName="mb-6"
        textClassName="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141211] leading-snug"
        style={{ fontFamily: 'var(--font-cormorant), serif' }}
      >
        {name}
      </ScrollReveal>

      {/* Date & Time Badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-8 text-[#524B43]">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF5EC] border border-[#C8A261]/25 text-xs sm:text-sm font-medium">
          <Calendar className="w-3.5 h-3.5 text-[#8C682A]" />
          <span>{date}</span>
        </div>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF5EC] border border-[#C8A261]/25 text-xs sm:text-sm font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#8C682A]" />
          <span>{time}</span>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 text-xs sm:text-sm tracking-[0.18em] uppercase rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
          style={{
            fontFamily: 'var(--font-cinzel), serif',
            backgroundColor: '#191615',
            color: '#FBF8F3',
          }}
        >
          <Navigation className="w-4 h-4 text-[#C8A261]" />
          <span>{directionsLabel}</span>
        </a>

        <button
          onClick={handleCalendar}
          type="button"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 text-xs sm:text-sm tracking-[0.18em] uppercase rounded-full transition-all duration-300 hover:bg-[#191615] hover:text-[#FBF8F3] hover:border-[#191615] active:scale-[0.98]"
          style={{
            fontFamily: 'var(--font-cinzel), serif',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            border: '1px solid #C8A261',
            color: '#191615',
          }}
        >
          <Calendar className="w-4 h-4 text-[#8C682A]" />
          <span>{addCalendarLabel}</span>
        </button>
      </div>

      {/* Secondary Sharing Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 border-t border-[#E8DCBE]/60 text-xs sm:text-sm">
        <button
          onClick={handleWhatsApp}
          type="button"
          className="inline-flex items-center gap-1.5 text-[#6B6560] hover:text-[#191615] transition-colors duration-200"
          style={{ fontFamily: 'var(--font-inter), sans-serif' }}
        >
          <Share2 className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{shareWhatsAppLabel}</span>
        </button>

        <span className="text-[#D6D0C8] hidden sm:inline">&bull;</span>

        <button
          onClick={handleCopy}
          type="button"
          className="inline-flex items-center gap-1.5 text-[#6B6560] hover:text-[#191615] transition-colors duration-200"
          style={{ fontFamily: 'var(--font-inter), sans-serif' }}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#8C682A]" />
              <span className="text-[#8C682A] font-medium">{linkCopiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#8C682A]" />
              <span>{copyLinkLabel}</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
