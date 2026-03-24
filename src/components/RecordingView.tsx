import React, { useState, useEffect } from 'react';
import { Mic, Pause, Square, Flag, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface RecordingViewProps {
  onStop: () => void;
}

export const RecordingView: React.FC<RecordingViewProps> = ({ onStop }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 10);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = ms % 100;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Mic className="text-primary-container w-6 h-6" />
          <h1 className="font-headline font-bold text-lg text-primary-container">Meeting Archive</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary/10 border border-tertiary/20">
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
          <span className="font-sans text-xs font-semibold text-tertiary uppercase tracking-wider">Live</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 space-y-12">
        {/* Context Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm bg-gray-100 p-6 rounded-2xl text-center space-y-1"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold">Current Session</span>
          <h2 className="font-headline font-extrabold text-2xl text-on-surface leading-tight">Recording Meeting: Product Sync</h2>
          <p className="font-body text-sm text-secondary pt-2 flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" /> Main Conference Room
          </p>
        </motion.div>

        {/* Timer Display */}
        <div className="relative flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl scale-150"></div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-headline font-extrabold text-7xl md:text-8xl tracking-tighter text-primary">
              {formatTime(time).split('.')[0]}<span className="text-primary-container/60">.{formatTime(time).split('.')[1]}</span>
            </span>
            <span className="font-sans text-xs font-medium text-secondary/60 uppercase tracking-widest mt-2">Duration</span>
          </div>
        </div>

        {/* Waveform Visualizer */}
        <div className="w-full max-w-md h-32 flex items-center justify-center gap-1.5 overflow-hidden px-4">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [20, 40, 60, 30, 80, 40, 20][i % 7],
                opacity: [0.4, 0.6, 0.8, 1, 0.8, 0.6, 0.4][i % 7]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut"
              }}
              className={`w-1 rounded-full ${i % 3 === 0 ? 'bg-primary-container' : 'bg-primary'}`}
            />
          ))}
        </div>
      </main>

      {/* Controls Dock */}
      <div className="px-6 pb-12">
        <div className="max-w-md mx-auto bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-4 flex items-center justify-between shadow-xl border border-gray-100">
          <button className="w-16 h-16 flex flex-col items-center justify-center text-on-surface-variant hover:bg-gray-50 rounded-full transition-all active:scale-90">
            <Pause className="w-6 h-6" />
            <span className="font-sans text-[10px] uppercase font-bold tracking-tighter mt-1">Pause</span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 bg-tertiary opacity-20 rounded-full blur-xl animate-pulse"></div>
            <button 
              onClick={onStop}
              className="relative w-24 h-24 bg-tertiary text-white rounded-full flex flex-col items-center justify-center shadow-lg active:scale-95 transition-transform duration-200 group"
            >
              <Square className="w-8 h-8 fill-current" />
              <span className="font-headline font-bold text-xs uppercase tracking-widest mt-1">Stop</span>
            </button>
          </div>

          <button className="w-16 h-16 flex flex-col items-center justify-center text-on-surface-variant hover:bg-gray-50 rounded-full transition-all active:scale-90">
            <Flag className="w-6 h-6" />
            <span className="font-sans text-[10px] uppercase font-bold tracking-tighter mt-1">Flag</span>
          </button>
        </div>
      </div>
    </div>
  );
};
