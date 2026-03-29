import type { CalendarEvent } from './types';

const SCOPES = 'https://www.googleapis.com/auth/calendar.readonly';


let tokenClient: google.accounts.oauth2.TokenClient | null = null;

declare namespace google.accounts.oauth2 {
  interface TokenClient {
    requestAccessToken(config?: { prompt?: string }): void;
    callback: (response: TokenResponse) => void;
  }
  interface TokenResponse {
    access_token: string;
    error?: string;
  }
  function initTokenClient(config: {
    client_id: string;
    scope: string;
    callback: (response: TokenResponse) => void;
  }): TokenClient;
}

export function initGoogleAuth(
  clientId: string,
  onToken: (token: string) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.getElementById('google-gsi');
    if (script) {
      resolve();
      return;
    }

    const s = document.createElement('script');
    s.id = 'google-gsi';
    s.src = 'https://accounts.google.com/gsi/client';
    s.onload = () => {
      tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: SCOPES,
        callback: (response) => {
          if (response.error) {
            reject(new Error(response.error));
            return;
          }
          onToken(response.access_token);
        },
      });
      resolve();
    };
    s.onerror = () => reject(new Error('Failed to load Google Identity Services'));
    document.head.appendChild(s);
  });
}

export function requestGoogleAuth(): void {
  if (tokenClient) {
    tokenClient.requestAccessToken({ prompt: 'consent' });
  }
}

export async function fetchTodayEvents(accessToken: string): Promise<CalendarEvent[]> {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfDay = new Date(startOfDay);
  endOfDay.setDate(endOfDay.getDate() + 1);

  const params = new URLSearchParams({
    timeMin: startOfDay.toISOString(),
    timeMax: endOfDay.toISOString(),
    singleEvents: 'true',
    orderBy: 'startTime',
    maxResults: '20',
  });

  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (res.status === 401) {
    throw new Error('UNAUTHORIZED');
  }

  if (!res.ok) {
    throw new Error(`Calendar API error: ${res.status}`);
  }

  const data = await res.json();

  return (data.items || []).map((item: Record<string, unknown>) => ({
    id: item.id as string,
    summary: (item.summary as string) || '(No title)',
    start: ((item.start as Record<string, string>)?.dateTime || (item.start as Record<string, string>)?.date) ?? '',
    end: ((item.end as Record<string, string>)?.dateTime || (item.end as Record<string, string>)?.date) ?? '',
    allDay: !!(item.start as Record<string, string>)?.date,
  }));
}
