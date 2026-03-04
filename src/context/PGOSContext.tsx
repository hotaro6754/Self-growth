import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MomentumEngine } from '../engines/MomentumEngine';
import { PersonalityEngine } from '../engines/PersonalityEngine';
import { XPEngine } from '../engines/XPEngine';
import { CognitiveEngine } from '../engines/CognitiveEngine';
import { MomentumInput, PersonalityMode, UserState } from '../types/pgos';

interface PGOSContextType {
  state: UserState;
  addSession: (session: MomentumInput) => void;
  addNote: (title: string, content: string, tags?: string[]) => void;
  setPersonalityOverride: (mode: PersonalityMode) => void;
  clearPersonalityOverride: () => void;
}

const PGOSContext = createContext<PGOSContextType | undefined>(undefined);

export const PGOSProvider = ({ children }: { children: ReactNode }) => {
  const [momentumEngine] = useState(() => new MomentumEngine());
  const [personalityEngine] = useState(() => new PersonalityEngine());
  const [xpEngine] = useState(() => new XPEngine());
  const [cognitiveEngine] = useState(() => new CognitiveEngine());

  const [state, setState] = useState<UserState>({
    momentum: {
      score: 50,
      trend: 'stable',
      zone: 'medium',
      burnoutRisk: false,
      history: []
    },
    personality: {
      mode: PersonalityMode.ANALYTICAL,
      overrideExpiry: null
    },
    xp: {
      focus: 0,
      discipline: 0,
      physical: 0,
      knowledge: 0,
      level: 1,
      title: 'Initiate'
    },
    sessions: [],
    notes: []
  });

  // Load initial state or mock data
  useEffect(() => {
    // Mock data for demonstration
    const mockHistory: MomentumInput[] = [
      { studySessions: 2, workouts: 1, streakDays: 3, focusScore: 80, goalProgress: 50, recoveryEvents: 0, timestamp: new Date(Date.now() - 86400000 * 2) },
      { studySessions: 3, workouts: 0, streakDays: 4, focusScore: 85, goalProgress: 60, recoveryEvents: 0, timestamp: new Date(Date.now() - 86400000) },
    ];
    
    const momentum = momentumEngine.calculateMomentum(mockHistory);
    const mode = personalityEngine.determineMode(momentum.score, momentum.trend);

    setState(prev => ({
      ...prev,
      momentum: {
        ...momentum,
        history: mockHistory
      },
      personality: {
        ...prev.personality,
        mode
      }
    }));
  }, []);

  const addSession = (session: MomentumInput) => {
    setState(prev => {
      const newHistory = [...prev.momentum.history, session];
      const momentum = momentumEngine.calculateMomentum(newHistory);
      const mode = personalityEngine.determineMode(momentum.score, momentum.trend);
      
      // Calculate XP
      const xpEarned = xpEngine.calculateXP({
        category: session.workouts > 0 ? 'physical' : 'focus',
        baseAmount: 50,
        quality: session.focusScore / 100,
        streakBonus: session.streakDays,
        momentumMultiplier: momentum.score > 70 ? 1.2 : momentum.score < 40 ? 0.9 : 1.0,
        isRecovery: session.recoveryEvents > 0,
        timestamp: session.timestamp
      });

      const newXP = { ...prev.xp };
      if (session.workouts > 0) newXP.physical += xpEarned;
      else newXP.focus += xpEarned;
      
      const totalXP = newXP.focus + newXP.discipline + newXP.physical + newXP.knowledge;
      const { level, title } = xpEngine.getLevel(totalXP);
      newXP.level = level; // Simplified level increment logic
      newXP.title = title;

      return {
        ...prev,
        momentum: {
          ...momentum,
          history: newHistory
        },
        personality: {
          ...prev.personality,
          mode
        },
        xp: newXP
      };
    });
  };

  const addNote = (title: string, content: string, tags: string[] = []) => {
    const note = cognitiveEngine.createNote(title, content, tags);
    
    setState(prev => {
      // Calculate Knowledge XP
      const xpEarned = xpEngine.calculateXP({
        category: 'knowledge',
        baseAmount: 30, // Base XP for a note
        quality: 1.0,
        streakBonus: 0,
        momentumMultiplier: prev.momentum.score > 70 ? 1.2 : prev.momentum.score < 40 ? 0.9 : 1.0,
        isRecovery: false,
        timestamp: new Date()
      });

      const newXP = { ...prev.xp };
      newXP.knowledge += xpEarned;
      
      const totalXP = newXP.focus + newXP.discipline + newXP.physical + newXP.knowledge;
      const { level, title } = xpEngine.getLevel(totalXP);
      newXP.level = level;
      newXP.title = title;

      return {
        ...prev,
        notes: [...prev.notes, note],
        xp: newXP
      };
    });
  };

  const setPersonalityOverride = (mode: PersonalityMode) => {
    personalityEngine.setOverride(mode);
    setState(prev => ({
      ...prev,
      personality: {
        mode,
        overrideExpiry: new Date(Date.now() + 3600000)
      }
    }));
  };

  const clearPersonalityOverride = () => {
    personalityEngine.clearOverride();
    const mode = personalityEngine.determineMode(state.momentum.score, state.momentum.trend);
    setState(prev => ({
      ...prev,
      personality: {
        mode,
        overrideExpiry: null
      }
    }));
  };

  return (
    <PGOSContext.Provider value={{ state, addSession, addNote, setPersonalityOverride, clearPersonalityOverride }}>
      {children}
    </PGOSContext.Provider>
  );
};

export const usePGOS = () => {
  const context = useContext(PGOSContext);
  if (context === undefined) {
    throw new Error('usePGOS must be used within a PGOSProvider');
  }
  return context;
};
