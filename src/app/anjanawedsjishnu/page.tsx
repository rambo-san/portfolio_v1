'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { translations, Language } from '@/components/wedding/translations';
import { SakuraPetalsCanvas } from '@/components/wedding/SakuraPetalsCanvas';
import { CountdownTimer } from '@/components/wedding/CountdownTimer';
import { VenueSection } from '@/components/wedding/VenueSection';
import ScrollReveal from '@/components/wedding/ScrollReveal';
import { SmoothScroll } from '@/components/wedding/SmoothScroll';

const Aurora = dynamic(() => import('@/components/wedding/Aurora'), {
  ssr: false,
});

/* ------------------------------------------------------------------ */
/*  Hairline gold rule                                                 */
/* ------------------------------------------------------------------ */
function GoldRule({ className = '' }: { className?: string }) {
  return (
    <div
      className={`mx-auto ${className}`}
      style={{
        width: '60px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #C8A261, transparent)',
      }}
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Intro Loader: Luxury Ivory & Gold Royal Monogram                  */
/* ------------------------------------------------------------------ */
function IntroLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: '#FBF8F3',
        backgroundImage:
          'radial-gradient(ellipse at center, #FFFFFF 0%, #FAF5EC 50%, #F3EBDD 100%)',
      }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background Soft Glow & Subtle Grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(circle at center, rgba(200,162,97,0.18) 0%, transparent 65%)',
        }}
      />

      {/* Decorative Gold Corner Hairlines */}
      <div className="absolute inset-8 sm:inset-12 pointer-events-none border border-[#C8A261]/25 rounded-2xl" />

      {/* Center Royal Monogram Emblem */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Top Tagline */}
        <motion.p
          className="text-[10px] sm:text-xs tracking-[0.45em] uppercase mb-6 font-semibold"
          style={{
            fontFamily: 'var(--font-cinzel), serif',
            color: '#8C682A',
            letterSpacing: '0.4em',
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          The Wedding Celebration
        </motion.p>

        {/* Circular Gold Crest with Animated Stroke */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center my-2">
          {/* Rotating ambient halo */}
          <motion.div
            className="absolute inset-0 rounded-full border border-dashed border-[#C8A261]/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />

          {/* SVG Circular Tracing Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#E8DCBE"
              strokeWidth="1"
            />
            {/* Progress tracing ring */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#8C682A"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
          </svg>

          {/* Inner Crest Core */}
          <motion.div
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center bg-white/70 backdrop-blur-md shadow-[0_8px_30px_rgba(200,162,97,0.18)] border border-[#C8A261]/30"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
          >
            {/* Intertwined Monogram */}
            <div className="flex items-baseline justify-center gap-1.5 sm:gap-2">
              <span
                className="text-4xl sm:text-5xl font-light text-[#141211]"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                A
              </span>
              <span
                className="text-xl sm:text-2xl italic font-serif text-[#8C682A]"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                &
              </span>
              <span
                className="text-4xl sm:text-5xl font-light text-[#141211]"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                J
              </span>
            </div>
          </motion.div>
        </div>

        {/* Names */}
        <motion.p
          className="mt-6 text-base sm:text-lg font-normal tracking-wide text-[#141211]"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            letterSpacing: '0.08em',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Anjana &amp; Jishnu
        </motion.p>

        {/* Date */}
        <motion.p
          className="mt-1 text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#8C682A] font-semibold"
          style={{ fontFamily: 'var(--font-cinzel), serif' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          13th September 2026
        </motion.p>

        {/* Delicate Gold Expanding Line */}
        <motion.div
          className="mt-6 h-[1.5px]"
          style={{
            background: 'linear-gradient(90deg, transparent, #8C682A, transparent)',
          }}
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ delay: 0.4, duration: 1.8, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */
export default function WeddingPage() {
  const [lang, setLang] = useState<Language>('en');
  const [loaded, setLoaded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[lang];

  const toggleLang = () => setLang((p) => (p === 'en' ? 'ml' : 'en'));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Subtle scroll-driven parallax for background only (silky smooth scroll)
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <>
      {/* Intro Loader */}
      <AnimatePresence>
        {!loaded && <IntroLoader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      <SmoothScroll>
        <main className="relative min-h-screen" style={{ backgroundColor: '#FBF8F3' }}>
          {/* Subtle ambient sakura (above aurora) */}
          <SakuraPetalsCanvas />

          {/* ── Top Bar: Transparent in Hero, Opaque on Scroll ── */}
          <header
            className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 sm:px-10 transition-all duration-500 ${
              isScrolled
                ? 'py-3.5 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#C8A261]/20 shadow-[0_4px_25px_rgba(0,0,0,0.04)]'
                : 'py-6 bg-transparent border-b border-transparent'
            }`}
          >
            <p
              className={`text-xs sm:text-sm transition-colors duration-300 ${
                isScrolled ? 'text-[#191615]' : 'text-[#4A423B]'
              }`}
              style={{
                fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                letterSpacing: lang === 'ml' ? '0.08em' : '0.18em',
                fontWeight: lang === 'ml' ? '700' : '500',
              }}
            >
              {t.topBlessing}
            </p>

            <button
              onClick={toggleLang}
              type="button"
              className="text-[11px] sm:text-xs tracking-[0.25em] uppercase transition-all duration-200 hover:bg-[#191615] hover:text-[#FBF8F3] hover:border-[#191615]"
              style={{
                fontFamily: 'var(--font-inter), sans-serif',
                color: '#191615',
                backgroundColor: isScrolled ? 'rgba(251, 248, 243, 0.8)' : 'rgba(255, 255, 255, 0.4)',
                border: '1px solid #D6D0C8',
                padding: '6px 16px',
                backdropFilter: 'blur(6px)',
              }}
            >
              {t.langSwitch}
            </button>
          </header>

          {/* ════════════════════════════════════════════════════════════ */}
          {/*  HERO: 2-Column Asymmetric Luxury Layout                       */}
          {/*  Left: Large Couple Cutout | Right: High-Contrast Typography  */}
          {/* ════════════════════════════════════════════════════════════ */}
          <section
            ref={heroRef}
            className="relative z-10 h-[100svh] min-h-[620px] lg:h-[100dvh] overflow-hidden"
          >
            {/* Layer 1: Background image with subtle parallax */}
            <motion.div
              className="absolute inset-0 z-[1]"
              style={{ y: bgY }}
            >
              <Image
                src="/wedding/bghero.png"
                alt=""
                fill
                priority
                className="object-cover"
                sizes="100vw"
                aria-hidden="true"
              />
              {/* Warm vignette overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at center, transparent 35%, rgba(251,248,243,0.55) 75%, rgba(251,248,243,0.92) 100%)',
                }}
              />
            </motion.div>

            {/* Layer 2: Aurora WebGL (blended over the bg) */}
            <div className="absolute inset-0 z-[2] opacity-35 pointer-events-none mix-blend-soft-light" aria-hidden="true">
              <Aurora
                colorStops={['#C8A261', '#7A1E2D', '#E0D9CF']}
                blend={1.4}
                amplitude={0.7}
                speed={0.25}
              />
            </div>

            {/* Layer 3: Royal Typography (Behind Cutout) */}
            <div className="absolute inset-x-0 top-0 z-[3] w-full max-w-7xl mx-auto flex justify-center lg:justify-end pt-20 sm:pt-24 lg:pt-0 px-4 sm:px-8 lg:px-12 xl:px-16 pointer-events-none lg:h-full">
              <motion.div
                className="w-full lg:w-auto lg:max-w-md xl:max-w-lg text-center space-y-1 sm:space-y-1.5 lg:space-y-3.5 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-12 xl:right-20 2xl:right-24"
              >
                {/* Overline */}
                <motion.p
                  className="text-[9px] sm:text-xs uppercase font-semibold"
                  style={{
                    fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                    letterSpacing: lang === 'ml' ? '0.15em' : '0.35em',
                    color: '#8C682A',
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={loaded ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  {t.hero.theWeddingOf}
                </motion.p>

                {/* Names */}
                <motion.h1
                  className="space-y-0"
                  initial={{ opacity: 0, y: 15 }}
                  animate={loaded ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7, duration: 0.8 }}
                >
                  <span
                    className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-none"
                    style={{
                      fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                      fontWeight: lang === 'ml' ? '700' : '400',
                      color: '#141211',
                      letterSpacing: lang === 'ml' ? '0.02em' : '0.04em',
                      textShadow: '0 1px 4px rgba(251,248,243,0.9), 0 2px 8px rgba(251,248,243,0.7)',
                    }}
                  >
                    {t.hero.brideName}
                  </span>
                  <span
                    className="block text-sm sm:text-lg lg:text-xl italic my-0.5"
                    style={{
                      fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                      color: '#8C682A',
                    }}
                  >
                    {t.hero.ampersand}
                  </span>
                  <span
                    className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-none"
                    style={{
                      fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                      fontWeight: lang === 'ml' ? '700' : '400',
                      color: '#141211',
                      letterSpacing: lang === 'ml' ? '0.02em' : '0.04em',
                      textShadow: '0 1px 4px rgba(251,248,243,0.9), 0 2px 8px rgba(251,248,243,0.7)',
                    }}
                  >
                    {t.hero.groomName}
                  </span>
                </motion.h1>

                {/* Gold Rule */}
                <div className="py-0.5">
                  <div
                    className="mx-auto"
                    style={{
                      width: '50px',
                      height: '1.5px',
                      background: 'linear-gradient(90deg, transparent, #8C682A, transparent)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Date */}
                <motion.p
                  className="text-xs sm:text-sm lg:text-base font-semibold max-w-md mx-auto"
                  style={{
                    fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                    color: '#8C682A',
                    letterSpacing: lang === 'ml' ? '0.06em' : '0.12em',
                    textShadow: '0 1px 3px rgba(251,248,243,0.9)',
                  }}
                  initial={{ opacity: 0 }}
                  animate={loaded ? { opacity: 1 } : {}}
                  transition={{ delay: 0.9, duration: 0.8 }}
                >
                  {t.hero.date}
                </motion.p>
              </motion.div>
            </div>

            {/* Layer 4: Extra Large Couple Cutout (In Front of Typography) */}
            <motion.div
              className="absolute inset-x-0 bottom-0 z-[4] pointer-events-none flex justify-center lg:justify-start pl-0 sm:pl-4 lg:pl-14 xl:pl-24 2xl:pl-32 items-end overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 1.2, ease: 'easeOut' }}
            >
              <div
                className="relative -ml-6 sm:ml-0 lg:ml-6 xl:ml-8 w-[680px] sm:w-[760px] md:w-[840px] lg:w-[820px] xl:w-[940px] 2xl:w-[1040px] h-[90svh] sm:h-[94svh] md:h-[98svh] lg:h-[98dvh] xl:h-[100dvh] transform-gpu rotate-[2.5deg] origin-bottom"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
                }}
              >
                <Image
                  src="/wedding/hero_cutout.png"
                  alt="Anjana and Jishnu"
                  fill
                  priority
                  className="object-contain object-bottom"
                  sizes="(max-width: 1024px) 100vw, 1040px"
                />
              </div>
            </motion.div>

            {/* Layer 5: Foreground Compact Vintage Timer Strip */}
            <div className="absolute inset-x-0 bottom-0 z-[5] w-full max-w-7xl mx-auto flex justify-center lg:justify-end pb-4 sm:pb-8 lg:pb-8 xl:pb-10 px-4 sm:px-8 lg:px-12 xl:px-16 pointer-events-none">
              <motion.div
                className="w-full lg:w-auto flex justify-center lg:justify-end items-center pointer-events-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.1, duration: 0.8 }}
              >
                <CountdownTimer
                  heading={t.countdown.heading}
                  daysLabel={t.countdown.days}
                  hoursLabel={t.countdown.hours}
                  minutesLabel={t.countdown.minutes}
                  secondsLabel={t.countdown.seconds}
                  completedText={t.countdown.completed}
                />
              </motion.div>
            </div>
          </section>

        {/* ── Section 2: Order of Ceremonies with section4.png as Full Background ── */}
        <section className="relative z-10 min-h-[90svh] lg:min-h-[100dvh] flex items-center overflow-hidden py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-20">
          
          {/* Background: section4.png with soft watercolor gradient */}
          <div className="absolute inset-0 z-[1]">
            <Image
              src="/wedding/section4.png"
              alt="Order of Ceremonies Background"
              fill
              className="object-cover object-left lg:object-right"
              sizes="100vw"
            />
            {/* Responsive overlay: Solid on mobile/left for readability, revealing artwork */}
            <div
              className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#FBF8F3]/95 via-[#FBF8F3]/90 lg:via-[#FBF8F3]/80 to-[#FBF8F3]/60 lg:to-transparent"
            />
          </div>

          {/* Foreground: Event Details positioned on the LEFT side */}
          <div className="relative z-[2] w-full max-w-7xl mx-auto flex justify-start items-center">
            <div className="w-full max-w-xl bg-[#FBF8F3]/80 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none p-6 sm:p-0 rounded-2xl border border-[#C8A261]/20 sm:border-none shadow-sm sm:shadow-none">
              
              {/* Heading */}
              <ScrollReveal
                as="p"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                containerClassName="mb-2"
                textClassName="text-xs sm:text-sm tracking-[0.35em] uppercase font-semibold"
                style={{
                  color: '#8C682A',
                  fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                  letterSpacing: lang === 'ml' ? '0.12em' : '0.35em',
                }}
              >
                {t.program.heading}
              </ScrollReveal>

              {/* Gold decorative line */}
              <div
                className="mb-8"
                style={{
                  width: '60px',
                  height: '1.5px',
                  background: 'linear-gradient(90deg, #8C682A, transparent)',
                }}
                aria-hidden="true"
              />

              {/* Timeline Events */}
              <div className="space-y-0">
                {t.program.events.map((evt, i) => (
                  <div key={i} className="flex gap-4 sm:gap-6">
                    {/* Time */}
                    <div className="w-24 sm:w-28 shrink-0 text-right pt-0.5">
                      {evt.time.includes(' to ') ? (
                        <div className="flex flex-col items-end">
                          <span
                            className="text-sm sm:text-base font-semibold tabular-nums leading-tight"
                            style={{
                              fontFamily: 'var(--font-cormorant), serif',
                              color: '#8C682A',
                            }}
                          >
                            {evt.time.split(' to ')[0]}
                          </span>
                          <span
                            className="text-xs sm:text-sm font-normal tracking-tight text-[#8C682A]/90 mt-0.5 leading-tight whitespace-nowrap"
                            style={{
                              fontFamily: 'var(--font-cormorant), serif',
                            }}
                          >
                            to {evt.time.split(' to ')[1]}
                          </span>
                        </div>
                      ) : evt.time.includes(' - ') ? (
                        <div className="flex flex-col items-end">
                          <span
                            className="text-sm sm:text-base font-semibold tabular-nums leading-tight"
                            style={{
                              fontFamily: 'var(--font-cormorant), serif',
                              color: '#8C682A',
                            }}
                          >
                            {evt.time.split(' - ')[0]}
                          </span>
                          <span
                            className="text-xs sm:text-sm font-normal tracking-tight text-[#8C682A]/90 mt-0.5 leading-tight whitespace-nowrap"
                            style={{
                              fontFamily: 'var(--font-cormorant), serif',
                            }}
                          >
                            – {evt.time.split(' - ')[1]}
                          </span>
                        </div>
                      ) : (
                        <span
                          className="text-sm sm:text-base font-semibold tabular-nums leading-tight block"
                          style={{
                            fontFamily: 'var(--font-cormorant), serif',
                            color: '#8C682A',
                          }}
                        >
                          {evt.time}
                        </span>
                      )}
                    </div>

                    {/* Timeline Node */}
                    <div className="relative flex flex-col items-center shrink-0">
                      <div
                        className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 shadow-sm"
                        style={{
                          backgroundColor: i === 1 ? '#7A1E2D' : '#8C682A',
                          border: '2px solid #FBF8F3',
                        }}
                      />
                      {i < t.program.events.length - 1 && (
                        <div className="w-px flex-1 mt-1" style={{ backgroundColor: '#D4AF37', opacity: 0.4 }} />
                      )}
                    </div>

                    {/* Content with ScrollReveal */}
                    <div className="pb-8 sm:pb-10 flex-1">
                      <ScrollReveal
                        as="h3"
                        baseOpacity={0.15}
                        enableBlur={true}
                        blurStrength={3}
                        containerClassName="mb-1"
                        textClassName="text-base sm:text-lg font-medium"
                        style={{
                          fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                          color: '#141211',
                          fontWeight: lang === 'ml' ? 700 : 500,
                        }}
                      >
                        {evt.title}
                      </ScrollReveal>
                      <ScrollReveal
                        as="p"
                        baseOpacity={0.1}
                        enableBlur={true}
                        blurStrength={4}
                        containerClassName=""
                        textClassName="text-xs sm:text-sm font-normal leading-relaxed"
                        style={{
                          fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-inter), sans-serif',
                          color: '#524B43',
                        }}
                      >
                        {evt.description}
                      </ScrollReveal>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* ── VENUE with Live Google Map as Entire Section Background ── */}
        <section className="relative z-10 w-full min-h-[100svh] lg:min-h-[100dvh] flex items-center justify-center overflow-hidden py-16 sm:py-24 px-4 sm:px-6">
          {/* Background: Live Google Maps iframe */}
          <div className="absolute inset-0 z-[1] w-full h-full bg-[#EAE5D9]">
            <iframe
              title="Wedding Venue Google Map"
              src="https://maps.google.com/maps?q=9.2297602,76.7107058&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter saturate-[0.8] contrast-[1.05] brightness-[0.98] opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Soft Top/Bottom & Radial Vignette: Blends the map seamlessly into the page */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(251,248,243,0.55) 0%, rgba(251,248,243,0.85) 65%, #FBF8F3 100%)',
              }}
            />
            {/* Top and Bottom soft transitions */}
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#FBF8F3] to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#FBF8F3] to-transparent pointer-events-none" />
          </div>

          {/* Foreground Venue Card */}
          <div className="relative z-[2] w-full max-w-2xl mx-auto">
            <VenueSection
              heading={t.venue.heading}
              name={t.venue.name}
              date={t.venue.date}
              time={t.venue.time}
              directionsLabel={t.venue.directions}
              addCalendarLabel={t.venue.addCalendar}
              shareWhatsAppLabel={t.venue.shareWhatsApp}
              copyLinkLabel={t.venue.copyLink}
              linkCopiedLabel={t.venue.linkCopied}
            />
          </div>
        </section>

        {/* ── BLESSING / FOOTER with above_footer.png Background ── */}
        <footer className="relative z-10 w-full mt-16 sm:mt-24">
          <div className="relative w-full rounded-t-[2.5rem] sm:rounded-t-[3.5rem] lg:rounded-t-[4.5rem] overflow-hidden border-t border-[#C8A261]/35 shadow-[0_-15px_50px_rgba(200,162,97,0.1)] min-h-[500px] sm:min-h-[600px] flex flex-col justify-between px-6 sm:px-14 lg:px-24 py-12 sm:py-16">
            
            {/* Background: above_footer.png */}
            <div className="absolute inset-0 z-[1]">
              <Image
                src="/wedding/above_footer.png"
                alt="Wedding Celebration"
                fill
                className="object-cover object-right-top sm:object-right-top lg:object-right-top"
                sizes="100vw"
              />
              {/* Soft Gradient Overlay: Keeps text on left/center completely legible */}
              <div
                className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#FBF8F3]/95 via-[#FBF8F3]/85 sm:via-[#FBF8F3]/75 to-[#FBF8F3]/40 sm:to-transparent"
              />
            </div>

            {/* Foreground Content */}
            <div className="relative z-[2] max-w-lg text-left sm:text-left">
              <GoldRule className="!mx-0 mb-6" />

              <div className="mb-8">
                <ScrollReveal
                  baseOpacity={0.15}
                  enableBlur={true}
                  blurStrength={4}
                  containerClassName="mb-3"
                  textClassName={`text-lg sm:text-xl md:text-2xl font-light italic leading-relaxed text-[#2B2623] ${
                    lang === 'ml' ? 'font-gayathri font-semibold' : ''
                  }`}
                >
                  {t.blessing.line1}
                </ScrollReveal>

                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  blurStrength={3}
                  containerClassName="mb-6"
                  textClassName={`text-xs sm:text-sm font-normal leading-relaxed text-[#524B43] ${
                    lang === 'ml' ? 'font-gayathri' : ''
                  }`}
                >
                  {t.blessing.line2}
                </ScrollReveal>
              </div>

              <div className="space-y-1">
                <p
                  className="text-xs tracking-[0.25em] uppercase text-[#8C682A] font-semibold"
                  style={{
                    fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                  }}
                >
                  {t.blessing.signoff}
                </p>
                <p
                  className="text-xl sm:text-2xl font-medium text-[#141211]"
                  style={{
                    fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                    fontWeight: lang === 'ml' ? 700 : 500,
                  }}
                >
                  {t.blessing.family}
                </p>
              </div>

              {/* Special Mentions */}
              {t.blessing.specialMentions && (
                <div className="space-y-1 mt-5 sm:mt-6">
                  <p
                    className="text-xs tracking-[0.25em] uppercase text-[#8C682A] font-semibold"
                    style={{
                      fontFamily: lang === 'ml' ? 'var(--font-gayathri), sans-serif' : 'var(--font-cinzel), serif',
                    }}
                  >
                    {t.blessing.specialMentionsLabel}
                  </p>
                  <p
                    className="text-lg sm:text-xl font-medium text-[#2B2623]"
                    style={{
                      fontFamily: lang === 'ml' ? 'var(--font-gayathri), serif' : 'var(--font-cormorant), serif',
                      fontWeight: lang === 'ml' ? 700 : 500,
                    }}
                  >
                    {t.blessing.specialMentions}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Copyright Hallmark */}
            <div className="relative z-[2] pt-8 mt-6 border-t border-[#8C682A]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-[#7A6E65] tracking-[0.18em] uppercase">
              <span style={{ fontFamily: 'var(--font-cinzel), serif' }}>
                Anjana &amp; Jishnu
              </span>
              <span className="mt-1 sm:mt-0 font-medium text-[#8C682A]">
                13 September 2026
              </span>
            </div>

          </div>
        </footer>
      </main>
    </SmoothScroll>
  </>
);
}
