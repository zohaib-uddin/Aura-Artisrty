import React, { useState, useEffect, useRef } from 'react';
import { 
  STUDIO_LOCATIONS, 
  COMMISSION_SOCIALS, 
} from '../data/auraData';
import { 
  Radio, MapPin, Mail, Phone, Send, Check, 
  Sparkles, ExternalLink, ShieldCheck, Clock, Calendar, 
  AlertCircle, RefreshCw, ArrowRight, Globe
} from 'lucide-react';

const CONTACT_API_URL = 'https://script.google.com/macros/s/AKfycbzk-5CTQC4EpmVSJuiFGEVaPpVf9JcXLi3aTJfYmnBsjy1uHefwiCkPCgopEnBD4qRz/exec';

interface ContactViewProps {
  prefillService?: string;
  addToast: (type: 'success' | 'info' | 'purple', title: string, message?: string) => void;
  calmMode: boolean;
}

export const ContactView: React.FC<ContactViewProps> = ({ prefillService, addToast, calmMode }) => {
  const [decodedTitle, setDecodedTitle] = useState('Let\'s Shape The Future Together');
  const targetTitle = 'Let\'s Shape The Future Together';
  const glyphs = '0123456789ABCDEF#$@%&*';
  const ringCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', message: '', botTrap: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    try {
      const savedPrefs = localStorage.getItem('aura_contact_prefs');
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs);
        setFormData((prev) => ({ ...prev, name: parsed.name || '' }));
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecodedTitle(targetTitle.split('').map((char, index) => {
        if (char === ' ') return ' ';
        if (index < iteration) return targetTitle[index];
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join(''));
      if (iteration >= targetTitle.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!ringCanvasRef.current) return;
    const canvas = ringCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    let startTime = Date.now();
    const resize = () => { canvas.width = canvas.parentElement?.clientWidth || 600; canvas.height = canvas.parentElement?.clientHeight || 400; };
    resize();
    window.addEventListener('resize', resize);
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!calmMode && window.innerWidth >= 768 && !document.hidden) {
        const elapsed = (Date.now() - startTime) / 1000;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 - 30;
        for (let i = 0; i < 3; i++) {
          const cycle = (elapsed * 0.25 + i * 0.333) % 1;
          const radius = cycle * 220 + 20;
          const alpha = (1 - cycle) * 0.35;
          ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; ctx.lineWidth = 1.5;
          ctx.setLineDash([6, 6]); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.beginPath(); ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4'; ctx.shadowColor = '#06b6d4'; ctx.shadowBlur = 15;
        ctx.fill(); ctx.shadowBlur = 0;
      }
      animId = requestAnimationFrame(render);
    };
    render();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, [calmMode]);

  // ─── Validation ────────────────────────────────────────────────────────────
  const validateField = (fieldName: string, value: string): string => {
    switch (fieldName) {
      case 'name':
        if (!value.trim()) return 'Name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
        return '';
      case 'phone':
        if (!value.trim()) return 'Phone number is required.';
        if (!/^\d{7,15}$/.test(value.replace(/[\s\-\(\)\+]/g, ''))) return 'Enter a valid phone (7-15 digits). e.g. +1 234 567 8900';
        return '';
      case 'discord':
        if (!value.trim()) return 'Discord ID / Username is required.';
        return '';
      case 'instagram':
        if (!value.trim()) return 'Instagram handle / profile link is required.';
        return '';
      case 'facebook':
        if (!value.trim()) return 'Facebook profile link is required.';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 20) return `Please write at least 20 characters (${value.trim().length}/20).`;
        return '';
      default: return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof typeof formData] || '');
    setFormErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setFormErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botTrap) return;

    const fieldsToValidate = ['name', 'email', 'phone', 'discord', 'instagram', 'facebook', 'message'];
    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};
    let hasError = false;

    fieldsToValidate.forEach(field => {
      newTouched[field] = true;
      const error = validateField(field, formData[field as keyof typeof formData] || '');
      if (error) { newErrors[field] = error; hasError = true; }
    });

    setTouched(newTouched);
    setFormErrors(newErrors);
    if (hasError) { addToast('info', 'Validation Error', 'Please complete all required fields correctly.'); return; }

    setIsSubmitting(true);
    try { localStorage.setItem('aura_contact_prefs', JSON.stringify({ name: formData.name })); } catch (e) {}

    try {
      await fetch(CONTACT_API_URL, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name, email: formData.email, phone: formData.phone,
          discord: formData.discord, instagram: formData.instagram, facebook: formData.facebook,
          service: 'General Contact', message: formData.message, source: 'contact_page_form',
        }),
      });
    } catch (err) {}

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      addToast('success', 'Transmission Received!', `${formData.name}, our studio team will reply within 24 hours.`);
      // Reset form after showing success
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', message: '', botTrap: '' });
        setFormErrors({}); setTouched({});
      }, 5000);
    }, 1200);
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'discord': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>);
      case 'twitter': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
      case 'instagram': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>);
      case 'tiktok': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z"/></svg>);
      case 'threads': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017C1.5 8.417 2.35 5.566 3.995 3.516 5.845 1.214 8.598.033 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.716 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.187.408-2.26 1.33-3.022.88-.728 2.108-1.156 3.553-1.238.984-.056 1.897.028 2.757.228-.09-.738-.327-1.327-.71-1.758-.507-.57-1.29-.863-2.328-.872h-.055c-.826 0-1.56.256-2.12.686l-1.2-1.532c.906-.71 2.04-1.078 3.34-1.078h.07c1.594.017 2.85.548 3.733 1.578.77.903 1.19 2.093 1.273 3.558.778.39 1.44.878 1.97 1.46.907.998 1.4 2.283 1.4 3.622 0 .04 0 .08-.002.12.002.04.002.08.002.12 0 1.878-.72 3.54-2.14 4.94-1.82 1.79-4.06 2.57-7.22 2.594z"/></svg>);
      case 'facebook': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>);
      case 'reddit': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-6.991 4.87-3.86 0-6.991-2.176-6.991-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>);
      case 'artstation': return (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24-2.219a2.408 2.408 0 0 0-.495-1.453L14.995 1.44A2.424 2.424 0 0 0 12.833.117h-4.07l10.56 18.294 3.182-5.507a2.424 2.424 0 0 0 .495-1.399zM6.575 17.723l5.42-9.39 5.421 9.39H6.575z"/></svg>);
      default: return <Globe className="w-4 h-4" />;
    }
  };

  // ─── Input class helper ────────────────────────────────────────────────────
  const inputClass = (field: string) => {
    const hasError = touched[field] && formErrors[field];
    return `w-full bg-[#050008]/80 border rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-all font-mono-code ${
      hasError ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]' : 'border-white/15 focus:border-pink-400 focus:shadow-[0_0_15px_rgba(236,72,153,0.3)]'
    }`;
  };

  const ErrorMsg = ({ field }: { field: string }) => {
    if (!touched[field] || !formErrors[field]) return null;
    return <div className="flex items-center gap-1 mt-1 text-[11px] text-red-400 font-mono-code"><AlertCircle className="w-3 h-3" /><span>{formErrors[field]}</span></div>;
  };

  return (
    <div className="w-full space-y-10 sm:space-y-20 relative z-10">
      {/* HERO */}
    <section className="relative w-full min-h-0 sm:min-h-[60vh] md:min-h-[75vh] flex flex-col items-center justify-center text-center overflow-hidden bg-[#0a0214] pt-36 sm:pt-24 pb-8 sm:pb-16 px-3 sm:px-8 border-y border-purple-500/30">
  <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] opacity-20 animate-pulse" />
  <canvas ref={ringCanvasRef} className="absolute inset-0 pointer-events-none z-0" />
  <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-cyan-500/15 blur-[100px] pointer-events-none" />
  <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-fuchsia-500/15 blur-[100px] pointer-events-none" />
  <div className="absolute top-12 left-1/4 hidden lg:block aura-glass-floating p-2.5 rounded-2xl border border-cyan-500/30 text-[10px] font-mono-code text-cyan-300 shadow-xl animate-bounce-slow">✦ TRANSMISSION_READY</div>
  <div className="absolute bottom-16 right-1/4 hidden lg:block aura-glass-floating p-2.5 rounded-2xl border border-pink-500/30 text-[10px] font-mono-code text-pink-300 shadow-xl animate-bounce-slow delay-700">★ VOICE_ASSISTANT_ACTIVE</div>

  {/* Breadcrumb — compact on mobile */}
  <div className="relative z-10 mb-2 sm:mb-4 font-mono-code text-[10px] sm:text-xs text-gray-400 flex items-center gap-2">
    <span className="hover:text-white transition-colors cursor-pointer">HOME</span>
    <span className="text-pink-500 font-bold">/</span>
    <span className="text-purple-300 font-bold">CONTACT</span>
  </div>

  {/* Badge — compact on mobile */}
  <div className="relative z-10 mb-3 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 font-mono-code text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(6,182,212,0.3)]">
    <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 animate-pulse" />
    <span>OPEN A CHANNEL</span>
  </div>

  {/* Title — compact on mobile */}
  <h1 className="relative z-10 text-[26px] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mb-2 sm:mb-4 px-2">
    Let&apos;s Shape The <span className="aura-gradient-text">Future</span> Together
  </h1>

  {/* Description — compact on mobile */}
  <p className="relative z-10 text-[11px] sm:text-base md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-5 sm:mb-8 font-light px-3">
    Direct satellite uplink to Aura Artistry creators • Fast turnarounds &amp; clear quotes.
  </p>

  {/* Status Chips — compact, aik row mein */}
  <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4 mb-5 sm:mb-8 w-full px-2">
    <div className="aura-glass-floating px-2.5 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-2xl border border-emerald-500/30 flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs font-semibold text-emerald-300 shadow-lg whitespace-nowrap">
      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
      <span><span className="hidden sm:inline">RESPONSE TIME: </span>UNDER 24 HOURS</span>
    </div>
    <div className="aura-glass-floating px-2.5 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-2xl border border-purple-500/30 flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs font-semibold text-purple-300 shadow-lg whitespace-nowrap">
      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400 shrink-0" />
      <span><span className="hidden sm:inline">VOICE ASSISTANT </span>ONLINE</span>
    </div>
  </div>

  {/* Scroll indicator */}
  <a href="#contact-deck" className="relative z-10 inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono-code text-gray-400 hover:text-cyan-300 transition-colors pt-1 sm:pt-4 animate-bounce">
    <span>SCROLL TO TRANSMIT</span>
    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 rotate-90 text-cyan-400" />
  </a>
</section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-20">
        {/* INTRO */}
        <section id="contact-deck" className="aura-glass rounded-2xl sm:rounded-3xl p-5 sm:p-12 border border-purple-500/30 space-y-3 sm:space-y-4 scroll-mt-24">
          <div className="flex items-center gap-2"><span className="font-mono-code text-[10px] sm:text-xs text-pink-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30">TRANSMISSION DECK</span></div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Contact Us</h2>
          <p className="text-gray-300 text-xs sm:text-base md:text-lg leading-relaxed max-w-4xl font-light">Our studio team replies promptly, schedules a consultation that meets your needs, listens to your ideas, provides customized design solutions, and answers every question you bring.</p>
        </section>

        {/* SPLIT PANEL */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-2 sm:space-y-3">
              <span className="font-mono-code text-[10px] sm:text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">PHYSICAL STATIONS</span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white">Global <span className="aura-gradient-text">Bases</span></h2>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {STUDIO_LOCATIONS.map((loc) => (
                <div key={loc.id} className="aura-glass p-4 sm:p-6 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-3">
                    <span className="font-mono-code text-[11px] sm:text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2"><MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />{loc.country} BASE</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="space-y-2 text-xs text-gray-300">
                    <div className="flex items-start gap-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all"><MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" /><span>{loc.address}</span></div>
                    <a href={`mailto:${loc.email}`} className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-all text-gray-300 hover:text-white"><Mail className="w-4 h-4 text-pink-400 shrink-0" /><span>{loc.email}</span></a>
                    <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all text-gray-300 hover:text-white"><Phone className="w-4 h-4 text-emerald-400 shrink-0" /><span>{loc.phone}</span></a>
                  </div>
                </div>
              ))}
            </div>
            <div className="aura-glass p-4 sm:p-6 rounded-2xl border border-white/10 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[10px] sm:text-xs font-bold text-purple-300 uppercase tracking-widest">COMMISSION SOCIALS</span>
                <span className="font-mono-code text-[9px] sm:text-[10px] text-emerald-400 font-semibold">OPEN WORLDWIDE</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {COMMISSION_SOCIALS.map((soc) => (
                  <a key={soc.id} href={soc.url} target="_blank" rel="noopener noreferrer" aria-label={soc.ariaLabel} className="p-2.5 sm:p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-white group" style={{ boxShadow: '0 0 0px transparent' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = soc.hoverColor; e.currentTarget.style.boxShadow = `0 0 15px ${soc.glowColor}`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <span style={{ color: soc.hoverColor }}>{getSocialIcon(soc.iconName)}</span><span>{soc.name}</span>
                  </a>
                ))}
              </div>
              <p className="font-mono-code text-[9px] sm:text-[10px] text-gray-400 pt-2 border-t border-white/5">✦ Join our Discord or Reddit for instant 3D asset drops &amp; direct team DMs.</p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="aura-glass p-4 sm:p-10 rounded-2xl sm:rounded-3xl border border-pink-500/30 space-y-4 sm:space-y-6 relative overflow-hidden shadow-2xl">
              <div>
                <span className="font-mono-code text-[10px] sm:text-xs text-pink-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30">DIRECT TRANSMISSION</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">Send A <span className="aura-gradient-text">Message</span></h2>
              </div>
              <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                <input type="text" name="botTrap" value={formData.botTrap} onChange={(e) => setFormData(prev => ({ ...prev, botTrap: e.target.value }))} tabIndex={-1} autoComplete="off" className="hidden" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block font-mono-code text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300 uppercase mb-1.5">Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} onBlur={() => handleBlur('name')} placeholder="e.g. Alex Orion" className={inputClass('name')} />
                    <ErrorMsg field="name" />
                  </div>
                  <div>
                    <label className="block font-mono-code text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300 uppercase mb-1.5">Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} onBlur={() => handleBlur('email')} placeholder="alex@studio.com" className={inputClass('email')} />
                    <ErrorMsg field="email" />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-code text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-300 uppercase mb-1.5">Phone Number (WhatsApp / PHONE) *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} onBlur={() => handleBlur('phone')} placeholder="+1 234 567 8900" className={inputClass('phone')} />
                  <ErrorMsg field="phone" />
                  <p className="text-[8px] sm:text-[9px] text-gray-500 mt-0.5 font-mono-code">All countries supported: +1 (US), +44 (UK), +49 (DE), etc.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  <div>
                    <label className="block font-mono-code text-[10px] sm:text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#818cf8] to-purple-300 uppercase mb-1">Discord ID *</label>
                    <input type="text" name="discord" value={formData.discord} onChange={handleChange} onBlur={() => handleBlur('discord')} placeholder="username or link" className={inputClass('discord')} />
                    <ErrorMsg field="discord" />
                  </div>
                  <div>
                    <label className="block font-mono-code text-[10px] sm:text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300 uppercase mb-1">Instagram *</label>
                    <input type="text" name="instagram" value={formData.instagram} onChange={handleChange} onBlur={() => handleBlur('instagram')} placeholder="profile link" className={inputClass('instagram')} />
                    <ErrorMsg field="instagram" />
                  </div>
                  <div>
                    <label className="block font-mono-code text-[10px] sm:text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 uppercase mb-1">Facebook *</label>
                    <input type="text" name="facebook" value={formData.facebook} onChange={handleChange} onBlur={() => handleBlur('facebook')} placeholder="profile link" className={inputClass('facebook')} />
                    <ErrorMsg field="facebook" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="font-mono-code text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300 uppercase">Message *</label>
                    <span className="font-mono-code text-[9px] sm:text-[10px] text-gray-400">{formData.message.trim().length} / 500 chars (min 20)</span>
                  </div>
                  <textarea name="message" rows={4} value={formData.message} onChange={handleChange} onBlur={() => handleBlur('message')} placeholder="Describe your vision, deadline, project goals, or specific requirements..." className={`${inputClass('message')} resize-none`} />
                  <ErrorMsg field="message" />
                </div>

                <button type="submit" disabled={isSubmitting} className={`w-full py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm font-mono-code uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-xl ${isSubmitted ? 'bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.5)]' : isSubmitting ? 'bg-purple-600 text-white cursor-wait' : 'aura-btn-primary text-white shadow-[0_0_25px_rgba(236,72,153,0.4)] hover:scale-[1.01]'}`}>
                  {isSubmitted ? (<><Check className="w-4 h-4 sm:w-5 sm:h-5" /><span>MESSAGE SENT!</span></>) : isSubmitting ? (<><RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-purple-300" /><span>ENCRYPTING &amp; MESSAGING...</span></>) : (<><Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-300" /><span>SEND MESSAGE</span></>)}
                </button>
                <p className="text-[9px] sm:text-[10px] text-gray-400 text-center font-mono-code">🔒 Protected by end-to-end 256-bit encryption. Zero network spam.</p>
              </form>
            </div>
          </div>
        </section>

        {/* MAP */}
        <section className="aura-glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-purple-500/30 space-y-3 sm:space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[10px] sm:text-xs text-cyan-300 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">EARTH BASE</span>
              <span className="text-xs sm:text-sm font-bold text-white hidden sm:inline">6303 Bright Bloom Ln, Spring, TX 77379</span>
            </div>
            <a href="https://maps.google.com/?q=6303+Bright+Bloom+Ln,+Spring,+TX+77379" target="_blank" rel="noopener noreferrer" className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-200 border border-purple-500/40 font-mono-code text-[11px] sm:text-xs font-bold transition-all flex items-center gap-2"><span>Open Google Maps</span><ExternalLink className="w-3.5 h-3.5" /></a>
          </div>
          <div className="relative w-full h-[240px] sm:h-[320px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <iframe title="Aura Artistry Earth Base Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d863.1889757402603!2d-95.51777673016355!3d30.072530600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8647331dd4c4e0ff%3A0xc6450a61f4e77065!2s6303%20Bright%20Bloom%20Ln%2C%20Spring%2C%20TX%2077379%2C%20USA!5e0!3m2!1sen!2s!4v1786822018748!5m2!1sen!2s" className="w-full h-full border-0 filter invert contrast-125 hue-rotate-[240deg] opacity-85 hover:opacity-100 transition-opacity" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            <div className="absolute top-3 left-3 bg-[#0A0612]/90 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-cyan-500/30 text-cyan-300 font-mono-code text-[10px] sm:text-[11px] font-bold flex items-center gap-1.5 shadow-xl pointer-events-none"><MapPin className="w-3.5 h-3.5 text-cyan-400" /><span>PRIMARY STUDIO HQ — SPRING, TEXAS</span></div>
          </div>
        </section>

        {/* HOURS */}
        <section className="aura-glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-purple-500/30 mb-10 sm:mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0"><Clock className="w-5 h-5" /></div>
              <div><div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /><span className="font-mono-code text-xs font-bold text-white">24/7 / 7 DAYS</span></div><p className="text-[11px] text-gray-400 mt-0.5">Continuous live support &amp; commissions</p></div>
            </div>
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-300 shrink-0"><ShieldCheck className="w-5 h-5" /></div>
              <div><div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" /><span className="font-mono-code text-xs font-bold text-white">REPLIES UNDER 24H</span></div><p className="text-[11px] text-gray-400 mt-0.5">Guaranteed response timeframe</p></div>
            </div>
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0"><Calendar className="w-5 h-5" /></div>
              <div><div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" /><span className="font-mono-code text-xs font-bold text-white">FREE 20-MIN CONSULTATION</span></div><p className="text-[11px] text-gray-400 mt-0.5">Strategy call for custom projects</p></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};