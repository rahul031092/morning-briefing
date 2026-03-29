import type { WeatherData } from './types';

export async function fetchWeather(
  city: string,
  apiKey: string,
  units: 'imperial' | 'metric'
): Promise<WeatherData> {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`
    ),
  ]);

  if (!currentRes.ok) {
    throw new Error(`Weather API error: ${currentRes.status}`);
  }

  const current = await currentRes.json();
  const forecast = forecastRes.ok ? await forecastRes.json() : null;

  // Find tomorrow's midday forecast
  let tomorrow: WeatherData['tomorrow'];
  if (forecast?.list) {
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrowStr = tomorrowDate.toISOString().slice(0, 10);

    const tomorrowEntry = forecast.list.find((entry: { dt_txt: string }) =>
      entry.dt_txt.startsWith(tomorrowStr) && entry.dt_txt.includes('12:00')
    ) || forecast.list.find((entry: { dt_txt: string }) =>
      entry.dt_txt.startsWith(tomorrowStr)
    );

    if (tomorrowEntry) {
      tomorrow = {
        temp: Math.round(tomorrowEntry.main.temp),
        description: tomorrowEntry.weather[0].description,
        icon: tomorrowEntry.weather[0].icon,
      };
    }
  }

  return {
    temp: Math.round(current.main.temp),
    tempMin: Math.round(current.main.temp_min),
    tempMax: Math.round(current.main.temp_max),
    humidity: current.main.humidity,
    description: current.weather[0].description,
    icon: current.weather[0].icon,
    tomorrow,
  };
}

export function getWeatherEmoji(icon: string): string {
  const map: Record<string, string> = {
    '01d': '\u2600\uFE0F', '01n': '\uD83C\uDF19',
    '02d': '\u26C5', '02n': '\uD83C\uDF19',
    '03d': '\u2601\uFE0F', '03n': '\u2601\uFE0F',
    '04d': '\u2601\uFE0F', '04n': '\u2601\uFE0F',
    '09d': '\uD83C\uDF27\uFE0F', '09n': '\uD83C\uDF27\uFE0F',
    '10d': '\uD83C\uDF26\uFE0F', '10n': '\uD83C\uDF27\uFE0F',
    '11d': '\u26C8\uFE0F', '11n': '\u26C8\uFE0F',
    '13d': '\u2744\uFE0F', '13n': '\u2744\uFE0F',
    '50d': '\uD83C\uDF2B\uFE0F', '50n': '\uD83C\uDF2B\uFE0F',
  };
  return map[icon] || '\u2600\uFE0F';
}
