import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  MILESTONES,
  TOOLS_MARQUEE,
  AWARDS,
  TEAM_MEMBERS
} from '../data/auraData';
import {
  Sparkles, Rocket, Cpu, Globe, Brain, Shield, Award, Trophy,
  MessageSquare, Zap, Terminal, ExternalLink, CheckCircle2,
  Eye, Layers, Code, ArrowRight, Compass, Radio, Copy
} from 'lucide-react';

// ─── Import portfolio/character images for orbit ring ──────────────────────────
// Reuse the same images from FloatingCharacters pool
import orbitImg1 from '../assets/characters/arcade-robot.png';
import orbitImg2 from '../assets/characters/mecha-hero.png';
import orbitImg3 from '../assets/characters/street-cartoon.png';
import orbitImg4 from '../assets/characters/anime-silhouette.png';
import orbitImg5 from '../assets/characters/mecha-hero.png';
import orbitImg6 from '../assets/characters/cyborg-avatar.png';

// ─── Import useCountUp hook ────────────────────────────────────────────────────
import { useCountUp } from '../hooks/useCountUp';

// ─── SVG Avatar Stickers (same style as testimonials) ──────────────────────────
const TEAM_AVATAR_SVGS: React.FC<{ size?: number }>[] = [
  // 0 — Founder (gold crown, confident)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#0e0318"/>
      <circle cx="50" cy="50" r="48" stroke="#fbbf24" strokeWidth="2" opacity="0.6"/>
      <path d="M26 42 C26 24, 74 24, 74 42 L72 38 C70 28, 30 28, 28 38 Z" fill="#1e1b4b"/>
      <ellipse cx="50" cy="54" rx="20" ry="18" fill="#fde68a"/>
      <ellipse cx="40" cy="52" rx="5" ry="6" fill="#1e1b4b"/>
      <ellipse cx="60" cy="52" rx="5" ry="6" fill="#1e1b4b"/>
      <circle cx="41" cy="50" r="2" fill="white"/>
      <circle cx="61" cy="50" r="2" fill="white"/>
      <path d="M42 65 Q50 71 58 65" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Crown */}
      <polygon points="30,28 35,16 42,24 50,10 58,24 65,16 70,28" fill="#fbbf24"/>
      <polygon points="34,28 38,20 44,26 50,16 56,26 62,20 66,28" fill="#f59e0b"/>
      <circle cx="50" cy="14" r="3" fill="#ec4899"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#1e1b4b"/>
      <path d="M44 76 L50 86 L56 76" stroke="#fbbf24" strokeWidth="2" fill="none"/>
    </svg>
  ),
  // 1 — VTuber Rigger (pink cat ears)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#1a0525"/>
      <circle cx="50" cy="50" r="48" stroke="#ec4899" strokeWidth="2" opacity="0.6"/>
      <polygon points="30,28 22,8 40,22" fill="#ec4899"/>
      <polygon points="70,28 78,8 60,22" fill="#ec4899"/>
      <polygon points="30,28 26,14 37,23" fill="#f9a8d4"/>
      <polygon points="70,28 74,14 63,23" fill="#f9a8d4"/>
      <path d="M24 44 C24 28, 76 28, 76 44 L74 40 C72 30, 28 30, 26 40 Z" fill="#7c3aed"/>
      <ellipse cx="50" cy="54" rx="19" ry="17" fill="#fef3c7"/>
      <ellipse cx="40" cy="52" rx="5" ry="7" fill="#ec4899"/>
      <ellipse cx="60" cy="52" rx="5" ry="7" fill="#ec4899"/>
      <circle cx="41" cy="49" r="2.5" fill="white"/>
      <circle cx="61" cy="49" r="2.5" fill="white"/>
      <ellipse cx="34" cy="60" rx="5" ry="3" fill="#f9a8d4" opacity="0.5"/>
      <ellipse cx="66" cy="60" rx="5" ry="3" fill="#f9a8d4" opacity="0.5"/>
      <path d="M44 64 Q50 68 56 64" stroke="#be185d" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#581c87"/>
    </svg>
  ),
  // 4 — Developer (green glasses, code)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#021a0a"/>
      <circle cx="50" cy="50" r="48" stroke="#22c55e" strokeWidth="2" opacity="0.6"/>
      <path d="M26 40 C24 20, 40 14, 50 18 C60 14, 76 20, 74 40 L70 36 C68 24, 32 24, 30 36 Z" fill="#14532d"/>
      <path d="M38 18 L34 8 M50 16 L50 6 M62 18 L66 8" stroke="#166534" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="50" cy="54" rx="20" ry="18" fill="#fde68a"/>
      <rect x="28" y="46" width="18" height="14" rx="4" fill="none" stroke="#22c55e" strokeWidth="3"/>
      <rect x="54" y="46" width="18" height="14" rx="4" fill="none" stroke="#22c55e" strokeWidth="3"/>
      <line x1="46" y1="53" x2="54" y2="53" stroke="#22c55e" strokeWidth="2.5"/>
      <circle cx="37" cy="53" r="3" fill="#14532d"/>
      <circle cx="63" cy="53" r="3" fill="#14532d"/>
      <circle cx="38" cy="52" r="1" fill="white"/>
      <circle cx="64" cy="52" r="1" fill="white"/>
      <path d="M42 66 Q50 72 58 66" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#052e16"/>
      <text x="50" y="92" textAnchor="middle" fontSize="9" fill="#22c55e" fontFamily="monospace">{'</>'}</text>
    </svg>
  ),
  // 5 — Marketing (pink blazer, confident)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#1a0520"/>
      <circle cx="50" cy="50" r="48" stroke="#f472b6" strokeWidth="2" opacity="0.6"/>
      <path d="M22 46 C20 22, 80 22, 78 46 L80 68 C76 62, 72 66, 72 60 L72 46 C72 30, 28 30, 28 46 L28 60 C28 66, 24 62, 20 68 Z" fill="#be185d"/>
      <path d="M28 46 C28 32, 72 32, 72 46" fill="#ec4899"/>
      <ellipse cx="50" cy="54" rx="19" ry="17" fill="#fef3c7"/>
      <ellipse cx="40" cy="52" rx="5" ry="6" fill="#be185d"/>
      <ellipse cx="60" cy="52" rx="5" ry="6" fill="#be185d"/>
      <circle cx="41" cy="50" r="2" fill="white"/>
      <circle cx="61" cy="50" r="2" fill="white"/>
      <path d="M34 48 L30 44 M36 46 L33 42" stroke="#831843" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M66 48 L70 44 M64 46 L67 42" stroke="#831843" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="50" cy="65" rx="6" ry="3.5" fill="#ec4899"/>
      <circle cx="28" cy="58" r="3" fill="#fbbf24"/>
      <circle cx="72" cy="58" r="3" fill="#fbbf24"/>
      <path d="M18 80 C18 72, 82 72, 82 80 L82 100 L18 100 Z" fill="#831843"/>
      <path d="M44 76 L50 86 L56 76" stroke="#fbbf24" strokeWidth="2" fill="none"/>
    </svg>
  ),
  // 8 — 3D Artist (red spiky, intense)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#0a0008"/>
      <circle cx="50" cy="50" r="48" stroke="#ef4444" strokeWidth="2" opacity="0.6"/>
      <path d="M24 44 L20 20 L34 32 L30 10 L44 28 L42 8 L54 26 L58 6 L62 28 L70 12 L68 34 L80 22 L76 44 Z" fill="#18181b"/>
      <path d="M30 44 C30 32, 70 32, 70 44" fill="#27272a"/>
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fde68a"/>
      <path d="M32 50 L46 50 L44 60 L34 60 Z" fill="white" stroke="#18181b" strokeWidth="1.5"/>
      <path d="M54 50 L68 50 L66 60 L56 60 Z" fill="white" stroke="#18181b" strokeWidth="1.5"/>
      <rect x="36" y="52" width="6" height="7" rx="1" fill="#ef4444"/>
      <rect x="58" y="52" width="6" height="7" rx="1" fill="#ef4444"/>
      <circle cx="38" cy="54" r="1.5" fill="white"/>
      <circle cx="60" cy="54" r="1.5" fill="white"/>
      <path d="M42 67 L58 67" stroke="#78350f" strokeWidth="2" strokeLinecap="round"/>
      <rect x="24" y="42" width="52" height="5" rx="2" fill="#ef4444"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#18181b"/>
      <path d="M40 76 L50 90 L60 76" stroke="#ef4444" strokeWidth="2.5" fill="none"/>
    </svg>
  ),
  // 10 — AI Engineer (teal curly, phone)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#021010"/>
      <circle cx="50" cy="50" r="48" stroke="#14b8a6" strokeWidth="2" opacity="0.6"/>
      <circle cx="32" cy="30" r="10" fill="#134e4a"/>
      <circle cx="50" cy="24" r="11" fill="#0f766e"/>
      <circle cx="68" cy="30" r="10" fill="#134e4a"/>
      <circle cx="26" cy="40" r="8" fill="#134e4a"/>
      <circle cx="74" cy="40" r="8" fill="#134e4a"/>
      <ellipse cx="50" cy="56" rx="20" ry="18" fill="#d97706" opacity="0.8"/>
      <ellipse cx="40" cy="54" rx="5" ry="5" fill="#134e4a"/>
      <ellipse cx="60" cy="54" rx="5" ry="5" fill="#134e4a"/>
      <circle cx="41" cy="52" r="2" fill="white"/>
      <circle cx="61" cy="52" r="2" fill="white"/>
      <path d="M38 66 Q50 76 62 66" stroke="#451a03" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M40 66 Q50 73 60 66" fill="white" opacity="0.8"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#0f766e"/>
      <rect x="62" y="78" width="12" height="18" rx="3" fill="#021010" stroke="#14b8a6" strokeWidth="1.5"/>
      <rect x="64" y="81" width="8" height="10" rx="1" fill="#14b8a6" opacity="0.4"/>
    </svg>
  ),
  // 11 — Designer (lavender beret, brush)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#0d0520"/>
      <circle cx="50" cy="50" r="48" stroke="#c084fc" strokeWidth="2" opacity="0.6"/>
      <path d="M22 46 C20 22, 80 22, 78 46 L80 80 C76 74, 74 78, 74 72 L74 46 C74 30, 26 30, 26 46 L26 72 C26 78, 24 74, 20 80 Z" fill="#581c87"/>
      <path d="M26 46 C26 32, 74 32, 74 46" fill="#7c3aed"/>
      <path d="M62 30 L66 46 L62 46 L58 30 Z" fill="#ec4899" opacity="0.7"/>
      <ellipse cx="42" cy="28" rx="18" ry="8" fill="#c084fc"/>
      <circle cx="42" cy="22" r="4" fill="#e9d5ff"/>
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fef3c7"/>
      <ellipse cx="40" cy="54" rx="5" ry="6" fill="#581c87"/>
      <ellipse cx="60" cy="54" rx="5" ry="6" fill="#581c87"/>
      <circle cx="41" cy="52" r="2" fill="white"/>
      <circle cx="61" cy="52" r="2" fill="white"/>
      <ellipse cx="50" cy="66" rx="5" ry="3" fill="#ec4899"/>
      <line x1="74" y1="36" x2="82" y2="20" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="83" cy="18" r="4" fill="#ec4899"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#581c87"/>
    </svg>
  ),
  // 13 — Motion Director (amber aviators)
  ({ size = 80 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="50" fill="#0d0800"/>
      <circle cx="50" cy="50" r="48" stroke="#f59e0b" strokeWidth="2" opacity="0.6"/>
      <path d="M26 44 C26 26, 74 26, 74 44 L72 40 C70 30, 30 30, 28 40 Z" fill="#451a03"/>
      <path d="M28 40 C30 32, 70 32, 72 40" fill="#78350f"/>
      <ellipse cx="50" cy="56" rx="20" ry="18" fill="#d97706" opacity="0.8"/>
      <path d="M28 50 Q28 44, 38 44 Q48 44, 48 50 Q48 58, 38 58 Q28 58, 28 50 Z" fill="#0d0800" stroke="#f59e0b" strokeWidth="1.5"/>
      <path d="M52 50 Q52 44, 62 44 Q72 44, 72 50 Q72 58, 62 58 Q52 58, 52 50 Z" fill="#0d0800" stroke="#f59e0b" strokeWidth="1.5"/>
      <line x1="48" y1="50" x2="52" y2="50" stroke="#f59e0b" strokeWidth="2"/>
      <path d="M32 48 L36 46 L34 50 Z" fill="#f59e0b" opacity="0.4"/>
      <path d="M56 48 L60 46 L58 50 Z" fill="#f59e0b" opacity="0.4"/>
      <ellipse cx="50" cy="70" rx="14" ry="6" fill="#78350f" opacity="0.4"/>
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#451a03"/>
      <path d="M38 76 L50 88 L62 76" stroke="#f59e0b" strokeWidth="2.5" fill="none"/>
      <rect x="64" y="80" width="10" height="8" rx="1" fill="#f59e0b"/>
      <line x1="64" y1="83" x2="74" y2="83" stroke="#451a03" strokeWidth="1"/>
    </svg>
  ),
];

const TeamAvatar: React.FC<{ avatarId: number; size?: number }> = ({ avatarId, size = 80 }) => {
  const SvgComp = TEAM_AVATAR_SVGS[avatarId % TEAM_AVATAR_SVGS.length];
  return (
    <div className="relative shrink-0">
      <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-lg scale-110 pointer-events-none" />
      <div className="relative rounded-full overflow-hidden border-2 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
        <SvgComp size={size} />
      </div>
    </div>
  );
};

// ─── Stat Card with Count-Up ───────────────────────────────────────────────────
interface StatCardProps {
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  label: string;
  sub: string;
  borderColor: string;
  textColor: string;
}

const StatCard: React.FC<StatCardProps> = ({
  target, suffix = '', prefix = '', decimals = 0, duration = 2200,
  label, sub, borderColor, textColor
}) => {
  const { display, ref } = useCountUp({ target, suffix, prefix, decimals, duration });
  return (
    <div
      ref={ref}
      className={`aura-glass p-6 sm:p-8 rounded-3xl border ${borderColor} text-center relative overflow-hidden group`}
    >
      <div className={`font-mono-code text-3xl sm:text-5xl font-extrabold ${textColor} mb-2 group-hover:scale-105 transition-transform tabular-nums`}>
        {display}
      </div>
      <div className={`font-mono-code text-xs ${textColor} font-bold uppercase tracking-widest`}>
        {label}
      </div>
      <p className="text-[11px] text-gray-400 mt-1">{sub}</p>
    </div>
  );
};

// ─── Team Member Card (reusable for mobile carousel + desktop grid) ────────────
const TeamMemberCard: React.FC<{ member: any; badgeColors: Record<string, string> }> = ({ member, badgeColors }) => (
  <div className="aura-glass p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10 hover:border-purple-500/40 transition-all duration-300 group hover:-translate-y-1 flex flex-col h-full">
    {/* Avatar + Badge */}
    <div className="flex items-start justify-between mb-3 sm:mb-4">
      <TeamAvatar avatarId={member.avatarId} size={56} />
      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full font-mono-code text-[8px] sm:text-[9px] font-extrabold border ${badgeColors[member.roleTagColor]}`}>
        {member.roleBadge}
      </span>
    </div>

    {/* Name + Role */}
    <h3 className="text-base sm:text-lg font-bold text-white mb-0.5">{member.name}</h3>
    <div className="text-[10px] sm:text-xs font-mono-code text-purple-400 mb-2 sm:mb-3">{member.role}</div>

    {/* Bio */}
    <p className="text-[11px] sm:text-xs text-gray-300 leading-relaxed mb-3 sm:mb-4 flex-1 line-clamp-4">{member.bio}</p>

    {/* Discord */}
    {/* <div className="pt-2 sm:pt-3 border-t border-white/10">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] sm:text-[10px] font-mono-code text-[#818cf8] flex items-center gap-1 truncate">
          <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
          {member.discordUsername}
          <ArrowRight className="w-2 h-2 sm:w-2.5 sm:h-2.5 shrink-0" />
        </span>
        <a
          href={member.discordProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-[9px] sm:text-[10px] font-bold text-white transition-all shadow-sm shrink-0"
        >
          <ExternalLink className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
          Profile
        </a>
      </div>
    </div> */}
  </div>
);




// ─── Orbit Image Component ─────────────────────────────────────────────────────
const ORBIT_IMAGES = [orbitImg1, orbitImg2, orbitImg3, orbitImg4];

interface AboutViewProps {
  onStartCustomProject: () => void;
  onOpenDiscord: () => void;
  karmaVotes: Record<string, boolean>;
  onToggleUpvoteValue: (valueId: string) => void;
  calmMode: boolean;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onStartCustomProject,
  calmMode
}) => {
  const planetCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [decodedTitle, setDecodedTitle] = useState('Crafting Digital 3D Masterpieces');
  const targetTitle = 'Crafting Digital 3D Masterpieces';
  const glyphs = '0123456789ABCDEF#$@%&*';
  const [selectedMilestoneYear, setSelectedMilestoneYear] = useState<string>('2026');
  const [copiedDiscord, setCopiedDiscord] = useState<string | null>(null);

  // Scramble effect
  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecodedTitle(
        targetTitle.split('').map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration) return targetTitle[index];
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join('')
      );
      if (iteration >= targetTitle.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Three.js Planet
  useEffect(() => {
    if (!planetCanvasRef.current) return;
    const canvas = planetCanvasRef.current;
    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const planetGeo = new THREE.IcosahedronGeometry(2.4, 4);
    const planetMat = new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: calmMode ? 0.25 : 0.4 });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    scene.add(planetMesh);

    const coreGeo = new THREE.IcosahedronGeometry(1.6, 2);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xec4899, wireframe: true, transparent: true, opacity: 0.2 });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Gold Ring
    const ringGeo = new THREE.TorusGeometry(3.6, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.8;
    ringMesh.rotation.y = Math.PI / 8;
    scene.add(ringMesh);

    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3.6 + (Math.random() - 0.5) * 0.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0xf43f5e, size: 0.08, transparent: true, opacity: 0.7 });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    particlePoints.rotation.x = ringMesh.rotation.x;
    particlePoints.rotation.y = ringMesh.rotation.y;
    scene.add(particlePoints);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const speed = calmMode ? 0.002 : 0.005;
      planetMesh.rotation.y += speed;
      planetMesh.rotation.x += speed * 0.5;
      coreMesh.rotation.y -= speed * 0.8;
      ringMesh.rotation.z += speed * 0.7;
      particlePoints.rotation.z += speed * 0.7;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!planetCanvasRef.current) return;
      const w = planetCanvasRef.current.clientWidth;
      const h = planetCanvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      [planetGeo, planetMat, coreGeo, coreMat, ringGeo, ringMat, particleGeo, particleMat].forEach(r => r.dispose());
    };
  }, [calmMode]);

  const copyDiscord = (id: string) => {
    navigator.clipboard.writeText(id).catch(() => {});
    setCopiedDiscord(id);
    setTimeout(() => setCopiedDiscord(null), 2000);
  };


  // ─── Team Carousel Auto-Scroll + 3D Effect ────────────────────────────────
  const teamCarouselRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isPausedRef = useRef(false);
  const currentIndexRef = useRef(3); // Start at card #4 (index 3)

  const badgeColors: Record<string, string> = {
    gold: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    violet: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    pink: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
  };

  // 3D scroll effect for mobile carousel
  useEffect(() => {
    const container = teamCarouselRef.current;
    if (!container || window.innerWidth >= 768) return;

    const handleScroll = () => {
      const cards = Array.from(container.children) as HTMLElement[];
      const containerCenter = container.scrollLeft + container.clientWidth / 2;

      cards.forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = containerCenter - cardCenter;
        const absDistance = Math.abs(distance);
        const maxDistance = container.clientWidth * 0.6;
        const ratio = Math.min(absDistance / maxDistance, 1);

        const scale = 1 - ratio * 0.12;
        const rotateY = (distance / maxDistance) * 10;
        const translateZ = -ratio * 40;
        const opacity = 1 - ratio * 0.35;
        const brightness = 1 - ratio * 0.3;

        card.style.transform = `perspective(1200px) scale(${scale}) rotateY(${rotateY}deg) translateZ(${translateZ}px)`;
        card.style.opacity = `${opacity}`;
        card.style.filter = ratio > 0.1 ? `brightness(${brightness})` : 'brightness(1)';
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

    // Auto-scroll logic: every 4 seconds, advance to next card (loop infinitely)
  // FIX: Page scroll issue — use scrollLeft instead of scrollIntoView
  useEffect(() => {
    const container = teamCarouselRef.current;
    if (!container || window.innerWidth >= 768) return;

    const totalCards = container.children.length;
    if (totalCards === 0) return;

    // ✅ NEW: Smooth scroll using scrollLeft (doesn't scroll the page itself)
    const scrollToCard = (index: number, smooth = true) => {
      const cards = container.children;
      if (!cards[index]) return;
      
      const card = cards[index] as HTMLElement;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const containerCenter = container.clientWidth / 2;
      const targetScrollLeft = cardCenter - containerCenter;
      
      if (smooth) {
        container.scrollTo({
          left: targetScrollLeft,
          behavior: 'smooth'
        });
      } else {
        container.scrollLeft = targetScrollLeft;
      }
      currentIndexRef.current = index;
    };

    // ✅ FIX: Remove auto-scroll on page load — stay at hero section
    // Initial position: card #4 (index 3) WITHOUT scrolling the page
    setTimeout(() => scrollToCard(3, false), 100);

    // Auto-scroll function — starts after 4 seconds
    const startAutoScroll = () => {
      autoScrollRef.current = setInterval(() => {
        if (isPausedRef.current) return;
        
        let nextIndex = currentIndexRef.current + 1;
        // Loop back to start when reaching end
        if (nextIndex >= totalCards) {
          nextIndex = 0;
        }
        scrollToCard(nextIndex, true);
      }, 4000); // ⏱️ Har 4 seconds baad (changed from 2000)
    };

    // Pause on user interaction (touch/scroll)
    const pauseAutoScroll = () => {
      isPausedRef.current = true;
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
        autoScrollRef.current = null;
      }
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      
      // Resume after 5 seconds of inactivity
      resumeTimerRef.current = setTimeout(() => {
        isPausedRef.current = false;
        // Sync current index with actual scroll position
        const containerCenter = container.scrollLeft + container.clientWidth / 2;
        const cards = Array.from(container.children) as HTMLElement[];
        let closestIdx = 0;
        let closestDist = Infinity;
        cards.forEach((card, idx) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(containerCenter - cardCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        currentIndexRef.current = closestIdx;
        startAutoScroll();
      }, 5000);
    };

    // Event listeners for user interaction
    container.addEventListener('touchstart', pauseAutoScroll, { passive: true });
    container.addEventListener('mousedown', pauseAutoScroll);
    container.addEventListener('wheel', pauseAutoScroll, { passive: true });
    container.addEventListener('scroll', () => {
      // Reset pause timer on manual scroll
      if (isPausedRef.current && resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = setTimeout(() => {
          isPausedRef.current = false;
          const containerCenter = container.scrollLeft + container.clientWidth / 2;
          const cards = Array.from(container.children) as HTMLElement[];
          let closestIdx = 0;
          let closestDist = Infinity;
          cards.forEach((card, idx) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const dist = Math.abs(containerCenter - cardCenter);
            if (dist < closestDist) {
              closestDist = dist;
              closestIdx = idx;
            }
          });
          currentIndexRef.current = closestIdx;
          startAutoScroll();
        }, 5000);
      }
    }, { passive: true });

    // Start auto-scroll
    startAutoScroll();

    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      container.removeEventListener('touchstart', pauseAutoScroll);
      container.removeEventListener('mousedown', pauseAutoScroll);
      container.removeEventListener('wheel', pauseAutoScroll);
    };
  }, []);

  
  const renderIconForMilestone = (iconName: string) => {
    switch (iconName) {
      case 'spark': return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'rocket': return <Rocket className="w-5 h-5 text-purple-400" />;
      case 'chip': return <Cpu className="w-5 h-5 text-pink-400" />;
      case 'globe': return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'brain': return <Brain className="w-5 h-5 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className="w-full space-y-12 sm:space-y-24 relative z-10">

      {/* ══════════════════════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════════════════════ */}
   <section className="relative w-full min-h-0 sm:min-h-[70vh] md:min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden bg-[#0a0214] pt-36 sm:pt-24 pb-8 sm:pb-16 px-3 sm:px-8 border-y border-purple-500/30">

  {/* Stars BG — UNCHANGED */}
  <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] opacity-20 animate-pulse" />

  {/* Three.js Planet + Orbit Rings — FULLY UNCHANGED */}
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
    <canvas ref={planetCanvasRef} className="w-[320px] h-[320px] sm:w-[550px] sm:h-[550px] md:w-[750px] md:h-[750px] relative z-10" />

    {/* Outer Orbit Ring */}
    <div className="absolute w-[360px] h-[360px] sm:w-[620px] sm:h-[620px] md:w-[840px] md:h-[840px] rounded-full border-2 border-dashed border-purple-500/35 animate-[spin_30s_linear_infinite]">
      {ORBIT_IMAGES.map((src, i) => {
        const angle = (i * 90) * (Math.PI / 180);
        const radius = 50;
        const x = 50 + radius * Math.cos(angle - Math.PI / 2);
        const y = 50 + radius * Math.sin(angle - Math.PI / 2);
        return (
          <div key={i} className="absolute w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className="animate-[spin_30s_linear_infinite_reverse]">
              <img src={src} alt="" draggable={false} className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(236,72,153,0.7)] rounded-full" />
            </div>
          </div>
        );
      })}
    </div>

    {/* Inner Counter-Rotating Ring */}
    <div className="absolute w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] md:w-[620px] md:h-[620px] rounded-full border-2 border-dotted border-pink-500/25 animate-[spin_20s_linear_infinite_reverse]">
      {[orbitImg5, orbitImg6].map((src, i) => {
        const angle = (i * 180) * (Math.PI / 180);
        const x = 50 + 50 * Math.cos(angle - Math.PI / 2);
        const y = 50 + 50 * Math.sin(angle - Math.PI / 2);
        return (
          <div key={i} className="absolute w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className="animate-[spin_20s_linear_infinite]">
              <img src={src} alt="" draggable={false} className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(6,182,212,0.7)] rounded-full" />
            </div>
          </div>
        );
      })}
    </div>

    {/* Gold Ring */}
    <div
      className="absolute rounded-full animate-[spin_40s_linear_infinite]"
      style={{
        width: 'min(520px, 90vw)',
        height: 'min(520px, 90vw)',
        boxShadow: '0 0 0 2px rgba(245,158,11,0.3), 0 0 30px rgba(245,158,11,0.15), inset 0 0 30px rgba(245,158,11,0.05)',
      }}
    >
      <div className="w-full h-full rounded-full border-t-2 border-r-2 border-amber-400/70 animate-pulse" />
    </div>

    {/* Innermost pulsing ring */}
    <div
      className="absolute rounded-full border border-purple-500/20 animate-[spin_50s_linear_infinite_reverse]"
      style={{ width: 'min(360px, 70vw)', height: 'min(360px, 70vw)' }}
    >
      <div className="w-full h-full rounded-full border-b-2 border-l-2 border-pink-400/50 animate-pulse" />
    </div>
  </div>

  {/* Ambient Glow */}
  <div className="absolute inset-0 bg-radial from-purple-900/40 via-pink-900/10 to-transparent pointer-events-none" />

  {/* Badge — compact on mobile */}
  <div className="relative z-10 mb-3 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-300 font-mono-code text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(168,85,247,0.3)]">
    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" />
    <span>THE AURA ARTISTRY MANIFESTO</span>
  </div>

  {/* Title — compact on mobile */}
  <h1 className="relative z-10 text-[28px] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-5xl mb-2 sm:mb-6 px-2">
    Crafting Digital{' '}
    <span className="aura-gradient-text">3D Masterpieces</span>
  </h1>

  {/* Decoded title */}
  <div className="relative z-10 font-mono-code text-[10px] sm:text-xs text-purple-300/80 uppercase tracking-widest mb-3 sm:mb-6">
    [{decodedTitle}]
  </div>

  {/* Description — compact on mobile */}
  <p className="relative z-10 text-[11px] sm:text-base md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-5 sm:mb-10 font-light px-3">
    We forge real-time 60fps WebGL experiences, reactive VTuber rigs, and cyberpunk stream environments for the world&apos;s most visionary creators.
  </p>

  {/* Glass Shards — compact on mobile */}
  <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-4 max-w-4xl px-2">
    {[
      { icon: <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />, text: 'Zero Stock Templates', hover: 'hover:border-purple-500/50' },
      { icon: <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400" />, text: '60 FPS WebGL', hover: 'hover:border-pink-500/50' },
      { icon: <Award className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />, text: 'Full IP Clearance', hover: 'hover:border-amber-500/50' },
    ].map((item, i) => (
      <div key={i} className={`aura-glass-floating px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-lg sm:rounded-2xl border border-white/10 flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs font-semibold text-gray-200 shadow-xl ${item.hover} transition-all`}>
        {item.icon}
        <span>{item.text}</span>
      </div>
    ))}
  </div>

  {/* CTA Buttons — compact, aik row mein */}
  <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4 mt-6 sm:mt-10 w-full px-2">
    <button onClick={onStartCustomProject} className="aura-btn-primary max-w-[150px] sm:max-w-none w-auto whitespace-nowrap px-3.5 sm:px-8 py-2 sm:py-4 rounded-full text-[5px] sm:text-sm font-bold text-white shadow-[0_0_30px_rgba(168,85,247,0.5)] flex items-center justify-center gap-1 sm:gap-2 hover:scale-105 active:scale-95 transition-all">
      <span>Commission</span>
      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
    </button>
    <a href="https://discord.com/users/751613643136827512" target="_blank" rel="noopener noreferrer" className="max-w-[150px] sm:max-w-none w-auto whitespace-nowrap px-3 sm:px-8 py-2 sm:py-4 rounded-full bg-[#5865F2] hover:bg-[#4752C4] font-bold text-[15px] sm:text-sm text-white transition-all flex items-center justify-center gap-1 sm:gap-2 shadow-xl hover:scale-105 active:scale-95">
      <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
      <span>Join with Aura</span>
    </a>
  </div>
</section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-24">

        {/* ══════════════════════════════════════════════════════════
            2. THREE SUPERPOWER CARDS
        ══════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Cpu className="w-6 h-6" />, color: 'purple', title: '60 FPS Real-Time Shaders', desc: 'Custom GLSL raymarching and particle physics optimized for OBS, WebGL, and Unity without dropping frames.' },
            { icon: <Shield className="w-6 h-6" />, color: 'pink', title: '100% Commercial IP Rights', desc: 'Every 3D mesh, VRM avatar, soundscape, and overlay comes with full lifetime commercial rights.' },
            { icon: <Sparkles className="w-6 h-6" />, color: 'amber', title: 'Sub-Division Sculpture', desc: 'Every polygon placed with artistic intentionality. High-poly ZBrush detail baked into game-ready 8K PBR maps.' },
          ].map((card, i) => (
            <div key={i} className={`aura-glass p-8 rounded-3xl border border-${card.color}-500/20 hover:border-${card.color}-500/50 transition-all duration-300 group hover:-translate-y-1`}>
              <div className={`w-12 h-12 rounded-2xl bg-${card.color}-600/20 border border-${card.color}-500/30 flex items-center justify-center mb-6 text-${card.color}-300 group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* ══════════════════════════════════════════════════════════
            3. STUDIO STORY + DISCORD LOUNGE
        ══════════════════════════════════════════════════════════ */}
      <section className="aura-glass rounded-2xl sm:rounded-3xl p-5 sm:p-12 border border-purple-500/30 relative overflow-hidden">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">

    <div className="lg:col-span-7 space-y-4 sm:space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 font-mono-code text-[10px] sm:text-xs text-purple-300">
        <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400" />
        <span>THE ORIGIN STORY</span>
      </div>
      <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
        Forged in Cosmic Space,<br />
        <span className="aura-gradient-text">Unified by Aura Community</span>
      </h2>
      <p className="text-gray-300 text-xs sm:text-base leading-relaxed">
        In early 2018, two self-taught 3D artists started experimenting with Blender in a shared apartment. No clients, no revenue — just pure obsession with digital craft and late-night rendering sessions that would eventually become Aura Artistry.
      </p>
      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
        What began as a hobby quickly erupted into a global syndicate of 45+ specialized sculptors, shader engineers, and audio designers. Today, Aura Artistry powers over 1,200 projects for VTubers, creators, and studios across 30+ countries.
      </p>
      
      {/* Stats — Mobile pe aik row, Desktop pe bhi aik row with dividers */}
      <div className="pt-3 sm:pt-4 border-t border-white/10">
        <div className="grid grid-cols-3 gap-2 sm:gap-6">
          <div className="text-center sm:text-left">
            <span className="font-mono-code text-lg sm:text-2xl font-extrabold text-white block">2018</span>
            <span className="block text-[10px] sm:text-xs text-purple-300">Founding Year</span>
          </div>
          <div className="text-center sm:text-left border-l border-r sm:border-l-0 sm:border-r-0 border-white/10 px-2 sm:px-0">
            <span className="font-mono-code text-lg sm:text-2xl font-extrabold text-amber-300 block">12k+</span>
            <span className="block text-[10px] sm:text-xs text-purple-300">Assets Delivered</span>
          </div>
          <div className="text-center sm:text-left">
            <span className="font-mono-code text-lg sm:text-2xl font-extrabold text-emerald-400 block">100%</span>
            <span className="block text-[10px] sm:text-xs text-purple-300">Independent Craft</span>
          </div>
        </div>
      </div>
    </div>

    {/* Discord Lounge — SVG Avatars + Discord IDs */}
    <div className="lg:col-span-5 relative">
      <div className="aura-glass-floating rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-purple-500/30 space-y-3 sm:space-y-4 shadow-2xl">
        <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono-code text-[10px] sm:text-xs font-bold text-white"># aura-lounge</span>
          </div>
          <span className="font-mono-code text-[9px] sm:text-[10px] text-gray-400">ONLINE GUILD</span>
        </div>

        {/* Member 1 — Founder */}
        <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-[10px] sm:text-xs flex items-start gap-2 sm:gap-3">
          <TeamAvatar avatarId={0} size={32} className="sm:w-10 sm:h-10" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 flex-wrap">
              <span className="font-bold text-white text-[11px] sm:text-xs">Aria Voss</span>
              <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-mono-code bg-amber-500/20 text-amber-300 border border-amber-500/30">Founder</span>
            </div>
            <p className="text-gray-400 mb-1.5 sm:mb-2 leading-relaxed text-[10px] sm:text-xs line-clamp-2">Building Aura Artistry from scratch since 2018. Every great project starts with one bold idea.</p>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="text-[9px] sm:text-[10px] font-mono-code text-[#818cf8] flex items-center gap-1">
                <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                aria.vose
              </span>
              <a
                href="https://discord.com/users/751613643136827512"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-[9px] sm:text-[10px] font-bold text-white transition-all shadow-sm"
              >
                <ExternalLink className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                View
              </a>
            </div>
          </div>
        </div>

        {/* Member 2 — 3D Artist */}
        <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-[10px] sm:text-xs flex items-start gap-2 sm:gap-3">
          <TeamAvatar avatarId={8} size={32} className="sm:w-10 sm:h-10" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 flex-wrap">
              <span className="font-bold text-white text-[11px] sm:text-xs">Luna Park</span>
              <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-mono-code bg-purple-500/20 text-purple-300 border border-purple-500/30">Sales Expert </span>
            </div>
            <p className="text-gray-400 mb-1.5 sm:mb-2 leading-relaxed text-[10px] sm:text-xs line-clamp-2">Expert in finding quality leads, building strong relationships, and driving business growth.</p>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="text-[9px] sm:text-[10px] font-mono-code text-[#818cf8] flex items-center gap-1">
                <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                lunapark_07
              </span>
              <a
                href="https://discord.com/users/1169348975942434848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-[9px] sm:text-[10px] font-bold text-white transition-all shadow-sm"
              >
                <ExternalLink className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                View
              </a>
            </div>
          </div>
        </div>

        <a href="https://discord.com/users/751613643136827512" target="_blank" rel="noopener noreferrer" className="w-full py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#5865F2] hover:bg-[#4752C4] font-bold text-[11px] sm:text-xs text-white transition-all flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg">
          <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span>Join with Aura</span>
        </a>
      </div>
    </div>

  </div>
</section>

        {/* ══════════════════════════════════════════════════════════
            4. STATS BAND — WITH COUNT-UP ANIMATION
        ══════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard target={12000} suffix="+" duration={2400} label="Assets Delivered" sub="100% Commercial Royalty-Free" borderColor="border-purple-500/30" textColor="text-white" />
          <StatCard target={1000} suffix="+" duration={2200} label="Streamers Partnered" sub="VTubers & Twitch Affiliates" borderColor="border-pink-500/30" textColor="text-pink-300" />
          <StatCard target={45} suffix="+" duration={2000} label="Senior Artists" sub="Global 3D Syndicate" borderColor="border-amber-500/30" textColor="text-amber-300" />
          <StatCard target={60} suffix=" FPS" duration={1800} label="Guaranteed Scenes" sub="Zero dropped broadcast frames" borderColor="border-emerald-500/30" textColor="text-emerald-400" />
        </section>

        {/* ══════════════════════════════════════════════════════════
            5. TIMELINE — 2018 to 2026
        ══════════════════════════════════════════════════════════ */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
              AURA ORIGIN LOG
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              The Timeline of <span className="aura-gradient-text">Cosmic Milestones</span>
            </h2>
            <p className="text-gray-400 text-sm">
              From two artists in a shared apartment to an industry-defining 3D WebGL syndicate.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 space-y-6 border-l-2 border-purple-500/30">
            {MILESTONES.map((item) => {
              const isSelected = selectedMilestoneYear === item.year;
              const isNow = item.year === '2026';
              return (
                <div
                  key={item.year}
                  onClick={() => setSelectedMilestoneYear(item.year)}
                  className={`relative aura-glass p-6 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-purple-500 bg-purple-900/20 shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                      : 'border-white/10 hover:border-purple-500/40'
                  } ${isNow ? 'ring-1 ring-emerald-500/30' : ''}`}
                >
                  <div className={`absolute -left-[31px] sm:-left-[47px] top-8 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'bg-purple-600 border-white shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-125' : 'bg-[#050008] border-purple-500/50'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${isNow ? 'bg-emerald-400 animate-pulse' : 'bg-white'}`} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-code text-2xl font-extrabold text-amber-300">{item.year}</span>
                      <span className={`px-2.5 py-0.5 rounded-full font-mono-code text-[10px] font-bold border uppercase ${
                        isNow ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                      }`}>
                        {item.badge}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                      {renderIconForMilestone(item.iconName)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            6. TEAM SECTION — Professional Roles + SVG Avatars
        ══════════════════════════════════════════════════════════ */}
       {/* ══════════════════════════════════════════════════════════
    6. TEAM SECTION — Mobile 3D Carousel + Desktop Grid
══════════════════════════════════════════════════════════ */}
<section className="space-y-6 sm:space-y-8">
  {/* Header */}
  <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3 px-4">
    <span className="font-mono-code text-[10px] sm:text-xs text-purple-400 font-bold uppercase tracking-widest px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
      STUDIO SYNDICATE
    </span>
    <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
      Meet the <span className="aura-gradient-text">Master Architects</span>
    </h2>
    <p className="text-gray-400 text-xs sm:text-sm px-2 leading-relaxed">
      Senior sculptors, shader leads, developers, designers, and growth experts bringing digital dreams to life.
    </p>
  </div>

  {/* Inject carousel styles once */}
  <style>{`
    .team-carousel::-webkit-scrollbar { display: none; }
    .carousel-card {
      transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                  opacity 0.4s ease,
                  filter 0.4s ease;
    }
  `}</style>

  {/* ═══ Mobile: 3D Carousel ═══ */}
  <div className="md:hidden relative">
    {/* Swipe hint */}
    <div className="flex items-center justify-center gap-2 mb-4">
      <span className="w-6 h-0.5 bg-purple-500/40 rounded-full" />
      <span className="text-[9px] font-mono-code text-purple-400 uppercase tracking-wider">Swipe to Explore</span>
      <span className="w-6 h-0.5 bg-purple-500/40 rounded-full" />
    </div>

    <div
      ref={teamCarouselRef}
      className="team-carousel flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-4 px-[10vw]"
      style={{ 
        WebkitOverflowScrolling: 'touch',
        scrollBehavior: 'smooth',
        scrollPaddingInline: '10vw',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }}
    >
      {TEAM_MEMBERS.map((member) => (
        <div
          key={member.id}
          className="carousel-card snap-center shrink-0 w-[80vw] max-w-[320px]"
          style={{ willChange: 'transform, opacity' }}
        >
          <TeamMemberCard member={member} badgeColors={badgeColors} />
        </div>
      ))}
    </div>

    {/* Scroll indicator dots */}
    <div className="flex items-center justify-center gap-1 mt-2">
      {TEAM_MEMBERS.map((_, idx) => (
        <div key={idx} className="w-1 h-1 rounded-full bg-white/30" />
      ))}
    </div>
  </div>

  {/* ═══ Desktop: 4-Column Grid ═══ */}
  <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    {TEAM_MEMBERS.map((member) => (
      <TeamMemberCard key={member.id} member={member} badgeColors={badgeColors} />
    ))}
  </div>
</section>

        

        {/* ══════════════════════════════════════════════════════════
            7. TOOLS MARQUEE & AWARDS
        ══════════════════════════════════════════════════════════ */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest">3D SOFTWARE STACK</span>
            <h2 className="text-2xl font-bold text-white">Engineered with Industry Standard Tools</h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TOOLS_MARQUEE.map((tool, idx) => (
              <div key={idx} className={`px-4 py-2 rounded-2xl border font-mono-code text-xs font-semibold flex items-center gap-2 aura-glass-floating ${tool.categoryColor}`}>
                <span>{tool.name}</span>
                <span className="text-[10px] opacity-60">({tool.category})</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            {AWARDS.map((aw) => (
              <div key={aw.id} className="aura-glass p-5 rounded-2xl border border-amber-500/20 text-center space-y-2 hover:border-amber-500/50 transition-all">
                <Trophy className="w-6 h-6 text-amber-400 mx-auto" />
                <div className="font-bold text-sm text-white">{aw.title}</div>
                <div className="font-mono-code text-[10px] text-amber-300">{aw.category} • {aw.year}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            8. FINAL CTA BAND
        ══════════════════════════════════════════════════════════ */}
        <section className="relative rounded-3xl aura-glass p-8 sm:p-12 border border-purple-500/40 text-center overflow-hidden space-y-1 mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-purple-900/30 pointer-events-none" />
          <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
            <span className="font-mono-code text-xs text-amber-300 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
              COMMISSION YOUR VISION
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              Ready to Ignite Your <span className="aura-gradient-text">3D Digital Aura?</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Whether you need a full 3D VTuber avatar, interactive WebGL site, or custom stream HUD — our syndicate is ready.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button onClick={onStartCustomProject} className="aura-btn-primary px-8 py-4 rounded-full font-bold text-sm text-white shadow-xl flex items-center gap-2">
                <span>Start Custom Order</span><ArrowRight className="w-4 h-4" />
              </button>
              <a href="https://discord.com/users/751613643136827512" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-[#5865F2] hover:bg-[#4752C4] font-bold text-sm text-white transition-all flex items-center gap-2 shadow-xl">
                <MessageSquare className="w-4 h-4" /><span>Join with Aura</span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};