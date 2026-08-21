'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
}

interface ScrollRevealProps {
  children: string;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  style?: React.CSSProperties;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';
}

export default function ScrollReveal({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.12,
  baseRotation = 0,
  blurStrength = 4,
  containerClassName = '',
  textClassName = '',
  style,
  rotationEnd = 'bottom 80%',
  wordAnimationEnd = 'bottom 75%',
  as: Component = 'div',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const splitText = useMemo(() => {
    const text = typeof children === 'string' ? children : '';
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return <span key={index}>{word}</span>;
      return (
        <span className="scroll-reveal-word inline-block whitespace-pre transform-gpu" key={index}>
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const ctx = gsap.context(() => {
      if (baseRotation !== 0 && !isMobile) {
        gsap.fromTo(
          el,
          { transformOrigin: '0% 50%', rotate: baseRotation },
          {
            ease: 'none',
            rotate: 0,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 92%',
              end: rotationEnd,
              scrub: 0.5,
            },
          }
        );
      }

      const wordElements = el.querySelectorAll('.scroll-reveal-word');

      if (wordElements.length > 0) {
        gsap.fromTo(
          wordElements,
          { opacity: baseOpacity, y: isMobile ? 6 : 0, willChange: 'opacity, transform' },
          {
            ease: 'none',
            opacity: 1,
            y: 0,
            stagger: isMobile ? 0.02 : 0.04,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 90%',
              end: wordAnimationEnd,
              scrub: 0.5,
            },
          }
        );

        if (enableBlur && !isMobile) {
          gsap.fromTo(
            wordElements,
            { filter: `blur(${blurStrength}px)` },
            {
              ease: 'none',
              filter: 'blur(0px)',
              stagger: 0.04,
              scrollTrigger: {
                trigger: el,
                scroller,
                start: 'top 90%',
                end: wordAnimationEnd,
                scrub: 0.5,
              },
            }
          );
        }
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [
    children,
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
  ]);

  return (
    <Component
      ref={containerRef as any}
      className={`my-1 ${containerClassName}`}
      style={style}
    >
      <span className={`leading-relaxed ${textClassName}`}>{splitText}</span>
    </Component>
  );
}
