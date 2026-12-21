import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/league-gothic';
import '@fontsource/montserrat/600.css';
import { ThemeProvider } from '@/components/theme-provider';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="light" storageKey="theme">
      <App />
    </ThemeProvider>
  </StrictMode>,
);