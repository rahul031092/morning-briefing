import type { Todo, Settings } from './types';

const TODOS_KEY = 'morning-briefing-todos';
const SETTINGS_KEY = 'morning-briefing-settings';
const GOOGLE_TOKEN_KEY = 'morning-briefing-google-token';

export const defaultSettings: Settings = {
  name: 'Rahul',
  city: 'New York',
  weatherApiKey: '',
  googleClientId: '',
  units: 'imperial',
  theme: 'dark',
};

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadGoogleToken(): string | null {
  return localStorage.getItem(GOOGLE_TOKEN_KEY);
}

export function saveGoogleToken(token: string): void {
  localStorage.setItem(GOOGLE_TOKEN_KEY, token);
}

export function clearGoogleToken(): void {
  localStorage.removeItem(GOOGLE_TOKEN_KEY);
}
