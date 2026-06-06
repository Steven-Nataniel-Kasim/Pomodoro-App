export type SessionType = 'focus' | 'break';

export interface PomodoroSession {
  id: string;
  type: SessionType;
  durationSeconds: number;
  completedAt: string; // ISO 8601 string
}

export interface WeeklyStats {
  date: string; // YYYY-MM-DD
  focusMinutes: number;
}
