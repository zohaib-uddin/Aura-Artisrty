import React, { useState } from 'react';
import { Sparkles, Send, ShieldCheck, MessageSquare, ExternalLink, Rocket, Eye, Zap, Trophy, ArrowRight, Star, CheckCircle2, RefreshCw, Check, AlertCircle } from 'lucide-react';

const CONTACT_API_URL = 'https://script.google.com/macros/s/AKfycbzk-5CTQC4EpmVSJuiFGEVaPpVf9JcXLi3aTJfYmnBsjy1uHefwiCkPCgopEnBD4qRz/exec';

interface ContactComboSectionProps {
  onCustomOrderSubmit?: (summary: string) => void;
}

export const ContactComboSection: React.FC<ContactComboSectionProps> = ({ onCustomOrderSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [discord, setDiscord] = useState('');
  const [instagram, setInstagram] = useState('');
  const [facebook, setFacebook] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const MILESTONES = [
    { year: '2018', title: 'The Spark', desc: 'Two self-taught 3D artists started experimenting with Blender in a shared apartment. No clients, no revenue — just pure obsession with digital craft.', icon: <Sparkles className="w-4 h-4" />, color: 'from-pink-500 to-purple-600', glow: 'rgba(236,72,153,0.4)' },
    { year: '2020', title: 'VTuber Explosion', desc: 'The world went online. VTuber demand skyrocketed. We built our first Live2D rig and onboarded 3 remote artists.', icon: <Eye className="w-4 h-4" />, color: 'from-cyan-400 to-blue-600', glow: 'rgba(34,211,238,0.4)' },
    { year: '2022', title: 'Studio Founded', desc: 'Registered Aura Artistry. Built brand identity. Launched Discord community. Crossed 200 delivered projects.', icon: <Zap className="w-4 h-4" />, color: 'from-yellow-400 to-orange-500', glow: 'rgba(250,204,21,0.4)' },
    { year: '2026', title: '1200+ Projects Delivered', desc: 'Currently accepting new commissions. Building next-gen WebGPU experiences. The best chapters are still unwritten.', icon: <Trophy className="w-4 h-4" />, color: 'from-emerald-400 to-teal-500', glow: 'rgba(52,211,153,0.4)' },
  ];

  const WHY_US = [
    { label: '100% Commercial IP Transfer', sub: 'You own everything we build. Forever.' },
    { label: '4-Hour Response Guarantee', sub: 'Real humans, not bots. Always.' },
    { label: 'Cross-Discipline Teams', sub: '3D artists + devs + brand strategists in one room.' },
  ];

  // ─── Validation ────────────────────────────────────────────────────────────
  const validateField = (field: string, value: string): string => {
    switch (field) {
      case 'name': if (!value.trim()) return 'Name is required.'; if (value.trim().length < 2) return 'Min 2 characters.'; return '';
      case 'email': if (!value.trim()) return 'Email is required.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email.'; return '';
      case 'phone': if (!value.trim()) return 'Phone is required.'; if (!/^\d{7,15}$/.test(value.replace(/[\s\-\(\)\+]/g, ''))) return 'Valid phone (7-15 digits).'; return '';
      case 'discord': if (!value.trim()) return 'Discord ID is required.'; return '';
      case 'instagram': if (!value.trim()) return 'Instagram handle is required.'; return '';
      case 'facebook': if (!value.trim()) return 'Facebook profile is required.'; return '';
      case 'message': if (!value.trim()) return 'Message is required.'; if (value.trim().length < 20) return `Min 20 chars (${value.trim().length}/20).`; return '';
      default: return '';
    }
  };

  const handleBlur = (field: string, value: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleChange = (field: string, value: string, setter: (v: string) => void) => {
    setter(value);
    if (touched[field]) setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fields: Record<string, string> = { name, email, phone, discord, instagram, facebook, message };
    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};
    let hasError = false;
    Object.entries(fields).forEach(([k, v]) => { newTouched[k] = true; const err = validateField(k, v); if (err) { newErrors[k] = err; hasError = true; } });
    setTouched(newTouched); setErrors(newErrors);
    if (hasError) return;

    setIsSubmitting(true);
    try {
      await fetch(CONTACT_API_URL, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name || 'Anonymous', email, phone, discord, instagram, facebook, service: 'Homepage Bundle Request', message, source: 'homepage_combo_form' }),
      });
    } catch (err) {}

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onCustomOrderSubmit) onCustomOrderSubmit(`Bundle Quote Request from ${name || 'Client'} (${email}): ${message}`);
      // Reset after 5s
      setTimeout(() => {
        setSubmitted(false);
        setName(''); setEmail(''); setPhone(''); setDiscord(''); setInstagram(''); setFacebook(''); setMessage('');
        setErrors({}); setTouched({});
      }, 5000);
    }, 1200);
  };

  const inputClass = (field: string) => {
    const hasErr = touched[field] && errors[field];
    return `w-full px-4 py-3 rounded-xl bg-[#12041e] border text-white placeholder-gray-500 text-xs focus:outline-none transition-colors ${hasErr ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]' : 'border-purple-900/60 focus:border-pink-500'}`;
  };

  const ErrorMsg = ({ field }: { field: string }) => {
    if (!touched[field] || !errors[field]) return null;
    return <div className="flex items-center gap-1 mt-0.5 text-[9px] text-red-400 font-mono-code"><AlertCircle className="w-2.5 h-2.5" /><span>{errors[field]}</span></div>;
  };

  return (
    <section id="contact-combo-section" className="relative py-10 sm:py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-96 bg-purple-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-[10px] sm:text-xs font-mono-code mb-3 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" /><span>ENTERPRISE BUNDLES & CONTACT</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-3 sm:mb-4">Contact Us For<br /><span className="aura-gradient-nebula">Digital Excellence</span></h2>
        <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">Need a multi-discipline custom combo or enterprise bundle? Fill the brief below or chat directly with us on Discord.</p>
        <div className="mt-5 sm:mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 bg-[#5865F2]/10 border border-[#5865F2]/40 rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3">
          <MessageSquare className="w-4 sm:w-5 h-4 sm:h-5 text-[#5865F2]" />
          <div className="text-left">
            <span className="text-[9px] sm:text-[10px] text-gray-400 font-mono-code block uppercase">DISCORD COMMUNITY & SUPPORT</span>
            <span className="text-[11px] sm:text-xs font-bold text-white font-mono-code">Discord ID: <span className="text-[#5865F2]">aura.artistry</span></span>
          </div>
          <a href="https://discord.com/users/751613643136827512" target="_blank" rel="noopener noreferrer" className="px-3.5 sm:px-4 py-1.5 rounded-full bg-[#5865F2] hover:bg-[#4752C4] text-white text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 shadow-md ml-1 sm:ml-2">
            <span>Join Discord</span><ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* LEFT */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-purple-800/60 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0533] via-[#0d0220] to-[#120428]" />
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative p-5 sm:p-9">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-[10px] font-mono-code font-bold uppercase tracking-widest mb-4 sm:mb-5"><Rocket className="w-3 h-3" />Our Story</div>
              <h3 className="text-xl sm:text-3xl font-black text-white leading-tight mb-2 sm:mb-3">We Didn't Start With<br /><span className="aura-gradient-nebula">A Studio.</span><br /><span className="text-gray-300 text-lg sm:text-2xl font-bold">We Started With A Belief.</span></h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2">Every great digital identity begins with a creator who refused to look like everyone else. We built Aura Artistry for those rebels — the VTubers crafting new worlds, the studios shipping Web3 experiences, the brands demanding more than a template.</p>
              <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed italic border-l-2 border-pink-500/60 pl-3 mt-2 sm:mt-3">"Your vision deserves a team that loses sleep over the details — so you don't have to."</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 sm:mt-6">
                {[{ num: '1200+', label: 'Projects Delivered' }, { num: '4', label: 'Industry Awards' }, { num: '100%', label: 'IP Transferred' }].map((s) => (
                  <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl px-2 sm:px-3 py-2 sm:py-3 text-center">
                    <div className="text-base sm:text-xl font-black aura-gradient-nebula leading-none">{s.num}</div>
                    <div className="text-[8px] sm:text-[10px] text-gray-400 font-mono-code mt-1 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-[#12041e] border border-purple-900/50 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-xl">
            <div className="flex items-center gap-2 mb-4 sm:mb-5"><div className="w-1 h-5 rounded-full bg-gradient-to-b from-pink-500 to-purple-600" /><h4 className="text-xs sm:text-sm font-extrabold text-white font-mono-code uppercase tracking-widest">The Journey So Far</h4></div>
            <div className="space-y-0">
              {MILESTONES.map((m, idx) => (
                <div key={m.year} className="flex gap-3 sm:gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow-lg shrink-0`} style={{ boxShadow: `0 0 12px ${m.glow}` }}>{m.icon}</div>
                    {idx < MILESTONES.length - 1 && <div className="w-px flex-1 bg-gradient-to-b from-purple-700/60 to-transparent my-1 min-h-[16px] sm:min-h-[20px]" />}
                  </div>
                  <div className="pb-4 sm:pb-5">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5"><span className="text-[9px] sm:text-[10px] font-mono-code font-bold text-gray-500 uppercase tracking-widest">{m.year}</span><span className="text-[11px] sm:text-xs font-extrabold text-white">{m.title}</span></div>
                    <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-r from-[#1a0533] to-[#0d0a2e] border border-purple-800/50 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4"><Star className="w-4 h-4 text-yellow-400" /><h4 className="text-xs sm:text-sm font-extrabold text-white font-mono-code uppercase tracking-widest">Why 1200+ Creators Trust Us</h4></div>
            <div className="space-y-2.5 sm:space-y-3">
              {WHY_US.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-colors group">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-pink-500/30 transition-colors"><ShieldCheck className="w-3 h-3 text-pink-400" /></div>
                  <div><p className="text-[11px] sm:text-xs font-bold text-white leading-snug">{item.label}</p><p className="text-[10px] sm:text-[11px] text-gray-400 mt-0.5">{item.sub}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-4 sm:mt-5 flex items-center gap-2 text-[11px] sm:text-xs text-gray-400"><ArrowRight className="w-3.5 h-3.5 text-pink-400" /><span>Ready to write your chapter with us? Fill the brief →</span></div>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="lg:col-span-5 bg-[#1c0a2e] border border-purple-900/60 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xl sticky top-8">
          {submitted ? (
            <div className="text-center py-8 sm:py-12 space-y-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl"><CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" /></div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">Quote Request Received!</h3>
              <p className="text-xs text-gray-300 leading-relaxed">Thank you, {name || 'Client'}. Our creative team will review your request and contact you within 24 hours via your preferred channel.</p>
              <button onClick={() => { setSubmitted(false); setName(''); setEmail(''); setPhone(''); setDiscord(''); setInstagram(''); setFacebook(''); setMessage(''); setErrors({}); setTouched({}); }} className="aura-btn-primary px-6 py-2.5 rounded-full text-xs font-bold text-white">Send Another Request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4" noValidate>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-0.5">Send Instant Brief</h3>
              <p className="text-xs text-gray-300 mb-3 sm:mb-4">Fill in your details and we'll get back within 24 hours.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1 font-mono-code">YOUR NAME *</label>
                  <input type="text" required value={name} onChange={(e) => handleChange('name', e.target.value, setName)} onBlur={() => handleBlur('name', name)} placeholder="e.g. Alex Mercer" className={inputClass('name')} />
                  <ErrorMsg field="name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1 font-mono-code">EMAIL *</label>
                  <input type="email" required value={email} onChange={(e) => handleChange('email', e.target.value, setEmail)} onBlur={() => handleBlur('email', email)} placeholder="alex@studio.com" className={inputClass('email')} />
                  <ErrorMsg field="email" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1 font-mono-code">PHONE (WHATSAPP / PHONE) *</label>
                <input type="tel" required value={phone} onChange={(e) => handleChange('phone', e.target.value, setPhone)} onBlur={() => handleBlur('phone', phone)} placeholder="+1 234 567 8900" className={inputClass('phone')} />
                <ErrorMsg field="phone" />
                <p className="text-[8px] text-gray-500 mt-0.5 font-mono-code">All countries: +1 (US), +44 (UK), +49 (DE)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1 font-mono-code">DISCORD ID *</label>
                  <input type="text" required value={discord} onChange={(e) => handleChange('discord', e.target.value, setDiscord)} onBlur={() => handleBlur('discord', discord)} placeholder="username" className={inputClass('discord')} />
                  <ErrorMsg field="discord" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1 font-mono-code">INSTAGRAM *</label>
                  <input type="text" required value={instagram} onChange={(e) => handleChange('instagram', e.target.value, setInstagram)} onBlur={() => handleBlur('instagram', instagram)} placeholder="profile link" className={inputClass('instagram')} />
                  <ErrorMsg field="instagram" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1 font-mono-code">FACEBOOK *</label>
                  <input type="text" required value={facebook} onChange={(e) => handleChange('facebook', e.target.value, setFacebook)} onBlur={() => handleBlur('facebook', facebook)} placeholder="profile link" className={inputClass('facebook')} />
                  <ErrorMsg field="facebook" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1 font-mono-code">PROJECT DESCRIPTION & GOALS *</label>
                <textarea rows={3} required value={message} onChange={(e) => handleChange('message', e.target.value, setMessage)} onBlur={() => handleBlur('message', message)} placeholder="Tell us about your project timeline, vision, and key requirements..." className={`${inputClass('message')} resize-none`} />
                <div className="flex justify-between mt-0.5"><ErrorMsg field="message" /><span className="text-[8px] text-gray-500 font-mono-code ml-auto">{message.trim().length}/20 min</span></div>
              </div>

              <button type="submit" disabled={isSubmitting} className={`w-full py-3.5 sm:py-4 rounded-xl text-xs font-bold text-white shadow-xl transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'bg-purple-600 cursor-wait' : 'aura-btn-primary hover:scale-[1.02] active:scale-[0.98]'}`}>
                {isSubmitting ? (<><RefreshCw className="w-4 h-4 animate-spin" /><span>SUBMITTING...</span></>) : (<><Send className="w-4 h-4" /><span>Submit Bundle Quote Request</span></>)}
              </button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-mono-code pt-1.5 sm:pt-2"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><span>100% Commercial Licensing Guaranteed</span></div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};