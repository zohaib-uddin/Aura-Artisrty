/**
 * Speech Recognition (STT) and Speech Synthesis (TTS) Helper for Aura Pilot
 */

// Speech Recognition Type Definitions
interface IWindow extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export interface SpeechRecognitionResultHandler {
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export class AuraSpeechEngine {
  private recognition: any = null;
  private isListening = false;
  private synthesis: SpeechSynthesis | null = null;
  private ttsVoice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      // Initialize Speech Synthesis
      if ('speechSynthesis' in window) {
        this.synthesis = window.speechSynthesis;
        this.loadVoice();
        if (this.synthesis.onvoiceschanged !== undefined) {
          this.synthesis.onvoiceschanged = () => this.loadVoice();
        }
      }

      // Initialize Speech Recognition
      const win = window as unknown as IWindow;
      const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (SpeechRecognitionClass) {
        this.recognition = new SpeechRecognitionClass();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';
      }
    }
  }

  private loadVoice() {
    if (!this.synthesis) return;
    const voices = this.synthesis.getVoices();
    
    // Priority order for natural human-sounding AI voices across platforms
    const preferredNames = [
      'Google US English',
      'Google UK English Female',
      'Natural',
      'Neural',
      'Samantha',
      'Aria',
      'Jenny',
      'Guy',
      'Zira',
      'Karen',
      'Daniel'
    ];

    for (const name of preferredNames) {
      const match = voices.find(v => v.name.includes(name) || (v.lang.startsWith('en') && v.name.toLowerCase().includes(name.toLowerCase())));
      if (match) {
        this.ttsVoice = match;
        return;
      }
    }

    this.ttsVoice = voices.find(v => v.lang.startsWith('en')) || voices[0] || null;
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.synthesis) return [];
    return this.synthesis.getVoices();
  }

  public isRecognitionSupported(): boolean {
    return !!this.recognition;
  }

  public isSynthesisSupported(): boolean {
    return !!this.synthesis;
  }

  public startListening(handlers: SpeechRecognitionResultHandler, langCode = 'en-US') {
    if (!this.recognition) {
      handlers.onError('Speech recognition is not supported in this browser.');
      return;
    }

    if (this.isListening) {
      this.stopListening();
    }

    this.isListening = true;
    this.recognition.lang = langCode;

    this.recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      const text = final || interim;
      handlers.onResult(text, !!final);
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      handlers.onError(event.error || 'Speech recognition error');
    };

    this.recognition.onend = () => {
      this.isListening = false;
      handlers.onEnd();
    };

    try {
      this.recognition.start();
    } catch (err) {
      this.isListening = false;
      handlers.onError('Could not start microphone listener.');
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (err) {
        // ignore
      }
      this.isListening = false;
    }
  }

  public speak(text: string, langCode = 'en-US', rate = 1.0, pitch = 1.0) {
    if (!this.synthesis) return;

    // Stop any ongoing speech
    this.stopSpeaking();

    // Clean text for speech: remove markdown, symbols, emojis, formatted prices
    let spokenText = text
      .replace(/[*_#✦★⚡🔥🤖✨🎙️🎮🛡️👑🛒💬📖]/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // remove markdown links
      .replace(/\$(\d+[\d,]*)/g, '$1 dollars') // speak $350 as "350 dollars"
      .replace(/\s+/g, ' ')
      .trim();

    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.rate = rate;
    utterance.pitch = pitch;

    const voices = this.synthesis.getVoices();
    const langPrefix = langCode.split('-')[0];

    // Find best voice match for requested language
    let selectedVoice = voices.find(v => v.lang === langCode) ||
                        voices.find(v => v.lang.startsWith(langPrefix) && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural'))) ||
                        voices.find(v => v.lang.startsWith(langPrefix)) ||
                        this.ttsVoice ||
                        voices[0];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    try {
      this.synthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis error:', e);
    }
  }

  public stopSpeaking() {
    if (this.synthesis) {
      try {
        this.synthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
  }
}

export const auraSpeech = new AuraSpeechEngine();
