import { useStore } from '../store/useStore';
import { initGoogleAuth, requestGoogleAuth } from '../lib/calendar';
import { useState } from 'react';

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function getDuration(start: string, end: string): string {
  const ms = new Date(end).getTime() - new Date(start).getTime();
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export default function CalendarCard() {
  const events = useStore((s) => s.events);
  const loading = useStore((s) => s.calendarLoading);
  const error = useStore((s) => s.calendarError);
  const googleToken = useStore((s) => s.googleToken);
  const setGoogleToken = useStore((s) => s.setGoogleToken);
  const clientId = useStore((s) => s.settings.googleClientId);
  const setSettingsOpen = useStore((s) => s.setSettingsOpen);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async () => {
    if (!clientId) {
      setSettingsOpen(true);
      return;
    }
    setConnecting(true);
    try {
      await initGoogleAuth(clientId, async (token) => {
        setGoogleToken(token);
        setConnecting(false);
        const store = useStore.getState();
        store.refreshCalendar();
      });
      requestGoogleAuth();
    } catch {
      setConnecting(false);
    }
  };

  return (
    <div className="mx-5 p-4 rounded-2xl" style={{ background: 'var(--bg-card)' }}>
      <h2 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
        Today's Schedule
      </h2>

      {!googleToken ? (
        <div>
          <button
            onClick={handleConnect}
            disabled={connecting}
            className="text-blue-400 text-sm hover:underline disabled:opacity-50"
          >
            {connecting ? 'Connecting...' : 'Connect Google Calendar'}
          </button>
          {!clientId && (
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              Set Google Client ID in settings first
            </p>
          )}
        </div>
      ) : loading ? (
        <div className="space-y-2 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-6 rounded w-3/4" style={{ background: 'var(--bg-input)' }} />
          ))}
        </div>
      ) : error ? (
        <div>
          <p className="text-red-400 text-sm">{error}</p>
          <button
            onClick={handleConnect}
            className="text-blue-400 text-sm mt-1 hover:underline"
          >
            Reconnect
          </button>
        </div>
      ) : events.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No events today</p>
      ) : (
        <div className="space-y-2">
          {events.map((event, i) => (
            <div
              key={event.id}
              className="flex items-start gap-3 text-sm"
            >
              <div className="flex flex-col items-center mt-1">
                <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-blue-400' : ''}`} style={i !== 0 ? { background: 'var(--border-color)' } : undefined} />
                {i < events.length - 1 && (
                  <div className="w-px h-6" style={{ background: 'var(--border-color)' }} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate" style={{ color: 'var(--text-primary)' }}>{event.summary}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {event.allDay
                    ? 'All day'
                    : `${formatTime(event.start)} · ${getDuration(event.start, event.end)}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
