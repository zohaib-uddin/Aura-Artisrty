import React, { useState, useEffect, useRef } from 'react';
import { HeroOrb } from './HeroOrb';
import { FloatingCharacters } from './FloatingCharacters';
import { Sparkles, Play, Shield, ArrowRight, Volume2, VolumeX, Compass, Bell } from 'lucide-react';
import { AURA_SERVICES } from '../data/auraData';

interface HeroSectionProps {
  onStartProject: () => void;
  onOpenShowreel: () => void;
  onScrollToServices?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onOpenShowreel,
  onScrollToServices
}) => {
  // Scramble decode title text effect on page load (runs once on mount)
  const [headline, setHeadline] = useState('DIGITAL DIMENSIONS');
  const targetHeadline = 'DIGITAL DIMENSIONS';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$&*';

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setHeadline(
        targetHeadline
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return targetHeadline[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= targetHeadline.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Stats count up simulation
  const [assetCount, setAssetCount] = useState(0);
  const [reviewRating, setReviewRating] = useState(0);

  useEffect(() => {
    let current = 0;
    const timer = setInterval(() => {
      current += 400;
      if (current >= 12000) {
        setAssetCount(12000);
        clearInterval(timer);
      } else {
        setAssetCount(current);
      }
    }, 40);

    let rating = 0;
    const ratingTimer = setInterval(() => {
      rating += 0.2;
      if (rating >= 4.9) {
        setReviewRating(4.9);
        clearInterval(ratingTimer);
      } else {
        setReviewRating(parseFloat(rating.toFixed(1)));
      }
    }, 60);

    return () => {
      clearInterval(timer);
      clearInterval(ratingTimer);
    };
  }, []);

  // Sound Synth Chime
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Full Cinematic SpaceX Space Canvas Ref
  const spaceCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = spaceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let h = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      h = canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    window.addEventListener('resize', handleResize);

    // Astronomical Elements
    interface Star {
      x: number;
      y: number;
      size: number;
      alpha: number;
      twinkleSpeed: number;
      color: string;
    }

    const stars: Star[] = Array.from({ length: 140 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.05 + 0.01,
      color: Math.random() > 0.6 ? '#EC4899' : Math.random() > 0.3 ? '#06B6D4' : '#FFFFFF'
    }));

    // Shooting Comets
    interface Comet {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      alpha: number;
    }

    let comets: Comet[] = [];

    const createComet = () => {
      if (Math.random() < 0.03) {
        comets.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.4,
          length: Math.random() * 80 + 60,
          speed: Math.random() * 6 + 4,
          angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
          alpha: 1
        });
      }
    };

    // SpaceX Cinematic Rocket Spacecraft
    let rocketX = -100;
    let rocketY = h * 0.6;
    const rocketSpeed = 1.8;

    interface Particle {
      x: number;
      y: number;
      size: number;
      alpha: number;
      vx: number;
      vy: number;
      color: string;
    }
    const fireTrail: Particle[] = [];

    let time = 0;

    const renderSpace = () => {
      time += 0.02;
      ctx.clearRect(0, 0, w, h);

      // Draw Glowing Cosmic Nebula Dust
      const nebGrad1 = ctx.createRadialGradient(w * 0.2, h * 0.3, 50, w * 0.2, h * 0.3, 300);
      nebGrad1.addColorStop(0, 'rgba(236, 72, 153, 0.15)');
      nebGrad1.addColorStop(1, 'transparent');
      ctx.fillStyle = nebGrad1;
      ctx.beginPath();
      ctx.arc(w * 0.2, h * 0.3, 300, 0, Math.PI * 2);
      ctx.fill();

      const nebGrad2 = ctx.createRadialGradient(w * 0.8, h * 0.7, 50, w * 0.8, h * 0.7, 350);
      nebGrad2.addColorStop(0, 'rgba(168, 85, 247, 0.18)');
      nebGrad2.addColorStop(1, 'transparent');
      ctx.fillStyle = nebGrad2;
      ctx.beginPath();
      ctx.arc(w * 0.8, h * 0.7, 350, 0, Math.PI * 2);
      ctx.fill();

      // Draw Twinkling Stars
      stars.forEach((star) => {
        const currentAlpha = Math.abs(Math.sin(time * star.twinkleSpeed * 10)) * star.alpha;
        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Earth / Celestial Planet Spheres
      const planetX = w * 0.82;
      const planetY = h * 0.22;
      const planetRadius = 45;

      // Atmosphere Glow
      const atmGrad = ctx.createRadialGradient(planetX, planetY, planetRadius, planetX, planetY, planetRadius * 1.8);
      atmGrad.addColorStop(0, 'rgba(6, 182, 212, 0.4)');
      atmGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.15)');
      atmGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = atmGrad;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(planetX, planetY, planetRadius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Earth Planet Body
      const planetGrad = ctx.createLinearGradient(
        planetX - planetRadius,
        planetY - planetRadius,
        planetX + planetRadius,
        planetY + planetRadius
      );
      planetGrad.addColorStop(0, '#06b6d4');
      planetGrad.addColorStop(0.4, '#3b82f6');
      planetGrad.addColorStop(0.8, '#a855f7');
      planetGrad.addColorStop(1, '#090214');
      ctx.fillStyle = planetGrad;
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(planetX, planetY, planetRadius, 0, Math.PI * 2);
      ctx.fill();

      // Planet Orbital Ring
      ctx.save();
      ctx.translate(planetX, planetY);
      ctx.rotate(-0.3);
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, planetRadius * 2.1, planetRadius * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Shooting Comets
      createComet();
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += Math.cos(c.angle) * c.speed;
        c.y += Math.sin(c.angle) * c.speed;
        c.alpha -= 0.015;

        if (c.alpha <= 0) {
          comets.splice(i, 1);
          continue;
        }

        const tailX = c.x - Math.cos(c.angle) * c.length;
        const tailY = c.y - Math.sin(c.angle) * c.length;

        const cometGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
        cometGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        cometGrad.addColorStop(0.3, 'rgba(236, 72, 153, 0.8)');
        cometGrad.addColorStop(1, 'transparent');

        ctx.strokeStyle = cometGrad;
        ctx.lineWidth = 2;
        ctx.globalAlpha = c.alpha;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      // Render Cinematic SpaceX Style Rocket
      rocketX += rocketSpeed;
      rocketY = h * 0.6 + Math.sin(rocketX * 0.008) * 30;

      if (rocketX > w + 150) {
        rocketX = -150;
      }

      // Add fiery exhaust particles
      for (let k = 0; k < 2; k++) {
        fireTrail.push({
          x: rocketX - 30,
          y: rocketY + (Math.random() * 8 - 4),
          size: Math.random() * 7 + 4,
          alpha: 1,
          vx: -(Math.random() * 3 + 2),
          vy: Math.random() * 1.5 - 0.75,
          color: Math.random() > 0.5 ? '#EC4899' : Math.random() > 0.25 ? '#F59E0B' : '#06B6D4'
        });
      }

      // Render exhaust trail
      for (let i = fireTrail.length - 1; i >= 0; i--) {
        const p = fireTrail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;
        p.size *= 0.95;

        if (p.alpha <= 0) {
          fireTrail.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Cinematic Rocket Fuselage
      ctx.save();
      ctx.translate(rocketX, rocketY);
      ctx.rotate(0.1);

      // Main silver body
      ctx.fillStyle = '#f8fafc';
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(35, 0);
      ctx.lineTo(-20, -12);
      ctx.lineTo(-28, -6);
      ctx.lineTo(-28, 6);
      ctx.lineTo(-20, 12);
      ctx.closePath();
      ctx.fill();

      // Pink & Purple Wing Fins
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(-12, -12);
      ctx.lineTo(-32, -24);
      ctx.lineTo(-24, -4);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-12, 12);
      ctx.lineTo(-32, 24);
      ctx.lineTo(-24, 4);
      ctx.closePath();
      ctx.fill();

      // Cyan Cockpit Window
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.arc(8, 0, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(renderSpace);
    };

    renderSpace();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
   <section className="relative min-h-0 sm:min-h-[85vh] md:min-h-[92vh] flex flex-col items-center justify-center pt-28 sm:pt-20 pb-8 sm:pb-16 px-3 sm:px-6 overflow-hidden">
      {/* 6 Side Floating Characters (2D, 3D, NFT, Anime - No Background Cutouts) */}
      <FloatingCharacters />

      {/* Background SpaceX Canvas */}
      <canvas
        ref={spaceCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Top Floating Status Chips Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mb-4 sm:mb-8">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#1e0a2e]/80 border border-purple-500/40 text-[10px] sm:text-xs font-mono-code text-gray-200 shadow-xl backdrop-blur-md">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>STATUS:</span>
          <span className="text-emerald-400 font-bold">ACCEPTING PROJECTS</span>
        </div>

        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#1e0a2e]/80 border border-purple-500/40 text-[10px] sm:text-xs font-mono-code text-gray-200 shadow-xl backdrop-blur-md">
          <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400" />
          <span className="text-pink-300 font-bold">100% Commercial IP</span>
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/60 border border-white/20 text-[10px] sm:text-xs font-mono-code text-cyan-300 hover:text-white transition-all cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400" /> : <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400" />}
          <span>{soundEnabled ? 'Chime ON' : 'Muted'}</span>
        </button>
      </div>

      {/* Main Center Hero Layout */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 mb-4 sm:mb-6 backdrop-blur-md shadow-[0_0_25px_rgba(236,72,153,0.3)]">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 animate-spin" />
          <span className="font-mono-code text-[11px] sm:text-xs font-bold text-pink-200 tracking-wider uppercase">
            DIGITAL CREATIONS
          </span>
        </div>

        {/* Planet Orb Backdrop */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-80 pointer-events-none -z-10">
          <HeroOrb />
        </div>

        {/* Main Title */}
       <h1 className="text-[26px] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[1.1] select-none mb-3 sm:mb-6 drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex flex-col items-center">
  <span className="block">AURA ARTISTRY</span>
  <span className="block font-heading aura-gradient-nebula tracking-wider text-lg sm:text-4xl md:text-5xl lg:text-6xl mt-1">
            {headline}
          </span>
        </h1>

        {/* Subtitle */}
       <p className="max-w-2xl text-[11px] sm:text-base md:text-lg text-gray-200 font-normal leading-relaxed mb-5 sm:mb-10 drop-shadow-md px-2">
          Pioneering WebGL 3D sites, 3D mascot logos, VTuber character rigging, stream overlays, and custom digital identities for global creators and studios.
        </p>

               {/* CTA Buttons — chota text + neeche push */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mt-16 sm:mt-0 mb-4 sm:mb-12 w-full px-2">
          <button
            onClick={onStartProject}
            className="aura-btn-primary max-w-[165px] h-12 cursor-pointer sm:max-w-none w-auto whitespace-nowrap px-3.5 sm:px-8 py-2 sm:py-4 rounded-full text-[10px] sm:text-base font-bold text-white flex items-center justify-center gap-1 sm:gap-2 shadow-2xl group hover:scale-105 active:scale-95 transition-all"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {onScrollToServices && (
            <button
              onClick={onScrollToServices}
              className="bg-[#12041e] max-w-[155px] h-13 cursor-pointer sm:max-w-none w-auto whitespace-nowrap px-3 sm:px-6 py-2 sm:py-4 rounded-full text-[10px] sm:text-base font-bold text-cyan-300 hover:text-white flex items-center justify-center gap-1 sm:gap-2 border border-cyan-500/40 hover:border-cyan-300 transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <Compass className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
              <span>Explore Services</span>
            </button>
          )}
        </div>
        
                 {/* Hero Stats Banner — mobile pe 3 cols aik row, aur neeche push kiya */}
    <div className="w-full max-w-3xl bg-[#190827]/90 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-6 grid grid-cols-3 gap-1 sm:gap-4 divide-x divide-purple-800/40 border border-purple-800/50 shadow-2xl mt-0 sm:mt-0">
          <div className="flex flex-col items-center justify-center px-1 sm:px-2">
            <span className="font-mono-code text-base sm:text-3xl font-extrabold text-white">12k+</span>
            <span className="text-[9px] sm:text-xs text-gray-300 font-medium uppercase tracking-wider mt-0.5 text-center leading-tight">3D Assets Delivered</span>
          </div>
          <div className="flex flex-col items-center justify-center px-1 sm:px-2">
            <span className="font-mono-code text-base sm:text-3xl font-extrabold text-amber-400 flex items-center gap-1">★ {reviewRating}</span>
            <span className="text-[9px] sm:text-xs text-gray-300 font-medium uppercase tracking-wider mt-0.5 text-center leading-tight">6k+ Client Reviews</span>
          </div>
          <div className="flex flex-col items-center justify-center px-1 sm:px-2">
            <span className="font-mono-code text-base sm:text-3xl font-extrabold text-cyan-400">100%</span>
            <span className="text-[9px] sm:text-xs text-gray-300 font-medium uppercase tracking-wider mt-0.5 text-center leading-tight">Commercial IP Transfer</span>
          </div>
        </div>
      </div>
    </section>
  );
};
