import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Download, ExternalLink, Laptop, RefreshCw, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isMac, inIframe, offlineReady, install, warmOfflineCache } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [caching, setCaching] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) return;
    }
    setShowGuide(true);
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.origin + '/' : '/';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleWarmCache = async () => {
    setCaching(true);
    await warmOfflineCache();
    setCaching(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-sky-300/35 bg-[#0e2046]/90 px-4 text-sm font-semibold text-sky-200 backdrop-blur-md shadow-lg transition-colors hover:border-sky-300/70 hover:bg-[#163168] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4 text-sky-300" />
        <span>Install on Laptop</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030816]/82 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-sky-200/25 bg-[#0b1838]/95 p-6 text-slate-100 backdrop-blur-md shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="pwa-install-title" className="font-display text-xl font-bold text-white">
                    Install Snow Bros on Laptop
                  </h3>
                  <p className="text-xs text-slate-400">
                    Desktop icon + 100% offline play (500 stages &amp; audio)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install guide"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-200">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/25 bg-emerald-950/35 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    {offlineReady
                      ? 'Offline cache active — ready to play without internet'
                      : 'Click Cache Offline to save game files on this laptop'}
                  </span>
                </div>
                {!offlineReady && (
                  <button
                    type="button"
                    onClick={handleWarmCache}
                    disabled={caching}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-400/20 px-2.5 py-1 font-semibold text-emerald-200 hover:bg-emerald-400/30 transition-colors shrink-0 cursor-pointer"
                  >
                    <RefreshCw className={`h-3 w-3 ${caching ? 'animate-spin' : ''}`} />
                    {caching ? 'Saving...' : 'Cache Offline'}
                  </button>
                )}
              </div>

              {isIOS ? (
                <div className="space-y-2 rounded-xl border border-sky-200/15 bg-[#07112a] p-4">
                  <p className="font-semibold text-sky-300">iPhone / iPad (Safari)</p>
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                    <li>Tap the <strong>Share</strong> icon in Safari.</li>
                    <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-2.5 rounded-xl border border-sky-200/15 bg-[#07112a] p-4">
                  <p className="font-semibold text-sky-300">
                    {isMac ? 'Mac Laptop (Chrome / Edge / Safari)' : 'Windows / Linux Laptop (Chrome or Edge)'}
                  </p>
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                    {inIframe && (
                      <li>
                        Click <strong>Open Standalone Tab</strong> below (browsers block install inside preview frames).
                      </li>
                    )}
                    <li>
                      In the new tab, click the <strong>Install</strong> icon on the right side of the address bar, or open menu{' '}
                      <span className="font-mono text-xs text-sky-200">⋮ → Cast, save, and share → Install Snow Bros</span>.
                    </li>
                    {isMac && (
                      <li>
                        In <strong>Safari</strong> on Mac: click <span className="font-mono text-xs text-sky-200">File → Add to Dock…</span>
                      </li>
                    )}
                    <li>
                      Click <strong>Install</strong> — a Desktop &amp; Start Menu shortcut is created and all 500 stages work offline.
                    </li>
                  </ol>
                </div>
              )}

              <div className="flex flex-col gap-2.5 sm:flex-row">
                {inIframe && (
                  <a
                    href={currentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 font-display text-sm font-bold text-slate-950 hover:bg-sky-300 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Standalone Tab
                  </a>
                )}
                {!inIframe && isInstallable && (
                  <button
                    type="button"
                    onClick={install}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 font-display text-sm font-bold text-slate-950 hover:bg-sky-300 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Install App Now
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-sky-200/20 bg-[#13254f] px-3.5 text-sm font-semibold text-sky-200 hover:bg-[#1a3269] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy Link'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-sky-200/20 bg-[#13254f] px-4 text-sm font-semibold text-slate-100 hover:bg-[#1a3269] transition-colors cursor-pointer"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
