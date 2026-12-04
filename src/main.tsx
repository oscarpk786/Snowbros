import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __snowBrosInstallPrompt?: Event | null;
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__snowBrosInstallPrompt = e;
});

window.addEventListener('appinstalled', () => {
  window.__snowBrosInstallPrompt = null;
});

registerSW({immediate: true});

createRoot(document.getElementById('root')!).render(<App />);
