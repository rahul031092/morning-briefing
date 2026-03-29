import { useState } from 'react';

export default function InstallPrompt() {
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('install-prompt-dismissed') === 'true'
  );

  // Only show on iOS Safari and not in standalone mode
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches
    || ('standalone' in navigator && (navigator as { standalone?: boolean }).standalone);

  if (dismissed || isStandalone || !isIOS) return null;

  return (
    <div className="mx-5 mb-4 p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm">
          <p className="text-blue-300 font-medium">Install this app</p>
          <p className="text-slate-400 text-xs mt-1">
            Tap the share button, then "Add to Home Screen" for a full-screen experience.
          </p>
        </div>
        <button
          onClick={() => {
            setDismissed(true);
            localStorage.setItem('install-prompt-dismissed', 'true');
          }}
          className="text-slate-500 text-lg leading-none shrink-0"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
