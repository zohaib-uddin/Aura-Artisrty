import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { AURA_SERVICES, RATE_MENU } from '../data/auraData';

// ─── Google Sheets API Endpoint (Sheet 1 — Commissions) ───────────────────────
const COMMISSION_API_URL = 'https://script.google.com/macros/s/AKfycbw55UX_xkj4-IojjyBrh91JUP9LnwMk2b3l25w68JsK9YWqPJJ4AZcikY8L4-lFKsZjJg/exec';

interface CustomOrderModalProps {
  initialSummary?: string;
  initialPrice?: number;
  onClose: () => void;
  onSubmit: (details: any) => void;
}

export const CustomOrderModal: React.FC<CustomOrderModalProps> = ({
  initialSummary,
  initialPrice,
  onClose,
  onSubmit
}) => {
  const allServices = [
    ...AURA_SERVICES.map(s => ({ label: s.title, price: s.priceRange, source: 'service' })),
    ...RATE_MENU.map(r => ({ label: r.label, price: `$${r.price}`, source: 'rate' })),
  ];
  const uniqueServices = allServices.filter((item, index, self) =>
    index === self.findIndex(t => t.label.toLowerCase() === item.label.toLowerCase())
  );

  const [selectedService, setSelectedService] = useState(initialSummary || uniqueServices[0]?.label || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [discordId, setDiscordId] = useState('');
  const [instagramId, setInstagramId] = useState('');
  const [facebookId, setFacebookId] = useState('');
  const [brief, setBrief] = useState('');
  const [estimatorComplexity, setEstimatorComplexity] = useState(1.0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ─── Validation State ──────────────────────────────────────────────────────
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // ─── Phone validation: international format, min 7 digits max 15 digits ────
  const validatePhone = (value: string): string => {
    if (!value.trim()) return 'Phone number is required.';
    const cleaned = value.replace(/[\s\-\(\)\+]/g, '');
    if (!/^\d{7,15}$/.test(cleaned)) return 'Enter a valid phone number (7-15 digits). e.g. +1 234 567 8900';
    return '';
  };

  const validateEmail = (value: string): string => {
    if (!value.trim()) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    return '';
  };

  const validateField = (fieldName: string, value: string): string => {
    switch (fieldName) {
      case 'name':
        if (!value.trim()) return 'Name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        return validateEmail(value);
      case 'phone':
        return validatePhone(value);
      case 'discord':
        if (!value.trim()) return 'Discord ID / Username is required.';
        return '';
      case 'instagram':
        if (!value.trim()) return 'Instagram handle / profile link is required.';
        return '';
      case 'facebook':
        if (!value.trim()) return 'Facebook profile link is required.';
        return '';
      case 'brief':
        if (!value.trim()) return 'Project brief is required.';
        if (value.trim().length < 20) return `Please write at least 20 characters (${value.trim().length}/20).`;
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (fieldName: string, value: string) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, value);
    setErrors(prev => ({ ...prev, [fieldName]: error }));
  };

  const handleChangeWithValidation = (fieldName: string, value: string, setter: (v: string) => void) => {
    setter(value);
    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate ALL fields
    const fieldsToValidate: Record<string, string> = {
      name, email, phone, discord: discordId, instagram: instagramId, facebook: facebookId, brief
    };

    const newErrors: Record<string, string> = {};
    const newTouched: Record<string, boolean> = {};
    let hasError = false;

    Object.entries(fieldsToValidate).forEach(([key, value]) => {
      newTouched[key] = true;
      const error = validateField(key, value);
      if (error) {
        newErrors[key] = error;
        hasError = true;
      }
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (hasError) return;

    setIsSubmitting(true);

    const matchedService = uniqueServices.find(s => s.label.toLowerCase() === selectedService.toLowerCase());
    const estimatedPrice = matchedService?.price || initialPrice?.toString() || 'TBD';

    try {
      await fetch(COMMISSION_API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: selectedService,
          plan: `Custom Order (Complexity: ${estimatorComplexity}x)`,
          price: estimatedPrice,
          name,
          email,
          phone,
          discord: discordId,
          instagram: instagramId,
          facebook: facebookId,
          brief: `[Complexity: ${estimatorComplexity}x] ${brief}`,
          source: 'custom_order_modal',
        }),
      });

      setIsSubmitted(true);
      onSubmit({
        service: selectedService,
        name, email, phone,
        discordId, instagramId, facebookId,
        brief,
        complexity: estimatorComplexity,
        estimatedPrice
      });
    } catch {
      setIsSubmitted(true);
      onSubmit({
        service: selectedService,
        name, email, phone,
        discordId, instagramId, facebookId,
        brief,
        complexity: estimatorComplexity,
        estimatedPrice
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Reset form completely ─────────────────────────────────────────────────
  const resetForm = () => {
    setName(''); setEmail(''); setPhone('');
    setDiscordId(''); setInstagramId(''); setFacebookId('');
    setBrief(''); setEstimatorComplexity(1.0);
    setSelectedService(uniqueServices[0]?.label || '');
    setErrors({}); setTouched({});
    setIsSubmitted(false); setIsSubmitting(false);
  };

  // ─── Input class helper — red border on error ──────────────────────────────
  const inputClass = (fieldName: string) => {
    const hasError = touched[fieldName] && errors[fieldName];
    return `w-full bg-[#0A0612] border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none font-mono-code transition-all ${
      hasError
        ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]'
        : 'border-white/10 focus:border-purple-400'
    }`;
  };

  const ErrorMsg = ({ fieldName }: { fieldName: string }) => {
    if (!touched[fieldName] || !errors[fieldName]) return null;
    return (
      <div className="flex items-center gap-1 mt-1 text-[10px] text-red-400 font-mono-code">
        <AlertCircle className="w-3 h-3 shrink-0" /><span>{errors[fieldName]}</span>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="aura-glass max-w-2xl w-full p-6 sm:p-8 rounded-3xl border border-purple-500/50 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-bold text-white">Start Custom Commission</h3>
          </div>
          <button onClick={() => { resetForm(); onClose(); }} className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-extrabold text-white">Request Received!</h4>
            <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto">
              Thank you, <strong className="text-white">{name}</strong>. Our team will review your <strong className="text-purple-300">{selectedService}</strong> request and contact you within 24 hours via your preferred channel.
            </p>
            <button onClick={() => { resetForm(); onClose(); }} className="mt-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold hover:opacity-90 transition-opacity">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-normal" noValidate>

            {/* Service Selector */}
            <div>
              <label className="font-mono-code text-[11px] text-purple-300 font-bold uppercase tracking-wider block mb-1.5">Select Studio Service *</label>
              <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full bg-[#0A0612] border border-purple-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400 font-mono-code">
                <optgroup label="── Studio Services ──">
                  {AURA_SERVICES.map((s) => (<option key={s.id} value={s.title}>{s.title} ({s.priceRange})</option>))}
                </optgroup>
                <optgroup label="── Rate Map Items ──">
                  {RATE_MENU.map((r) => (<option key={r.id} value={r.label}>{r.label} (${r.price})</option>))}
                </optgroup>
              </select>
            </div>

            {/* Complexity */}
            <div>
              <label className="block font-mono-code text-xs text-purple-300 uppercase mb-2">Project Complexity</label>
              <select value={estimatorComplexity} onChange={e => setEstimatorComplexity(parseFloat(e.target.value))} className="w-full bg-[#0A0612] border border-white/15 rounded-2xl p-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono-code">
                <option value={1.0}>Standard (1.0x)</option>
                <option value={1.35}>Advanced Detail (1.35x)</option>
                <option value={1.8}>Pro Enterprise (1.8x)</option>
              </select>
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-mono-code text-[11px] text-pink-300 font-bold uppercase tracking-wider block mb-1">Your Name *</label>
                <input type="text" required placeholder="e.g. Alex Mercer" value={name} onChange={(e) => handleChangeWithValidation('name', e.target.value, setName)} onBlur={() => handleBlur('name', name)} className={inputClass('name')} />
                <ErrorMsg fieldName="name" />
              </div>
              <div>
                <label className="font-mono-code text-[11px] text-pink-300 font-bold uppercase tracking-wider block mb-1">Email Address *</label>
                <input type="email" required placeholder="alex@studio.com" value={email} onChange={(e) => handleChangeWithValidation('email', e.target.value, setEmail)} onBlur={() => handleBlur('email', email)} className={inputClass('email')} />
                <ErrorMsg fieldName="email" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="font-mono-code text-[11px] text-cyan-300 font-bold uppercase tracking-wider block mb-1">Phone Number (WhatsApp / PHONE) *</label>
              <input type="tel" required placeholder="+1 234 567 8900" value={phone} onChange={(e) => handleChangeWithValidation('phone', e.target.value, setPhone)} onBlur={() => handleBlur('phone', phone)} className={inputClass('phone')} />
              <ErrorMsg fieldName="phone" />
              <p className="text-[9px] text-gray-500 mt-0.5 font-mono-code">Supports all countries: +1 (US), +44 (UK), +49 (DE), etc.</p>
            </div>

            {/* Social IDs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="font-mono-code text-[11px] text-[#818cf8] font-bold uppercase tracking-wider block mb-1">Discord ID / Username *</label>
                <input type="text" required placeholder="username or link" value={discordId} onChange={(e) => handleChangeWithValidation('discord', e.target.value, setDiscordId)} onBlur={() => handleBlur('discord', discordId)} className={inputClass('discord')} />
                <ErrorMsg fieldName="discord" />
              </div>
              <div>
                <label className="font-mono-code text-[11px] text-pink-300 font-bold uppercase tracking-wider block mb-1">Instagram Handle *</label>
                <input type="text" required placeholder="profile link" value={instagramId} onChange={(e) => handleChangeWithValidation('instagram', e.target.value, setInstagramId)} onBlur={() => handleBlur('instagram', instagramId)} className={inputClass('instagram')} />
                <ErrorMsg fieldName="instagram" />
              </div>
              <div>
                <label className="font-mono-code text-[11px] text-blue-300 font-bold uppercase tracking-wider block mb-1">Facebook Profile *</label>
                <input type="text" required placeholder="profile link" value={facebookId} onChange={(e) => handleChangeWithValidation('facebook', e.target.value, setFacebookId)} onBlur={() => handleBlur('facebook', facebookId)} className={inputClass('facebook')} />
                <ErrorMsg fieldName="facebook" />
              </div>
            </div>

            {/* Brief */}
            <div>
              <label className="font-mono-code text-[11px] text-amber-300 font-bold uppercase tracking-wider block mb-1">Project Brief & Specifications *</label>
              <textarea rows={4} required placeholder="Describe your vision, character details, color palette, reference links, specific requirements... (min 20 chars)" value={brief} onChange={(e) => handleChangeWithValidation('brief', e.target.value, setBrief)} onBlur={() => handleBlur('brief', brief)} className={`${inputClass('brief')} resize-none`} />
              <div className="flex justify-between items-center mt-0.5">
                <ErrorMsg fieldName="brief" />
                <span className="text-[9px] text-gray-500 font-mono-code ml-auto">{brief.trim().length}/20 min</span>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" disabled={isSubmitting} className={`w-full py-3.5 rounded-full font-bold text-white text-xs shadow-xl flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'bg-purple-600 cursor-wait' : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]'}`}>
                {isSubmitting ? (<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Submitting...</span></>) : (<><Send className="w-4 h-4" /><span>Submit Project Request</span></>)}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 text-center font-mono-code pt-1">🔒 Your data is sent securely to our studio team. We respond within 24 hours.</p>
          </form>
        )}
      </div>
    </div>
  );
};