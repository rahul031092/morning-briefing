import { useEffect, useCallback, useRef, useState } from 'react';
import { useStore } from './store/useStore';
import Greeting from './components/Greeting';
import WeatherCard from './components/WeatherCard';
import CalendarCard from './components/CalendarCard';
import TodoCard from './components/TodoCard';
import SettingsPanel from './components/SettingsPanel';
import InstallPrompt from './components/InstallPrompt';

const REFRESH_INTERVAL = 30 * 60 * 1000; // 30 minutes

export default function App() {
  const refreshAll = useStore((s) => s.refreshAll);
  const lastRefresh = useStore((s) => s.lastRefresh);
  const [pulling, setPulling] = useState(false);
  const startY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initial fetch + auto-refresh
  useEffect(() => {
    refreshAll();
    const id = setInterval(refreshAll, REFRESH_INTERVAL);
    return () => clearInterval(id);
  }, [refreshAll]);

  // Pull-to-refresh
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = e.changedTouches[0].clientY - startY.current;
      if (diff > 100 && containerRef.current?.scrollTop === 0) {
        setPulling(true);
        refreshAll().finally(() => setPulling(false));
      }
    },
    [refreshAll]
  );

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="min-h-screen max-w-md mx-auto pb-safe"
    >
      {pulling && (
        <div className="text-center py-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Refreshing...
        </div>
      )}

      <Greeting />
      <InstallPrompt />

      <div className="space-y-4 mt-2">
        <WeatherCard />
        <CalendarCard />
        <TodoCard />
      </div>

      <div className="mt-6">
        <SettingsPanel />
      </div>

      {lastRefresh && (
        <p className="text-center text-xs pb-6" style={{ color: 'var(--text-muted)' }}>
          Last updated {new Date(lastRefresh).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}
