import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { usePGOS } from '../context/PGOSContext';
import { motion } from 'motion/react';

const PomodoroTimer = () => {
  const { addSession } = usePGOS();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'short_break' | 'long_break'>('focus');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (mode === 'focus') {
        // Complete session
        addSession({
          studySessions: 1,
          workouts: 0,
          streakDays: 0, // Logic to handle streak should be in context
          focusScore: 100, // Mock score
          goalProgress: 5,
          recoveryEvents: 0,
          timestamp: new Date()
        });
        alert("Session Complete! Momentum Updated.");
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, addSession]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : mode === 'short_break' ? 5 * 60 : 15 * 60);
  };

  const setTimerMode = (newMode: 'focus' | 'short_break' | 'long_break') => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : newMode === 'short_break' ? 5 * 60 : 15 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-lg">Focus Timer</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setTimerMode('focus')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${mode === 'focus' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Focus
          </button>
          <button 
            onClick={() => setTimerMode('short_break')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${mode === 'short_break' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            Short Break
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center mb-8">
        <motion.div 
          key={timeLeft}
          initial={{ scale: 0.95, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl font-mono font-bold tracking-tighter tabular-nums"
        >
          {formatTime(timeLeft)}
        </motion.div>
        <p className="text-sm opacity-50 mt-2 uppercase tracking-widest font-medium">
          {isActive ? 'Running' : 'Paused'}
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <button 
          onClick={toggleTimer}
          className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>
        <button 
          onClick={resetTimer}
          className="w-14 h-14 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
