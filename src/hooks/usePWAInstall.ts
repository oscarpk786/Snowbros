import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() => {
    if (typeof window !== 'undefined' && window.__snowBrosInstallPrompt) {
      return window.__snowBrosInstallPrompt as BeforeInstallPromptEvent;
    }
    return null;
  });
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [inIframe, setInIframe] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));
    setIsMac(/macintosh|mac os x/.test(userAgent) && !/iphone|ipad|ipod/.test(userAgent));

    try {
      setInIframe(window.self !== window.top);
    } catch {
      setInIframe(true);
    }

    if (window.__snowBrosInstallPrompt) {
      setDeferredPrompt(window.__snowBrosInstallPrompt as BeforeInstallPromptEvent);
    }

    let cancelled = false;
    if ('serviceWorker' in navigator) {
      if (navigator.serviceWorker.controller) {
        setOfflineReady(true);
      }
      navigator.serviceWorker.ready
        .then(() => {
          if (!cancelled) {
            setOfflineReady(true);
          }
        })
        .catch(() => {});
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      window.__snowBrosInstallPrompt = e;
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      window.__snowBrosInstallPrompt = null;
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      cancelled = true;
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    const promptEvent =
      deferredPrompt ??
      (typeof window !== 'undefined'
        ? (window.__snowBrosInstallPrompt as BeforeInstallPromptEvent | null)
        : null);
    if (!promptEvent) return false;
    await promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      window.__snowBrosInstallPrompt = null;
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  const warmOfflineCache = async (): Promise<boolean> => {
    try {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
      const urls = [
        '/',
        '/manifest.webmanifest',
        '/icon.svg',
        '/pwa-192x192.png',
        '/pwa-512x512.png',
        '/apple-touch-icon.png',
      ];
      await Promise.all(urls.map((u) => fetch(u, { cache: 'reload' }).catch(() => null)));
      setOfflineReady(true);
      return true;
    } catch {
      return false;
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isMac,
    inIframe,
    offlineReady,
    install,
    warmOfflineCache,
  };
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
