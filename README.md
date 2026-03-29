# Morning Briefing

A personal morning dashboard PWA — glance at weather, today's calendar, and todos over coffee.

**Live:** [morning-briefing-chi.vercel.app](https://morning-briefing-chi.vercel.app)

![PWA](https://img.shields.io/badge/PWA-installable-blue) ![React](https://img.shields.io/badge/React-19-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## Features

- **Weather** — Current conditions + tomorrow's forecast via OpenWeatherMap API
- **Google Calendar** — Today's events with OAuth integration
- **Todos** — Add, check off, delete — persisted in localStorage
- **Dark / Light theme** — Toggle with one tap, preference saved
- **PWA** — Install on iPhone/Android home screen, works offline
- **Pull to refresh** — Swipe down to refresh weather + calendar
- **Auto-refresh** — Updates every 30 minutes in the background

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Zustand (state management)
- localStorage (persistence)
- Service Worker (offline caching)

## Getting Started

```bash
npm install
npm run dev
```

## Setup

### Weather

1. Sign up at [openweathermap.org](https://openweathermap.org/api) (free tier, 1,000 calls/day)
2. Copy your API key
3. Open the app → Settings → paste the API key and enter your city

### Google Calendar (optional)

1. Create a project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable the **Google Calendar API**
3. Create an **OAuth 2.0 Client ID** (Web application type)
4. Add your deployed URL to **Authorized JavaScript origins**
5. Copy the Client ID → paste in app Settings
6. Tap "Connect Google Calendar" and authorize

### Install as App

- **iOS Safari:** Share → Add to Home Screen
- **Android Chrome:** Menu → Add to Home Screen

## Deploy

```bash
npm run build
vercel deploy --prod
```

## Project Structure

```
src/
├── App.tsx                 # Main layout, pull-to-refresh, auto-refresh
├── index.css               # CSS variables for dark/light themes
├── store/
│   └── useStore.ts         # Zustand store (todos, settings, weather, calendar)
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── storage.ts          # localStorage helpers
│   ├── weather.ts          # OpenWeatherMap API client
│   └── calendar.ts         # Google Calendar API + OAuth
└── components/
    ├── Greeting.tsx         # Time-aware greeting + theme toggle
    ├── WeatherCard.tsx      # Current weather + tomorrow forecast
    ├── CalendarCard.tsx     # Today's calendar events
    ├── TodoCard.tsx         # Todo list (add, toggle, delete)
    ├── SettingsPanel.tsx    # API keys, city, units config
    └── InstallPrompt.tsx    # iOS install instructions
```

## License

MIT
