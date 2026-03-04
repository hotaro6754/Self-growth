import { PersonalityMode } from '../types/pgos';

export class PersonalityEngine {
  private stabilityBuffer: PersonalityMode[] = [];
  private readonly BUFFER_SIZE = 2;
  private userOverride: PersonalityMode | null = null;
  private overrideExpiry: Date | null = null;

  determineMode(momentumScore: number, trend: string): PersonalityMode {
    // Check user override
    if (this.userOverride && this.overrideExpiry && new Date() < this.overrideExpiry) {
      return this.userOverride;
    }

    let suggestedMode: PersonalityMode;

    if (momentumScore < 40 || trend === 'down') {
      suggestedMode = PersonalityMode.SUPPORTIVE;
    } else if (momentumScore > 75 && trend === 'up') {
      suggestedMode = PersonalityMode.BRUTAL;
    } else {
      suggestedMode = PersonalityMode.ANALYTICAL;
    }

    // Stability buffer to prevent flickering
    this.stabilityBuffer.push(suggestedMode);
    if (this.stabilityBuffer.length > this.BUFFER_SIZE) {
      this.stabilityBuffer.shift();
    }

    // Only switch if buffer is consistent
    if (this.stabilityBuffer.length === this.BUFFER_SIZE && this.stabilityBuffer.every(m => m === suggestedMode)) {
      return suggestedMode;
    }

    return this.stabilityBuffer[this.stabilityBuffer.length - 2] || PersonalityMode.ANALYTICAL;
  }

  setOverride(mode: PersonalityMode, durationMinutes: number = 60) {
    this.userOverride = mode;
    this.overrideExpiry = new Date(Date.now() + durationMinutes * 60000);
  }
  
  clearOverride() {
    this.userOverride = null;
    this.overrideExpiry = null;
  }

  getTheme(mode: PersonalityMode) {
    const THEMES = {
      [PersonalityMode.SUPPORTIVE]: {
        primary: 'emerald-500',
        secondary: 'teal-400',
        background: 'bg-emerald-50',
        surface: 'bg-white',
        text: 'text-slate-700',
        accent: 'text-amber-400',
        danger: 'text-rose-500',
        notificationTone: 'gentle_chime',
        fontFamily: 'font-sans',
        message: "You're doing great. One step at a time."
      },
      [PersonalityMode.ANALYTICAL]: {
        primary: 'blue-500',
        secondary: 'sky-600',
        background: 'bg-slate-50',
        surface: 'bg-white',
        text: 'text-slate-800',
        accent: 'text-indigo-500',
        danger: 'text-rose-600',
        notificationTone: 'neutral_ping',
        fontFamily: 'font-sans',
        message: "Efficiency is key. Analyze and optimize."
      },
      [PersonalityMode.BRUTAL]: {
        primary: 'red-600',
        secondary: 'slate-800',
        background: 'bg-slate-900',
        surface: 'bg-slate-800',
        text: 'text-slate-100',
        accent: 'text-red-500',
        danger: 'text-red-700',
        notificationTone: 'sharp_alert',
        fontFamily: 'font-mono',
        message: "No excuses. Execute or fail."
      }
    };
    return THEMES[mode];
  }
}
