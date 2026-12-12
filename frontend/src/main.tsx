import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/dates/styles.css';
import '@/styles/tokens.css';
import '@/styles/mantine-overrides.css';
import '@/styles/dropdown.css';
import '@/styles/global.css';
import '@/styles/accents.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Notifications } from '@mantine/notifications';
import { App } from '@/app/App';
import { HostThemeProvider } from '@/app/HostThemeProvider';
import { readHostTheme } from '@/app/themeParams';
import { applyHostTokens } from '@/app/hostTokens';
import { BOOT_SEARCH, PUBLIC_TOKEN } from '@/lib/bootParams';
import { startHostReady } from '@/lib/hostReady';

startHostReady();

const host = readHostTheme(PUBLIC_TOKEN ? '?mode=light' : BOOT_SEARCH);
applyHostTokens(host);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HostThemeProvider initial={host}>
      <Notifications position="top-center" limit={3} />
      <App />
    </HostThemeProvider>
  </React.StrictMode>
);
