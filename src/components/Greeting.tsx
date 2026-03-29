import { useEffect } from 'react';
import { useStore } from '../store/useStore';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export default function Greeting() {
  const name = useStore((s) => s.settings.name);
  const theme = useStore((s) => s.settings.theme);
  const updateSettings = useStore((s) => s.updateSettings);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0f172a' : '#f1f5f9');
  }, [theme]);

  const toggleTheme = () => {
    updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <div className="px-5 pt-12 pb-4 flex items-start justify-between">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          {getGreeting()}, {name}
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{formatDate()}</p>
      </div>
      <button
        onClick={toggleTheme}
        className="mt-1 text-2xl p-2 rounded-xl transition-colors"
        style={{ color: 'var(--text-secondary)' }}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  );
}
