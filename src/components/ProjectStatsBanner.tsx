import React from 'react';
import { Award, Users, Rocket, ShieldCheck } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';

// ─── Single Stat Card ──────────────────────────────────────────────────────────
interface StatCardProps {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  sub: string;
  icon: React.ReactNode;
  index: number; // ✅ position-based dividers
}

const StatCard: React.FC<StatCardProps> = ({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 2200,
  label,
  sub,
  icon,
  index,
}) => {
  const { display, ref } = useCountUp({ target, decimals, suffix, prefix, duration });

  // ✅ Mobile (2x2): cross dividers — vertical + horizontal
  // ✅ Desktop (4 cols): sirf vertical dividers
  const dividerClasses = [
    'border-r border-b lg:border-b-0',        // [0] Top-Left  → right + bottom line
    'border-b lg:border-b-0 lg:border-r',     // [1] Top-Right → bottom line (mobile), right (desktop)
    'border-r',                               // [2] Bottom-Left → right line
    '',                                       // [3] Bottom-Right → no line
  ][index] || '';

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center p-5 sm:p-6 lg:p-0 ${
        index < 3 ? 'lg:pr-8' : ''
      } border-purple-800/50 ${dividerClasses}`}
    >
      <div className="p-2 sm:p-3 rounded-2xl bg-black/40 border border-purple-500/30 mb-3 sm:mb-4 shadow-lg">
        <div className="w-5 h-5 sm:w-6 sm:h-6">{icon}</div>
      </div>

      <span className="text-2xl sm:text-4xl lg:text-5xl font-black text-white font-mono-code tracking-tight mb-1 tabular-nums min-w-[60px] sm:min-w-[80px] text-center">
        {display}
      </span>

      <h4 className="text-xs sm:text-base font-bold text-pink-300 mb-0.5 sm:mb-1 leading-tight">{label}</h4>
      <p className="text-[10px] sm:text-xs text-gray-400 font-medium leading-tight">{sub}</p>
    </div>
  );
};

// ─── Main Banner ───────────────────────────────────────────────────────────────
export const ProjectStatsBanner: React.FC = () => {
  return (
    <section className="relative py-10 sm:py-16 px-3 sm:px-6 max-w-7xl mx-auto z-10">
      <div className="bg-gradient-to-r from-[#1b082d] via-[#280c42] to-[#120421] border border-purple-500/30 rounded-2xl sm:rounded-3xl p-2 sm:p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-60 sm:w-80 h-60 sm:h-80 bg-pink-500/10 blur-[80px] sm:blur-[100px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-60 sm:w-80 h-60 sm:h-80 bg-cyan-500/10 blur-[80px] sm:blur-[100px] pointer-events-none rounded-full" />

        {/* ✅ gap-0 on mobile so divider lines meet exactly in the middle (perfect cross) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 lg:gap-8 relative z-10">

          <StatCard
            index={0}
            target={12000}
            suffix="+"
            duration={2200}
            label="Projects Completed"
            sub="3D, Web, Apps & Branding"
            icon={<Rocket className="w-full h-full text-pink-400" />}
          />

          <StatCard
            index={1}
            target={4}
            suffix="+"
            duration={1800}
            label="Global Industry Awards"
            sub="WebGL & Design Excellence"
            icon={<Award className="w-full h-full text-amber-400" />}
          />

          <StatCard
            index={2}
            target={6000}
            suffix="+"
            duration={2000}
            label="Satisfied Clients"
            sub="Streamers, Studios & Founders"
            icon={<Users className="w-full h-full text-cyan-400" />}
          />

          <StatCard
            index={3}
            target={100}
            suffix="%"
            duration={2400}
            label="Commercial IP Rights"
            sub="Full Source Files & Rigs"
            icon={<ShieldCheck className="w-full h-full text-emerald-400" />}
          />

        </div>
      </div>
    </section>
  );
};