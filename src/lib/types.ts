export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface Settings {
  name: string;
  city: string;
  weatherApiKey: string;
  googleClientId: string;
  units: 'imperial' | 'metric';
  theme: 'dark' | 'light';
}

export interface WeatherData {
  temp: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  description: string;
  icon: string;
  tomorrow?: {
    temp: number;
    description: string;
    icon: string;
  };
}

export interface CalendarEvent {
  id: string;
  summary: string;
  start: string; // ISO datetime
  end: string;
  allDay: boolean;
}
