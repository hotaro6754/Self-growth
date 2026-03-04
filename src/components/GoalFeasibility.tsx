import React from 'react';
import { Target, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Goal {
  id: string;
  title: string;
  progress: number; // 0-100
  feasibility: number; // 0-100
  deadline: string;
}

const GoalFeasibility = ({ theme }: { theme: any }) => {
  const goals: Goal[] = [
    { id: '1', title: 'Complete 50 Focus Hours', progress: 45, feasibility: 82, deadline: 'Sunday' },
    { id: '2', title: 'Run 20km this week', progress: 20, feasibility: 45, deadline: 'Sunday' },
  ];

  return (
    <div className={`p-6 rounded-2xl border shadow-sm ${theme.card}`}>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Target className={`w-4 h-4 ${theme.icon}`} />
        Goal Feasibility
      </h3>
      
      <div className="space-y-4">
        {goals.map((goal) => (
          <div key={goal.id} className="space-y-2">
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium">{goal.title}</span>
              <div className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
                goal.feasibility > 70 ? 'bg-green-100 text-green-700' : 
                goal.feasibility > 40 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
              }`}>
                {goal.feasibility > 70 ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                {goal.feasibility}% Prob.
              </div>
            </div>
            
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${theme.accent}`} 
                style={{ width: `${goal.progress}%` }}
              />
            </div>
            
            {goal.feasibility < 50 && (
              <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                <AlertTriangle className="w-3 h-3" /> Risk detected: Increase pace by 20%
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalFeasibility;
