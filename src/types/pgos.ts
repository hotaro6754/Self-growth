export interface MomentumInput {
  studySessions: number;      // Completed pomodoros (25min blocks)
  workouts: number;           // Completed workout sessions
  streakDays: number;         // Current consecutive days active
  focusScore: number;         // 0-100 (interruptions penalized)
  goalProgress: number;       // % of weekly target achieved
  recoveryEvents: number;     // Burnout recovery sessions
  timestamp: Date;
}

export enum PersonalityMode {
  SUPPORTIVE = 'supportive',
  ANALYTICAL = 'analytical',
  BRUTAL = 'brutal'
}

export interface XPEvent {
  category: 'focus' | 'discipline' | 'physical' | 'knowledge';
  baseAmount: number;
  quality: number; // 0-1 session quality score
  streakBonus: number;
  momentumMultiplier: number;
  isRecovery: boolean;
  timestamp: Date;
}

export interface PomodoroSession {
  id: string;
  userId: string;
  duration: number; // minutes (default 25)
  type: 'focus' | 'short_break' | 'long_break';
  startedAt: Date;
  completedAt: Date | null;
  interruptions: Interruption[];
  focusScore: number;
  tags: string[];
  projectId: string | null;
}

export interface Interruption {
  timestamp: Date;
  type: 'internal' | 'external' | 'digital';
  recovered: boolean; // Did user return to session?
  duration: number; // seconds
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
}

export interface UserState {
  momentum: {
    score: number;
    trend: 'up' | 'down' | 'stable';
    zone: 'low' | 'medium' | 'high';
    burnoutRisk: boolean;
    history: MomentumInput[];
  };
  personality: {
    mode: PersonalityMode;
    overrideExpiry: Date | null;
  };
  xp: {
    focus: number;
    discipline: number;
    physical: number;
    knowledge: number;
    level: number;
    title: string;
  };
  sessions: PomodoroSession[];
  notes: Note[];
}
