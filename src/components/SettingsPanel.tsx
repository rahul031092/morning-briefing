import { useStore } from '../store/useStore';

export default function SettingsPanel() {
  const settings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);
  const settingsOpen = useStore((s) => s.settingsOpen);
  const setSettingsOpen = useStore((s) => s.setSettingsOpen);
  const refreshAll = useStore((s) => s.refreshAll);
  const googleToken = useStore((s) => s.googleToken);
  const disconnectGoogle = useStore((s) => s.disconnectGoogle);

  if (!settingsOpen) {
    return (
      <div className="mx-5 mb-8">
        <button
          onClick={() => setSettingsOpen(true)}
          className="text-sm transition-colors hover:opacity-70"
          style={{ color: 'var(--text-muted)' }}
        >
          Settings
        </button>
      </div>
    );
  }

  return (
    <div className="mx-5 mb-8 p-4 rounded-2xl" style={{ background: 'var(--bg-card)' }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
          Settings
        </h2>
        <button
          onClick={() => {
            setSettingsOpen(false);
            refreshAll();
          }}
          className="text-blue-400 text-sm hover:underline"
        >
          Done
        </button>
      </div>

      <div className="space-y-4">
        <Field
          label="Your Name"
          value={settings.name}
          onChange={(v) => updateSettings({ name: v })}
          placeholder="Rahul"
        />
        <Field
          label="City"
          value={settings.city}
          onChange={(v) => updateSettings({ city: v })}
          placeholder="New York"
        />
        <Field
          label="OpenWeatherMap API Key"
          value={settings.weatherApiKey}
          onChange={(v) => updateSettings({ weatherApiKey: v })}
          placeholder="Enter API key"
          type="password"
        />
        <div>
          <label className="text-xs block mb-1" style={{ color: 'var(--text-secondary)' }}>Units</label>
          <div className="flex gap-2">
            {(['imperial', 'metric'] as const).map((u) => (
              <button
                key={u}
                onClick={() => updateSettings({ units: u })}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  settings.units === u
                    ? 'bg-blue-500 text-white'
                    : ''
                }`}
                style={settings.units !== u ? { background: 'var(--bg-input)', color: 'var(--text-secondary)' } : undefined}
              >
                {u === 'imperial' ? '°F' : '°C'}
              </button>
            ))}
          </div>
        </div>
        <Field
          label="Google Calendar Client ID"
          value={settings.googleClientId}
          onChange={(v) => updateSettings({ googleClientId: v })}
          placeholder="xxxx.apps.googleusercontent.com"
        />
        {googleToken && (
          <button
            onClick={disconnectGoogle}
            className="text-red-400 text-sm hover:underline"
          >
            Disconnect Google Calendar
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs block mb-1" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full text-sm rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
        style={{
          background: 'var(--bg-input)',
          color: 'var(--text-primary)',
        }}
      />
    </div>
  );
}
