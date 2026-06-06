import { useEffect, useState, useRef } from 'react';
import { Timer } from './components/Timer';
import { WeeklyStats } from './components/WeeklyStats';
import { playNotificationSound, showBrowserNotification } from './lib/notifications';
import { getSessions, saveSession } from './lib/storage';
import { PomodoroSession, SessionType } from './types';

const DURATION_OPTIONS = [
  { focus: 50, break: 10, label: '50/10' },
  { focus: 30, break: 10, label: '30/10' },
  { focus: 25, break:  5, label: '25/5' },
];

export default function App() {
  const [selectedDuration, setSelectedDuration] = useState(DURATION_OPTIONS[0]);
  const workTimeSeconds = selectedDuration.focus * 60;
  const breakTimeSeconds = selectedDuration.break * 60;

  const [mode, setMode] = useState<SessionType>('focus');
  const [timeLeft, setTimeLeft] = useState(workTimeSeconds);
  const [isActive, setIsActive] = useState(false);
  const [sessions, setSessions] = useState<PomodoroSession[]>([]);
  
  // Ref to track elapsed time for the current session to save accurately
  const elapsedSecondsRef = useRef(0);

  useEffect(() => {
    // Load initial sessions
    setSessions(getSessions());
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
        elapsedSecondsRef.current += 1;
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleSessionComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode]);

  const handleSessionComplete = () => {
    playNotificationSound();
    
    // Save the completed session
    if (elapsedSecondsRef.current > 60) { // Only save if more than a minute elapsed
      const newSession: PomodoroSession = {
        id: crypto.randomUUID(),
        type: mode,
        durationSeconds: elapsedSecondsRef.current,
        completedAt: new Date().toISOString()
      };
      saveSession(newSession);
      setSessions(getSessions());
    }

    elapsedSecondsRef.current = 0;

    if (mode === 'focus') {
      showBrowserNotification('Sesi Fokus Selesai', `Hebat! Waktunya istirahat ${selectedDuration.break} Menit.`);
      setMode('break');
      setTimeLeft(breakTimeSeconds);
    } else {
      showBrowserNotification('Istirahat Selesai', `Waktunya kembali fokus selama ${selectedDuration.focus} Menit.`);
      setMode('focus');
      setTimeLeft(workTimeSeconds);
    }
  };

  const toggleTimer = () => {
    // Request permission on first interaction if needed
    if (!isActive && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    setIsActive(!isActive);
  };

  const stopTimer = (overrideOpt?: typeof DURATION_OPTIONS[0]) => {
    const opt = overrideOpt || selectedDuration;
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? opt.focus * 60 : opt.break * 60);
    elapsedSecondsRef.current = 0;
  };

  const handleDurationChange = (opt: typeof DURATION_OPTIONS[0]) => {
    setSelectedDuration(opt);
    setIsActive(false);
    setMode('focus');
    setTimeLeft(opt.focus * 60);
    elapsedSecondsRef.current = 0;
  };

  const skipSession = () => {
    handleSessionComplete();
  };

  const totalTime = mode === 'focus' ? workTimeSeconds : breakTimeSeconds;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden">
      <div className="w-full max-w-[1024px] h-auto md:h-[720px] grid grid-cols-1 md:grid-cols-12 md:grid-rows-[repeat(12,minmax(0,1fr))] gap-4">
        
        {/* Header */}
        <header className="md:col-span-12 md:row-span-1 flex justify-between items-center px-2 py-4 md:py-0">
          <div className="text-2xl font-extrabold tracking-tight">Focus<span className="text-rose-400">Flow</span></div>
          <div className="text-slate-400 font-medium hidden md:block">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* Timer Card */}
        <div className="md:col-span-8 md:row-span-7 bg-slate-800 rounded-[24px] border border-white/5 relative overflow-hidden flex flex-col justify-center items-center">
          <div className="absolute top-0 right-0 w-[70%] h-[70%] bg-[radial-gradient(circle_at_top_right,rgba(251,113,133,0.1),transparent_70%)] pointer-events-none -z-10"></div>
          
          <Timer
            mode={mode}
            timeLeft={timeLeft}
            totalTime={totalTime}
            isActive={isActive}
            nextStepText={mode === 'focus' ? `Istirahat ${selectedDuration.break} Menit` : `Fokus ${selectedDuration.focus} Menit`}
            onToggle={toggleTimer}
            onStop={() => stopTimer()}
            onSkip={skipSession}
          />
        </div>

        {/* Stats Card */}
        <div className="md:col-span-4 md:row-span-11 bg-slate-800 rounded-[24px] border border-white/5 overflow-hidden">
          <WeeklyStats sessions={sessions} />
        </div>

        {/* Settings/Info */}
        <div className="md:col-span-4 md:row-span-4 bg-slate-800 rounded-[24px] border border-white/5 p-6 flex flex-col justify-center">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-rose-400"></div>
              Mode Saat Ini
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Waktu Fokus</span>
                <span className="font-bold">{selectedDuration.focus} Menit</span>
              </div>
              <div className="h-px bg-white/5"></div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Waktu Istirahat</span>
                <span className="font-bold">{selectedDuration.break} Menit</span>
              </div>
            </div>
        </div>

        {/* Explainatory Panel (Now Duration Selector) */}
        <div className="md:col-span-4 md:row-span-4 bg-slate-800 rounded-[24px] border border-white/5 p-6 flex flex-col justify-center">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-rose-400"></div>
              Pilih Durasi
            </h3>
            <div className="flex gap-2">
              {DURATION_OPTIONS.map(opt => (
                <button
                  key={opt.label}
                  onClick={() => handleDurationChange(opt)}
                  className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-colors ${
                    selectedDuration.label === opt.label
                      ? 'bg-rose-400 text-white border-rose-400'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-100 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
        </div>

      </div>
    </div>
  );
}
