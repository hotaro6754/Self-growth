import React from 'react';
import { usePGOS } from '../context/PGOSContext';
import { PersonalityMode } from '../types/pgos';
import { Activity, Brain, Dumbbell, Zap, Shield, TrendingUp, TrendingDown, Minus, Trophy, Star } from 'lucide-react';
import { motion } from 'motion/react';
import PomodoroTimer from './PomodoroTimer';
import GoalFeasibility from './GoalFeasibility';

import QuickNotes from './QuickNotes';

const Dashboard = () => {
  const { state, addSession, setPersonalityOverride } = usePGOS();
  const { momentum, personality, xp } = state;

  // Theme logic based on personality
  const getTheme = (mode: PersonalityMode) => {
    switch (mode) {
      case PersonalityMode.SUPPORTIVE:
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-900',
          card: 'bg-white border-emerald-100',
          accent: 'bg-emerald-500',
          icon: 'text-emerald-600',
          message: "You're doing great. One step at a time."
        };
      case PersonalityMode.BRUTAL:
        return {
          bg: 'bg-slate-950',
          text: 'text-slate-100',
          card: 'bg-slate-900 border-red-900/30',
          accent: 'bg-red-600',
          icon: 'text-red-500',
          message: "Mediocrity is not an option. Push harder."
        };
      case PersonalityMode.ANALYTICAL:
      default:
        return {
          bg: 'bg-slate-50',
          text: 'text-slate-900',
          card: 'bg-white border-slate-200',
          accent: 'bg-blue-600',
          icon: 'text-blue-600',
          message: "Efficiency is key. Analyze and optimize."
        };
    }
  };

  const theme = getTheme(personality.mode);

  const handleSimulateSession = () => {
    addSession({
      studySessions: 1,
      workouts: 0,
      streakDays: 5,
      focusScore: 90,
      goalProgress: 10,
      recoveryEvents: 0,
      timestamp: new Date()
    });
  };

  const handleLogWorkout = () => {
    addSession({
      studySessions: 0,
      workouts: 1,
      streakDays: 5,
      focusScore: 0,
      goalProgress: 15,
      recoveryEvents: 0,
      timestamp: new Date()
    });
  };

  return (
    <div className={`min-h-screen p-6 transition-colors duration-500 ${theme.bg} ${theme.text}`}>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            PGOS <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200/50 opacity-70">v1.0</span>
          </h1>
          <p className="opacity-70 text-sm">Personal Growth Operating System</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPersonalityOverride(PersonalityMode.SUPPORTIVE)} className="px-3 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors">Supportive</button>
          <button onClick={() => setPersonalityOverride(PersonalityMode.ANALYTICAL)} className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">Analytical</button>
          <button onClick={() => setPersonalityOverride(PersonalityMode.BRUTAL)} className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700 hover:bg-red-200 transition-colors">Brutal</button>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Momentum Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`col-span-1 md:col-span-2 p-6 rounded-2xl border shadow-sm ${theme.card}`}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Zap className={`w-5 h-5 ${theme.icon}`} />
                Momentum
              </h2>
              <p className="text-sm opacity-60">Real-time performance velocity</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${
              momentum.trend === 'up' ? 'bg-green-100 text-green-700' : 
              momentum.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
            }`}>
              {momentum.trend === 'up' && <TrendingUp className="w-4 h-4 mr-1" />}
              {momentum.trend === 'down' && <TrendingDown className="w-4 h-4 mr-1" />}
              {momentum.trend === 'stable' && <Minus className="w-4 h-4 mr-1" />}
              {momentum.trend.toUpperCase()}
            </div>
          </div>
          
          <div className="flex items-end gap-4 mb-4">
            <span className="text-6xl font-bold tracking-tighter">{momentum.score.toFixed(0)}</span>
            <span className="text-sm opacity-60 mb-2 font-medium">/ 100</span>
          </div>

          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
            <motion.div 
              className={`h-full ${theme.accent}`}
              initial={{ width: 0 }}
              animate={{ width: `${momentum.score}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          
          <div className="p-4 rounded-xl bg-black/5 border border-black/5">
            <p className="text-sm font-medium italic opacity-90">
              "{theme.message}"
            </p>
          </div>
        </motion.div>

        {/* XP & Level */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-6 rounded-2xl border shadow-sm ${theme.card}`}
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Trophy className={`w-4 h-4 ${theme.icon}`} />
            Progression
          </h3>
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-70">Level {xp.level}</span>
            <span className="text-xs font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded text-slate-600">{xp.title}</span>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between text-xs mb-1 opacity-60">
              <span>XP Progress</span>
              <span>1,250 / 5,000</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full">
              <div className="w-[25%] h-full bg-amber-400 rounded-full" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 opacity-80"><Brain className="w-3 h-3" /> Focus XP</span>
              <span className="font-mono font-medium">{xp.focus}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 opacity-80"><Shield className="w-3 h-3" /> Discipline XP</span>
              <span className="font-mono font-medium">{xp.discipline}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 opacity-80"><Dumbbell className="w-3 h-3" /> Physical XP</span>
              <span className="font-mono font-medium">{xp.physical}</span>
            </div>
          </div>
        </motion.div>

        {/* Pomodoro Timer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-1"
        >
          <PomodoroTimer />
        </motion.div>

        {/* Goal Feasibility */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="col-span-1"
        >
          <GoalFeasibility theme={theme} />
        </motion.div>

        {/* Quick Notes */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="col-span-1"
        >
          <QuickNotes theme={theme} />
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`p-6 rounded-2xl border shadow-sm ${theme.card}`}
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Activity className={`w-4 h-4 ${theme.icon}`} />
            Quick Actions
          </h3>
          <div className="space-y-2">
            <button 
              onClick={handleSimulateSession}
              className={`w-full py-3 px-4 rounded-xl text-sm font-medium transition-all active:scale-95 ${
                personality.mode === PersonalityMode.BRUTAL 
                  ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10'
              }`}
            >
              Log Focus Session
            </button>
            <button 
              onClick={handleLogWorkout}
              className="w-full py-3 px-4 rounded-xl text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors active:scale-95"
            >
              Log Workout
            </button>
            <button className="w-full py-3 px-4 rounded-xl text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors active:scale-95">
              Log Meal
            </button>
          </div>
        </motion.div>
      </main>

      {/* Recent History */}
      <section className="mt-8">
        <h3 className="text-lg font-semibold mb-4 opacity-80 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Recent Activity
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {momentum.history.slice(-3).reverse().map((session, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + (idx * 0.1) }}
              className={`p-4 rounded-xl border ${theme.card} text-sm`}
            >
              <div className="flex justify-between mb-2">
                <span className="font-medium">
                  {session.workouts > 0 ? 'Workout Session' : 'Focus Session'}
                </span>
                <span className="opacity-50 text-xs">{new Date(session.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-4 text-xs opacity-70">
                {session.workouts === 0 && <span className="flex items-center gap-1"><Brain className="w-3 h-3" /> Score: {session.focusScore}</span>}
                {session.workouts > 0 && <span className="flex items-center gap-1"><Dumbbell className="w-3 h-3" /> Workouts: {session.workouts}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
