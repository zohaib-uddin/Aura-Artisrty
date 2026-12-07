/* introduced by prompt six */
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  AURA_KB_ITEMS, 
  RATE_MENU 
} from '../data/auraData';
import { KbItem, ChatMessage } from '../types';
import { auraSpeech } from '../utils/speech';
import { 
  MessageSquare, X, Send, Mic, Sparkles, Bot, User, Check, 
  Volume2, VolumeX, Copy, Trash2, ExternalLink, ArrowRight, CornerDownLeft
} from 'lucide-react';

interface ChatShellProps {
  onNavigateTab?: (tab: string) => void;
  onPrefillContact?: (text: string) => void;
  addToast?: (type: 'success' | 'info' | 'purple', title: string, message?: string) => void;
}

export const ChatShell: React.FC<ChatShellProps> = ({
  onNavigateTab,
  onPrefillContact,
  addToast
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const isMicSupported = useMemo(() => auraSpeech.isRecognitionSupported(), []);

  // Initial welcome messages
  const defaultMessages: ChatMessage[] = [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: '✦ Welcome to Aura Artistry! I am Aura Pilot, your 24/7 AI creative assistant. Ask me anything about our 3D assets, rate map, delivery speeds, or custom commissions!',
      time: 'Just now',
      chips: [
        { label: 'Explore Services', type: 'services' },
        { label: 'View Rate Map', type: 'pricing' },
        { label: 'Commission Brief', type: 'prefill_contact' }
      ]
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('aura_pilot_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // ignore
    }
    return defaultMessages;
  });

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Persist messages in localStorage (capped at 50)
  useEffect(() => {
    try {
      const trimmed = messages.slice(-50);
      localStorage.setItem('aura_pilot_messages', JSON.stringify(trimmed));
    } catch (e) {
      // ignore
    }
  }, [messages]);

  // Load voice preference
  useEffect(() => {
    try {
      const savedVoice = localStorage.getItem('aura_pilot_voice_off');
      if (savedVoice === 'true') {
        setIsVoiceEnabled(false);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Auto-scroll on new messages or open
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth >= 640) {
        setTimeout(() => inputRef.current?.focus(), 150);
      }
    }
  }, [messages, isOpen, isTyping]);

  // Toggle TTS voice setting
  const toggleVoice = () => {
    const nextState = !isVoiceEnabled;
    setIsVoiceEnabled(nextState);
    if (!nextState) {
      auraSpeech.stopSpeaking();
    }
    try {
      localStorage.setItem('aura_pilot_voice_off', (!nextState).toString());
    } catch (e) {
      // ignore
    }
  };

  // Clear chat history
  const handleClearChat = () => {
    auraSpeech.stopSpeaking();
    setMessages(defaultMessages);
    if (addToast) {
      addToast('info', 'Chat Cleared', 'Conversation history reset.');
    }
  };

  // Replay audio for message
  const handleReplayAudio = (text: string) => {
    if (isVoiceEnabled) {
      auraSpeech.speak(text);
    }
  };

  // Copy message text
  const handleCopyText = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    if (addToast) {
      addToast('success', 'Copied to Clipboard', 'Response copied.');
    }
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const [voiceLang, setVoiceLang] = useState<'en-US' | 'ur-PK' | 'hi-IN' | 'es-ES'>('en-US');

  // Knowledge base query engine
  const findAnswer = (query: string) => {
    const cleanQuery = query.toLowerCase().replace(/[^a-z0-9\s]/g, '');

    // Roman Urdu / Hindi keyword detection
    const isUrduHindi = cleanQuery.includes('kya') || cleanQuery.includes('kaise') || cleanQuery.includes('kitne') || 
                        cleanQuery.includes('daam') || cleanQuery.includes('paise') || cleanQuery.includes('chahiye') || 
                        cleanQuery.includes('banao') || cleanQuery.includes('bana') || cleanQuery.includes('hai') ||
                        cleanQuery.includes('kisi') || cleanQuery.includes('mujh') || cleanQuery.includes('shukriya');

    // Spanish keyword detection
    const isSpanish = cleanQuery.includes('que') || cleanQuery.includes('como') || cleanQuery.includes('cuanto') ||
                      cleanQuery.includes('precio') || cleanQuery.includes('servicios') || cleanQuery.includes('hola');

    // Specific category query matches
    if (cleanQuery.includes('discord') || cleanQuery.includes('bot')) {
      return {
        text: isUrduHindi 
          ? "✦ Hum custom Discord bots banate hain! Utility bot $350 se start hota hai, AI Moderation & Economy bot $850 ka hai, aur Enterprise multi-guild bot $2,200 ka hai (24/7 cloud hosting included)."
          : isSpanish
          ? "✦ ¡Creamos bots personalizados de Discord! Bots de utilidad desde $350, Moderación e inteligencia artificial $850 y servidores de nivel empresarial $2,200 con alojamiento 24/7."
          : "✦ We build custom Discord bots! Utility bots start at $350, AI Moderation & Economy bots at $850, and Enterprise multi-guild bots at $2,200 with 24/7 cloud hosting.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    if (cleanQuery.includes('saas') || cleanQuery.includes('ai saas')) {
      return {
        text: isUrduHindi
          ? "✦ Hum full-stack Generative AI SaaS products banate hain! MVP $1,800 se start hota hai, Scale SaaS product $4,200, aur Enterprise AI platform $9,500 ka hai with Stripe billing aur Gemini API integration."
          : "✦ We develop full-stack Generative AI SaaS apps powered by Google Gemini! MVP starts at $1,800, Scale SaaS at $4,200, and Enterprise AI Platforms at $9,500 with Stripe billing.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    if (cleanQuery.includes('voice') || cleanQuery.includes('voice agent') || cleanQuery.includes('awaz')) {
      return {
        text: isUrduHindi
          ? "✦ Real-time AI voice agents Urdu, Hindi, English, Spanish aur 40+ languages support karte hain! Voice Bot $650, Multilingual WebRTC Voice Agent $1,650, aur Omnichannel call system $3,800 ka hai."
          : "✦ Our real-time AI Voice Agents speak Urdu, Hindi, English, Spanish & 40+ languages! Voice Bot $650, Multilingual WebRTC Voice Agent $1,650, and Omnichannel call system $3,800.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    if (cleanQuery.includes('comic') || cleanQuery.includes('manga') || cleanQuery.includes('page rate')) {
      return {
        text: isUrduHindi
          ? "✦ Comic books ki per page price minimum $50/page hai! Cover Art package $180, Full Issue No. 1 (20 Pages + Characters) $1,250, aur Graphic Novel (50 Pages) $2,800 ka hai."
          : "✦ Comic book pricing scales at $50 minimum per interior page! Cover Art package $180, Full Issue No. 1 (20 Pages + Characters) $1,250, and Graphic Novel (50 Pages) $2,800.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    if (cleanQuery.includes('game') || cleanQuery.includes('android') || cleanQuery.includes('unreal')) {
      return {
        text: isUrduHindi
          ? "✦ Hum Android Play Store aur Steam PC 3D & 2D games banate hain! 2D Mobile Prototype $2,500, 3D Unreal Engine Game $6,500, aur Master Multiplayer Game $14,500 ka hai."
          : "✦ We develop 3D & 2D games for Android Play Store and Steam PC using Unreal Engine 5! 2D Mobile Prototypes $2,500, 3D Unreal Engine Games $6,500, and Multiplayer Ecosystems $14,500.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    if (cleanQuery.includes('web') || cleanQuery.includes('website')) {
      return {
        text: isUrduHindi
          ? "✦ Website design & development ke 3 packages hain: Silver Starter ($159), Interstellar Pro ($300), aur Nebula Enterprise ($499). Isme WebGL 3D, SEO, aur CMS included hai."
          : "✦ Website design packages: Silver Starter ($159), Interstellar Pro ($300), and Nebula Enterprise ($499) featuring WebGL 3D animations and SEO.",
        chip: { label: 'Explore Services', type: 'services' as const }
      };
    }

    let bestScore = 0;
    let bestItem: KbItem | null = null;

    for (const item of AURA_KB_ITEMS) {
      let score = 0;
      for (const kw of item.keywords) {
        if (cleanQuery.includes(kw.toLowerCase())) {
          score += kw.length; // weight longer keyword matches
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }

    if (bestItem && bestScore > 0) {
      let answerText = '';
      if (typeof bestItem.answer === 'function') {
        answerText = bestItem.answer(RATE_MENU);
      } else {
        answerText = bestItem.answer;
      }

      return {
        text: answerText,
        chip: bestItem.linkChip
      };
    }

    // Fallback answer
    return {
      text: isUrduHindi
        ? "✦ Main Aura Pilot hoon! Aap hamare 20+ services (Website, App, Discord Bot, AI SaaS, Voice Agent, Comic Books, Game Dev, Logos) ke bare mein pooch sakte hain."
        : "I want to make sure you get the exact details! You can explore our rate map, check 20 core services, or send a direct transmission to our studio team.",
      chip: { label: 'Explore Services', type: 'services' as const }
    };
  };

  // Handle message sending
  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    auraSpeech.stopSpeaking();

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      time: timestamp
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    setIsTyping(true);

    // 600ms typing indicator then answer streaming
    setTimeout(() => {
      const result = findAnswer(text);
      setIsTyping(false);

      const botMsgId = `bot-${Date.now()}`;
      const chipsArr = result.chip ? [result.chip] : [];

      const botMsg: ChatMessage = {
        id: botMsgId,
        sender: 'bot',
        text: result.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        chips: chipsArr
      };

      setMessages((prev) => [...prev, botMsg]);

      // Speak answer if TTS is enabled
      if (isVoiceEnabled) {
        auraSpeech.speak(result.text, voiceLang);
      }
    }, 600);
  };

  // Handle Voice Microphone Click
  const handleMicToggle = () => {
    if (!isMicSupported) {
      if (addToast) {
        addToast('info', 'Voice Not Supported', 'Web Speech API is not supported in this browser.');
      }
      return;
    }

    if (isListening) {
      auraSpeech.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      auraSpeech.startListening({
        onResult: (transcript, isFinal) => {
          setInputText(transcript);
          if (isFinal) {
            setIsListening(false);
            handleSendMessage(transcript);
          }
        },
        onError: (err) => {
          setIsListening(false);
          console.warn('Speech err:', err);
        },
        onEnd: () => {
          setIsListening(false);
        }
      }, voiceLang);
    }
  };

  // Handle Chip Click Actions
  const handleChipClick = (chip: { label: string; type: string; url?: string }) => {
    if (chip.type === 'pricing' && onNavigateTab) {
      onNavigateTab('pricing');
    } else if (chip.type === 'services' && onNavigateTab) {
      onNavigateTab('services');
    } else if (chip.type === 'contact' && onNavigateTab) {
      onNavigateTab('contact');
    } else if (chip.type === 'prefill_contact') {
      if (onPrefillContact) {
        onPrefillContact(`Inquiry regarding ${inputText || 'custom 3D project'}`);
      }
      if (onNavigateTab) {
        onNavigateTab('contact');
      }
    } else if (chip.url) {
      window.open(chip.url, '_blank', 'noopener,noreferrer');
    } else {
      handleSendMessage(chip.label);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      
      {!isOpen ? (
        <div className="relative group">
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center px-3 py-1.5 rounded-xl aura-glass text-xs text-purple-200 whitespace-nowrap shadow-xl border-purple-500/30">
            <span>Ask Aura Pilot AI Assistant</span>
          </div>

          {/* Launcher Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full aura-btn-primary flex items-center justify-center text-white shadow-[0_0_30px_rgba(236,72,153,0.5)] hover:scale-110 transition-transform relative"
            aria-label="Open Aura Pilot AI Assistant"
          >
            <Bot className="w-6 h-6" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0A0612] animate-pulse" />
          </button>
        </div>
      ) : (
        /* Chat Panel Shell / Mobile Bottom Sheet */
        <div className="w-[calc(100vw-32px)] sm:w-[400px] h-[550px] max-h-[85vh] aura-glass-floating rounded-t-[28px] sm:rounded-3xl border-purple-500/40 flex flex-col justify-between overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] animate-in zoom-in-95 duration-200">
          
          {/* Mobile Drag Handle Bar */}
          <div className="sm:hidden w-12 h-1 bg-white/20 rounded-full mx-auto mt-2" />

          {/* Header */}
          <div className="p-4 bg-[#120A1E] border-b border-white/10 flex flex-col gap-2 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <Bot className="w-5 h-5 text-pink-400" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#120A1E]" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <span>Aura Pilot</span>
                    <span className="font-mono-code text-[9px] px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30">AI</span>
                  </h4>
                  <span className="font-mono-code text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    ONLINE • VOICE BRAIN ACTIVE
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* TTS Voice Toggle Button */}
                <button
                  onClick={toggleVoice}
                  className={`p-2 rounded-xl transition-all ${
                    isVoiceEnabled
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                      : 'bg-white/5 text-gray-400 border border-white/10'
                  }`}
                  title={isVoiceEnabled ? 'Voice Output ON' : 'Voice Output OFF'}
                >
                  {isVoiceEnabled ? <Volume2 className="w-4 h-4 text-pink-400" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {/* Clear Chat Button */}
                <button
                  onClick={handleClearChat}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors"
                  title="Clear Chat History"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => {
                    auraSpeech.stopSpeaking();
                    setIsOpen(false);
                  }}
                  className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  title="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Voice & Speech Language Selector Bar */}
            <div className="flex items-center justify-between gap-1 bg-[#0A0612] px-2 py-1 rounded-xl border border-white/10 text-[10px]">
              <span className="font-mono-code text-gray-400 text-[9px] flex items-center gap-1">
                <Mic className="w-3 h-3 text-pink-400" />
                VOICE LANG:
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setVoiceLang('en-US')}
                  className={`px-2 py-0.5 rounded font-bold font-mono-code transition-all ${
                    voiceLang === 'en-US' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  English
                </button>
               
              </div>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-normal text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  <div
                    className={`p-3.5 rounded-2xl relative group ${
                      m.sender === 'user'
                        ? 'bg-purple-600 text-white rounded-br-none shadow-md'
                        : 'bg-[#120A1E] border border-white/10 text-gray-200 rounded-bl-none shadow-lg'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{m.text}</p>

                    {/* Action buttons on bot message */}
                    {m.sender === 'bot' && (
                      <div className="flex items-center gap-2 pt-2 mt-2 border-t border-white/5 text-[10px] text-gray-400">
                        <button
                          onClick={() => handleCopyText(m.id, m.text)}
                          className="flex items-center gap-1 hover:text-white transition-colors"
                        >
                          {copiedMsgId === m.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedMsgId === m.id ? 'Copied' : 'Copy'}</span>
                        </button>

                        <button
                          onClick={() => handleReplayAudio(m.text)}
                          className="flex items-center gap-1 hover:text-white transition-colors ml-2"
                        >
                          <Volume2 className="w-3 h-3 text-pink-400" />
                          <span>Listen</span>
                        </button>

                        <span className="ml-auto font-mono-code text-[9px] opacity-60">{m.time}</span>
                      </div>
                    )}
                  </div>

                  {/* Inline Action Chips */}
                  {m.chips && m.chips.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {m.chips.map((c, cIdx) => (
                        <button
                          key={cIdx}
                          onClick={() => handleChipClick(c)}
                          className="px-2.5 py-1 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-200 border border-purple-500/40 font-mono-code text-[10px] font-bold transition-all flex items-center gap-1"
                        >
                          <span>{c.label}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-pink-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-purple-400 text-xs font-mono-code p-2 bg-white/5 rounded-2xl w-max border border-white/5">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-pink-400" />
                <span>Aura Pilot is processing query...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Reply Scroll Bar */}
          {/* <div className="px-3 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto bg-[#0A0612]/80">
            {[
              { label: 'Services', type: 'services' },
              { label: 'Pricing', type: 'pricing' },
              { label: 'Delivery', type: 'text' },
              { label: 'Revisions', type: 'text' },
              { label: 'Rights', type: 'text' },
              { label: 'Payment', type: 'text' },
              { label: 'Commission', type: 'prefill_contact' },
              { label: 'Join Discord', type: 'discord', url: 'https://discord.com/users/751613643136827512' }
            ].map((chip) => (
              <button
                key={chip.label}
                onClick={() => handleChipClick(chip)}
                className="px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-mono-code text-[10px] font-bold whitespace-nowrap transition-all"
              >
                {chip.label}
              </button>
            ))}
          </div> */}

          {/* Input Bar */}
          <div className="p-3 bg-[#120A1E] border-t border-white/10 flex items-center gap-2 shrink-0">
            
            {/* Voice Input Mic Button */}
            <button
              onClick={handleMicToggle}
              className={`p-2.5 rounded-xl transition-all relative ${
                isListening
                  ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10'
              }`}
              title={isMicSupported ? (isListening ? 'Stop Listening' : 'Voice Input (Speech-to-Text)') : 'Voice not supported in this browser'}
            >
              <Mic className={`w-4 h-4 ${isListening ? 'text-red-400' : ''}`} />
            </button>

            {/* Input Field */}
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              placeholder={isListening ? 'Listening to voice...' : 'Ask about services, pricing, brief...'}
              className="flex-1 bg-[#050008] border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 font-mono-code"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl aura-btn-primary text-white disabled:opacity-40 transition-all flex items-center justify-center"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>

          </div>

        </div>
      )}

    </div>
  );
};
