import { XPEvent } from '../types/pgos';

export class XPEngine {
  calculateXP(event: XPEvent): number {
    let xp = event.baseAmount * event.quality;
    
    // Streak bonus (compounding)
    xp *= (1 + (event.streakBonus * 0.1));
    
    // Momentum multiplier (0.9x - 1.2x)
    xp *= event.momentumMultiplier;
    
    // Recovery boost (comeback mechanic)
    if (event.isRecovery) {
      xp *= 1.5;
    }
    
    // Daily cap per category (prevents grinding)
    // Simplified for now
    
    return Math.floor(xp);
  }

  getLevel(totalXP: number): { level: number; title: string } {
    const levels = [
      { level: 1, title: 'Initiate', minXP: 0 },
      { level: 6, title: 'Builder', minXP: 1000 },
      { level: 16, title: 'Operator', minXP: 5000 },
      { level: 31, title: 'Strategist', minXP: 15000 },
      { level: 51, title: 'Elite', minXP: 35000 },
      { level: 76, title: 'Architect', minXP: 70000 }
    ];

    for (let i = levels.length - 1; i >= 0; i--) {
      if (totalXP >= levels[i].minXP) {
        return { level: levels[i].level, title: levels[i].title }; // Simplified level calc
      }
    }
    return { level: 1, title: 'Initiate' };
  }
}
