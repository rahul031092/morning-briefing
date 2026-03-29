import { create } from 'zustand';
import type { Todo, Settings, WeatherData, CalendarEvent } from '../lib/types';
import {
  loadTodos, saveTodos,
  loadSettings, saveSettings,
  loadGoogleToken, saveGoogleToken, clearGoogleToken,
} from '../lib/storage';
import { fetchWeather } from '../lib/weather';
import { fetchTodayEvents } from '../lib/calendar';

interface Store {
  // Todos
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;

  // Settings
  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  // Weather
  weather: WeatherData | null;
  weatherLoading: boolean;
  weatherError: string | null;
  refreshWeather: () => Promise<void>;

  // Calendar
  events: CalendarEvent[];
  calendarLoading: boolean;
  calendarError: string | null;
  googleToken: string | null;
  setGoogleToken: (token: string | null) => void;
  refreshCalendar: () => Promise<void>;
  disconnectGoogle: () => void;

  // General
  refreshAll: () => Promise<void>;
  lastRefresh: number | null;
}

export const useStore = create<Store>((set, get) => ({
  // Todos
  todos: loadTodos(),
  addTodo: (text) => {
    const todo: Todo = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    const todos = [...get().todos, todo];
    saveTodos(todos);
    set({ todos });
  },
  toggleTodo: (id) => {
    const todos = get().todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTodos(todos);
    set({ todos });
  },
  deleteTodo: (id) => {
    const todos = get().todos.filter((t) => t.id !== id);
    saveTodos(todos);
    set({ todos });
  },

  // Settings
  settings: loadSettings(),
  updateSettings: (partial) => {
    const settings = { ...get().settings, ...partial };
    saveSettings(settings);
    set({ settings });
  },
  settingsOpen: false,
  setSettingsOpen: (open) => set({ settingsOpen: open }),

  // Weather
  weather: null,
  weatherLoading: false,
  weatherError: null,
  refreshWeather: async () => {
    const { settings } = get();
    if (!settings.weatherApiKey || !settings.city) {
      set({ weatherError: 'Set your city and weather API key in settings' });
      return;
    }
    set({ weatherLoading: true, weatherError: null });
    try {
      const weather = await fetchWeather(settings.city, settings.weatherApiKey, settings.units);
      set({ weather, weatherLoading: false });
    } catch (e) {
      set({ weatherError: (e as Error).message, weatherLoading: false });
    }
  },

  // Calendar
  events: [],
  calendarLoading: false,
  calendarError: null,
  googleToken: loadGoogleToken(),
  setGoogleToken: (token) => {
    if (token) {
      saveGoogleToken(token);
    } else {
      clearGoogleToken();
    }
    set({ googleToken: token });
  },
  refreshCalendar: async () => {
    const { googleToken } = get();
    if (!googleToken) return;
    set({ calendarLoading: true, calendarError: null });
    try {
      const events = await fetchTodayEvents(googleToken);
      set({ events, calendarLoading: false });
    } catch (e) {
      const msg = (e as Error).message;
      if (msg === 'UNAUTHORIZED') {
        clearGoogleToken();
        set({ googleToken: null, calendarLoading: false, calendarError: 'Session expired. Reconnect Google Calendar.' });
      } else {
        set({ calendarError: msg, calendarLoading: false });
      }
    }
  },
  disconnectGoogle: () => {
    clearGoogleToken();
    set({ googleToken: null, events: [], calendarError: null });
  },

  // General
  lastRefresh: null,
  refreshAll: async () => {
    const { refreshWeather, refreshCalendar } = get();
    await Promise.all([refreshWeather(), refreshCalendar()]);
    set({ lastRefresh: Date.now() });
  },
}));
