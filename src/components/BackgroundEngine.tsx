/* introduced by prompt nine */
import React, { useEffect, useRef } from 'react';

interface BackgroundEngineProps {
  calmMode?: boolean;
}

export const BackgroundEngine: React.FC<BackgroundEngineProps> = ({ calmMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const starCount = isMobile ? 40 : 120;

    interface Star {
      x: number;
      y: number;
      z: number; // depth layer 1, 2, or 3
      size: number;
      baseAlpha: number;
      twinkleSpeed: number;
      twinkleOffset: number;
    }

    const stars: Star[] = Array.from({ length: starCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.floor(Math.random() * 3) + 1, // 1 (far), 2 (mid), 3 (near)
      size: Math.random() * 1.8 + 0.5,
      baseAlpha: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
      active: boolean;
    }

    let shootingStar: ShootingStar | null = null;
    let lastShootingStarTime = Date.now();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let scrollY = window.scrollY;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Draw Starfield
      stars.forEach((star) => {
        // Parallax speed based on depth layer z
        const speedMultiplier = star.z === 1 ? 0.05 : star.z === 2 ? 0.12 : 0.25;
        const drift = calmMode ? 0 : time * speedMultiplier * 10;
        const scrollOffset = calmMode ? 0 : scrollY * speedMultiplier * 0.15;

        let py = (star.y + drift + scrollOffset) % height;
        if (py < 0) py += height;

        const twinkle = calmMode ? 1 : Math.sin(time * star.twinkleSpeed * 10 + star.twinkleOffset) * 0.35 + 0.65;
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.fillStyle = star.z === 3 ? '#F59E0B' : star.z === 2 ? '#A855F7' : '#FFFFFF';
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(star.x, py, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Desktop Shooting Stars every 7 seconds
      if (!isMobile && !calmMode) {
        const now = Date.now();
        if (!shootingStar && now - lastShootingStarTime > 7000) {
          lastShootingStarTime = now;
          shootingStar = {
            x: Math.random() * width * 0.8 + width * 0.2,
            y: Math.random() * height * 0.3,
            length: Math.random() * 80 + 100,
            speed: Math.random() * 12 + 15,
            opacity: 1,
            angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
            active: true,
          };
        }

        if (shootingStar && shootingStar.active) {
          ctx.save();
          ctx.strokeStyle = '#EC4899';
          ctx.lineWidth = 1.8;
          ctx.globalAlpha = shootingStar.opacity;

          const endX = shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.length;
          const endY = shootingStar.y + Math.sin(shootingStar.angle) * shootingStar.length;

          const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, endX, endY);
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(0.3, '#A855F7');
          grad.addColorStop(1, 'transparent');

          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.restore();

          shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
          shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
          shootingStar.opacity -= 0.015;

          if (shootingStar.opacity <= 0 || shootingStar.x < 0 || shootingStar.y > height) {
            shootingStar = null;
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [calmMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Canvas Starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 2. Blurred Nebula Ambient Blobs */}
      <div className={`absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-purple-900/25 blur-[140px] pointer-events-none ${calmMode ? '' : 'animate-pulse-glow'}`} />
      <div className={`absolute top-1/2 -right-32 w-[550px] h-[550px] rounded-full bg-violet-900/20 blur-[150px] pointer-events-none ${calmMode ? '' : 'animate-pulse-glow'}`} />
      <div className="absolute -bottom-40 left-1/3 w-[700px] h-[500px] rounded-full bg-pink-900/15 blur-[160px] pointer-events-none" />

      {/* 3. Perspective Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" 
      />

      {/* 4. Film Grain Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none mixing-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' h='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 5. Corner Vignette Fade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(5,0,8,0.85)_100%)] pointer-events-none" />
    </div>
  );
};
