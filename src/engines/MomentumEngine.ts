import { MomentumInput } from '../types/pgos';

export class MomentumEngine {
  private readonly WEIGHTS = {
    study: 0.30,
    fitness: 0.25,
    streak: 0.20,
    focus: 0.15,
    goals: 0.10
  };

  calculateMomentum(inputs: MomentumInput[]): { score: number; trend: 'up' | 'down' | 'stable'; zone: 'low' | 'medium' | 'high'; burnoutRisk: boolean } {
    if (inputs.length === 0) {
      return { score: 0, trend: 'stable', zone: 'low', burnoutRisk: false };
    }

    // Rolling weighted average (7-day window)
    const weightedSum = inputs.reduce((acc, curr, idx) => {
      const recencyWeight = Math.exp(-0.1 * (inputs.length - idx - 1));
      const sessionScore = (
        curr.studySessions * this.WEIGHTS.study +
        curr.workouts * this.WEIGHTS.fitness +
        Math.min(curr.streakDays / 7, 1) * this.WEIGHTS.streak * 100 +
        curr.focusScore * this.WEIGHTS.focus +
        curr.goalProgress * this.WEIGHTS.goals
      );
      return acc + (sessionScore * recencyWeight);
    }, 0);

    const totalWeight = inputs.reduce((acc, _, idx) => 
      acc + Math.exp(-0.1 * (inputs.length - idx - 1)), 0
    );

    let momentum = weightedSum / totalWeight;
    
    // Burnout detection logic
    const burnoutRisk = this.detectBurnout(inputs);
    if (burnoutRisk) {
      momentum *= 0.7; // Penalty for overtraining
    }

    // Recovery boost
    if (inputs[inputs.length - 1].recoveryEvents > 0) {
      momentum = Math.min(momentum * 1.15, 100);
    }

    const score = Math.min(Math.max(momentum, 0), 100);
    
    // Determine trend
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (inputs.length > 1) {
      const prevScore = this.calculateMomentum(inputs.slice(0, -1)).score;
      if (score > prevScore + 2) trend = 'up';
      else if (score < prevScore - 2) trend = 'down';
    }

    // Determine zone
    let zone: 'low' | 'medium' | 'high' = 'medium';
    if (score < 40) zone = 'low';
    else if (score > 70) zone = 'high';

    return { score, trend, zone, burnoutRisk };
  }

  detectBurnout(inputs: MomentumInput[]): boolean {
    if (inputs.length < 3) return false;
    const recent = inputs.slice(-3);
    const avgFocus = recent.reduce((a, b) => a + b.focusScore, 0) / 3;
    const declining = recent[0].focusScore > recent[2].focusScore; // recent[0] is oldest in slice(-3)? No, slice(-3) returns [oldest, middle, newest]. So recent[0] is oldest.
    // Wait, slice(-3) returns the last 3 elements. Index 0 is the oldest of the 3. Index 2 is the newest.
    // Declining means newest < oldest. So recent[2].focusScore < recent[0].focusScore.
    const isDeclining = recent[2].focusScore < recent[0].focusScore;
    
    return avgFocus < 40 && isDeclining;
  }
}
