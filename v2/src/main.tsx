import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/space-grotesk/latin-700.css';
import './app.css';
import './phone.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { GameProvider } from './store/useGame.tsx';

// Simpanan untuk dimainkan tanpa internet. Dipasang setelah halaman selesai dimuat, supaya tidak berebut jaringan.
if (import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });

createRoot(document.getElementById('root')!).render(<StrictMode><GameProvider><App /></GameProvider></StrictMode>);
