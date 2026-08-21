'use client';

import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  dx: number;
  dy: number;
  rot: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  sway: number;
  swaySpeed: number;
  opacity: number;
  colorType: number;
}

export function SakuraPetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      // Only recalculate on actual horizontal width changes (orientation/window resizing),
      // ignoring vertical height shifts caused by mobile address bar collapse.
      if (Math.abs(window.innerWidth - w) > 10) {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', onResize);

    // Subtle, small quantity of petals (12-18 on desktop, 8-12 on mobile)
    const count = Math.min(Math.max(Math.floor(w / 100), 10), 18);
    const petals: Petal[] = Array.from({ length: count }, () => makePetal(w, h, true));

    function makePetal(width: number, height: number, initial = false): Petal {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -25,
        size: Math.random() * 7 + 8, // 8px to 15px
        dx: (Math.random() - 0.45) * 0.45,
        dy: Math.random() * 0.5 + 0.4, // gentle drifting speed
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: Math.random() * 0.02 + 0.008,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.012 + 0.006,
        opacity: Math.random() * 0.35 + 0.3,
        colorType: Math.floor(Math.random() * 3),
      };
    }

    function drawPetal(p: Petal) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(p.flip), 1); // 3D fluttering flip effect
      ctx.globalAlpha = p.opacity;

      ctx.beginPath();
      // Natural heart/botanical petal contour
      ctx.moveTo(0, -p.size * 0.6);
      ctx.bezierCurveTo(
        p.size * 0.55, -p.size * 0.75,
        p.size * 0.65, p.size * 0.25,
        0, p.size * 0.65
      );
      ctx.bezierCurveTo(
        -p.size * 0.65, p.size * 0.25,
        -p.size * 0.55, -p.size * 0.75,
        0, -p.size * 0.6
      );

      // Delicate gradient coloring (blush pink, warm rose, soft gold shimmer)
      if (p.colorType === 0) {
        ctx.fillStyle = '#F7D6D0'; // Soft blossom blush
      } else if (p.colorType === 1) {
        ctx.fillStyle = '#ECC5BE'; // Warm rose petal
      } else {
        ctx.fillStyle = '#E8C59A'; // Gold-tinted petal
      }

      ctx.fill();
      ctx.restore();
    }

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      for (const p of petals) {
        p.sway += p.swaySpeed;
        p.flip += p.flipSpeed;
        p.rot += p.rotSpeed;
        p.x += p.dx + Math.sin(p.sway) * 0.4;
        p.y += p.dy;

        // Reset when falling out of viewport
        if (p.y > h + 25) {
          Object.assign(p, makePetal(w, h, false));
        }
        if (p.x > w + 25) p.x = -20;
        if (p.x < -25) p.x = w + 20;

        drawPetal(p);
      }

      raf = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[40]"
      aria-hidden="true"
    />
  );
}
