import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { startOfWeek, addDays, format, isSameDay } from 'date-fns';
import { PomodoroSession } from '../types';

interface WeeklyStatsProps {
  sessions: PomodoroSession[];
}

export function WeeklyStats({ sessions }: WeeklyStatsProps) {
  const chartData = useMemo(() => {
    const today = new Date();
    // Start week on Monday
    const start = startOfWeek(today, { weekStartsOn: 1 });
    
    // Generate 7 days
    const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(start, i));
    
    return weekDays.map(date => {
      // Find focus sessions for this day
      const daySessions = sessions.filter(
        s => s.type === 'focus' && isSameDay(new Date(s.completedAt), date)
      );
      
      const focusMinutes = Math.floor(
        daySessions.reduce((acc, curr) => acc + curr.durationSeconds, 0) / 60
      );
      
      const isTodayDay = isSameDay(date, today);
      
      return {
        name: format(date, 'EEE'),
        fullDate: format(date, 'MMM d, yyyy'),
        focusMinutes,
        isToday: isTodayDay
      };
    });
  }, [sessions]);

  const totalWeeklyMinutes = useMemo(() => 
    chartData.reduce((acc, curr) => acc + curr.focusMinutes, 0),
  [chartData]);

  const hours = Math.floor(totalWeeklyMinutes / 60);
  const minutes = totalWeeklyMinutes % 60;

  return (
    <div className="p-6 flex flex-col h-full z-10 w-full">
      <div className="text-lg font-bold flex items-center gap-2 mb-6">
        <div className="w-2 h-2 rounded-full bg-rose-400"></div>
        Produktivitas Mingguan
      </div>

      <div className="mb-8">
        <div className="text-3xl font-bold text-slate-100">{hours} Jam {minutes} Menit</div>
        <div className="text-green-500 text-sm font-semibold tracking-wide mt-1">Total Waktu Fokus</div>
      </div>

      <div className="flex-1 min-h-[200px] relative -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 11, textTransform: 'uppercase' }}
              dy={10}
            />
            <Tooltip
              cursor={{ fill: 'rgba(251,113,133,0.05)' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-slate-800 border border-white/10 rounded-lg p-3 shadow-xl z-50 relative">
                      <p className="text-xs text-slate-400 mb-1">{data.fullDate}</p>
                      <p className="text-slate-100 font-bold">
                        {data.focusMinutes} menit
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="focusMinutes" radius={[8, 8, 4, 4]}>
              {
                chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.isToday ? '#fb7185' : 'rgba(251,113,133,0.2)'} 
                  />
                ))
              }
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
