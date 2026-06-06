import { Play, Pause, Square, SkipForward } from 'lucide-react';
import { cn } from '../lib/utils';
import { SessionType } from '../types';

interface TimerProps {
  mode: SessionType;
  timeLeft: number;
  totalTime: number;
  isActive: boolean;
  nextStepText: string;
  onToggle: () => void;
  onStop: () => void;
  onSkip: () => void;
}

export function Timer({ mode, timeLeft, totalTime, isActive, nextStepText, onToggle, onStop, onSkip }: TimerProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const displayTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  return (
    <div className="flex flex-col items-center justify-center p-8 z-10 w-full h-full relative">
      <div className="bg-rose-400/15 text-rose-400 px-4 py-1.5 rounded-full font-semibold text-sm uppercase tracking-widest mb-2">
        {mode === 'focus' ? 'Sesi Fokus (Deep Work)' : 'Istirahat'}
      </div>
      
      <div className="text-[100px] md:text-[120px] leading-none font-extrabold tracking-[-4px] my-4 tabular-nums text-slate-100">
        {displayTime}
      </div>

      <div className="text-slate-400 font-medium mb-8">
        Langkah selanjutnya: {nextStepText}
      </div>

      <div className="flex gap-4 mt-2">
        <button
          onClick={onToggle}
          className="px-8 py-3.5 rounded-2xl font-bold bg-rose-400 text-white hover:bg-rose-500 transition-colors flex items-center justify-center min-w-[160px]"
        >
          {isActive ? 'Jeda' : 'Mulai Sesi'}
        </button>
        
        <button
          onClick={onSkip}
          className="px-8 py-3.5 rounded-2xl font-bold bg-white/5 border border-white/10 text-slate-100 hover:bg-white/10 transition-colors"
        >
          Lewati
        </button>
        
        <button
          onClick={onStop}
          className="px-4 py-3.5 rounded-2xl font-bold bg-white/5 border border-white/10 text-slate-400 hover:text-slate-100 transition-colors flex items-center justify-center p-3"
          title="Berhenti"
        >
          <Square className="w-5 h-5 fill-current" />
        </button>
      </div>
    </div>
  );
}
