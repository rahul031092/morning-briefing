import { useStore } from '../store/useStore';
import { getWeatherEmoji } from '../lib/weather';

export default function WeatherCard() {
  const weather = useStore((s) => s.weather);
  const loading = useStore((s) => s.weatherLoading);
  const error = useStore((s) => s.weatherError);
  const units = useStore((s) => s.settings.units);
  const setSettingsOpen = useStore((s) => s.setSettingsOpen);
  const deg = units === 'imperial' ? 'F' : 'C';

  if (loading) {
    return (
      <div className="mx-5 p-4 rounded-2xl animate-pulse" style={{ background: 'var(--bg-card)' }}>
        <div className="h-8 w-32 rounded mb-2" style={{ background: 'var(--bg-input)' }} />
        <div className="h-4 w-48 rounded" style={{ background: 'var(--bg-input)' }} />
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="mx-5 p-4 rounded-2xl" style={{ background: 'var(--bg-card)' }}>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {error || 'No weather data'}
        </p>
        <button
          onClick={() => setSettingsOpen(true)}
          className="text-blue-400 text-sm mt-1 hover:underline"
        >
          Configure in Settings
        </button>
      </div>
    );
  }

  return (
    <div className="mx-5 p-4 rounded-2xl" style={{ background: 'var(--bg-card)' }}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {weather.temp}&deg;{deg}
            </span>
            <span className="text-2xl">{getWeatherEmoji(weather.icon)}</span>
          </div>
          <p className="text-sm capitalize mt-1" style={{ color: 'var(--text-secondary)' }}>
            {weather.description}
          </p>
        </div>
        <div className="text-right text-sm" style={{ color: 'var(--text-secondary)' }}>
          <p>H:{weather.tempMax}&deg; L:{weather.tempMin}&deg;</p>
          <p>Humidity {weather.humidity}%</p>
        </div>
      </div>
      {weather.tomorrow && (
        <div className="mt-3 pt-3 text-sm flex items-center gap-2" style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
          <span>Tomorrow:</span>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {weather.tomorrow.temp}&deg;{deg}
          </span>
          <span>{getWeatherEmoji(weather.tomorrow.icon)}</span>
          <span className="capitalize">{weather.tomorrow.description}</span>
        </div>
      )}
    </div>
  );
}
