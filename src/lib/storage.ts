import { PomodoroSession } from '../types';

const STORAGE_KEY = 'pomodoro_sessions_v1';

export function getSessions(): PomodoroSession[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to parse sessions from local storage', e);
    return [];
  }
}

export function saveSession(session: PomodoroSession) {
  try {
    const sessions = getSessions();
    sessions.push(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error('Failed to save session to local storage', e);
  }
}

export function clearSessions() {
  localStorage.removeItem(STORAGE_KEY);
}
