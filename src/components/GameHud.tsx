import React from 'react';
import { Ghost, Maximize2, Minimize2, Music, Pause, Volume2, VolumeX } from 'lucide-react';
import { HudSnapshot } from '../game/types';

interface GameHudProps {
  hud: HudSnapshot;
  muted: boolean;
  musicMuted: boolean;
  isFullscreen: boolean;
  onToggleMute: () => void;
  onToggleMusicMute: () => void;
  onToggleFullscreen: () => void;
  onToggleGhost: () => void;
  onPause: () => void;
}

const HeroCapIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4 shrink-0' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="5" r="3" fill="#ffffff" />
    <path d="M4 15a8 8 0 0 1 16 0H4z" fill="#38bdf8" />
    <rect x="3" y="14" width="18" height="4" rx="2" fill="#f8fafc" />
  </svg>
);

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  muted,
  musicMuted,
  isFullscreen,
  onToggleMute,
  onToggleMusicMute,
  onToggleFullscreen,
  onToggleGhost,
  onPause,
}) => {
  const bossPct =
    hud.bossMaxHp > 0 ? Math.max(0, Math.min(100, (hud.bossHp / hud.bossMaxHp) * 100)) : 0;

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center gap-1.5 px-3 pt-2">
      <div className="flex w-full max-w-[1440px] items-center justify-between gap-3 rounded-xl border border-sky-200/20 bg-[#08122b]/88 px-4 py-1.5 text-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
        {/* Left: Lives + Score + High Score */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5" aria-label={`Lives: ${hud.lives}`}>
            <div className="hidden lg:flex items-center gap-0.5">
              {Array.from({ length: Math.min(10, hud.lives) }).map((_, idx) => (
                <HeroCapIcon key={idx} className="h-3.5 w-3.5 shrink-0" />
              ))}
            </div>
            <HeroCapIcon className="h-5 w-5 shrink-0 lg:hidden" />
            <span className="font-mono-num text-xs font-bold text-sky-200">
              ×{hud.lives}
            </span>
          </div>

          <div className="flex items-baseline gap-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-slate-400">Score</span>
              <span className="font-mono-num text-base font-bold text-white">
                {hud.score.toLocaleString()}
              </span>
            </div>
            <div className="hidden sm:flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-slate-400">Best</span>
              <span className="font-mono-num text-sm font-semibold text-amber-300">
                {hud.highScore.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Stage & Active Potion Upgrades */}
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-sm font-bold text-sky-300 whitespace-nowrap font-mono-num">
              Stage {String(hud.stageId).padStart(2, '0')}/{hud.totalStages}
            </span>
            <span className="hidden md:inline text-xs text-slate-300/90 whitespace-nowrap">
              {hud.stageName}
            </span>
          </div>

          {/* Potion upgrade & combat telemetry */}
          <div className="hidden sm:flex items-center gap-2.5 text-xs font-mono-num">
            {hud.enemiesRemaining > 0 && (
              <span className="text-rose-300" title="Monsters Remaining">
                Foes {hud.enemiesRemaining}
              </span>
            )}
            {hud.speedLevel > 0 && (
              <span className="text-red-400" title="Speed Up">
                S×{hud.speedLevel}
              </span>
            )}
            {hud.powerLevel > 0 && (
              <span className="text-sky-400" title="Snow Power Up">
                P×{hud.powerLevel}
              </span>
            )}
            {hud.rangeLevel > 0 && (
              <span className="text-yellow-300" title="Range Up">
                R×{hud.rangeLevel}
              </span>
            )}
            {hud.comboBest >= 2 && (
              <span className="text-amber-300" title="Best Crush Chain">
                Chain×{hud.comboBest}
              </span>
            )}
            {hud.giantTimer > 0 && (
              <span className="font-bold text-emerald-400" title="Frost Giant Mode">
                GIANT {hud.giantTimer.toFixed(1)}s
              </span>
            )}
          </div>
        </div>

        {/* Right: Ghost, Fullscreen, Music Toggle, Audio Mute & Pause Controls */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleGhost}
            aria-pressed={hud.ghostActive}
            aria-label={hud.ghostActive ? 'Dismiss Ghost' : 'Summon Ghost'}
            title={hud.ghostActive ? 'Dismiss Ghost (G)' : 'Summon Ghost (G)'}
            className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap cursor-pointer ${
              hud.ghostActive
                ? 'border-purple-400/60 bg-purple-600/85 text-white hover:bg-purple-500/90'
                : 'border-sky-200/15 bg-[#13254f]/90 text-purple-200 hover:bg-[#1a3269]'
            }`}
          >
            <Ghost className="h-4 w-4" />
            <span className="hidden sm:inline">Ghost</span>
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Full Screen (F)'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/15 bg-[#13254f]/90 text-sky-200 transition-colors hover:bg-[#1a3269] focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onToggleMusicMute}
            aria-label={musicMuted ? 'Turn music on' : 'Turn music off'}
            title={musicMuted ? 'Music Off' : 'Music On'}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/15 transition-colors hover:bg-[#1a3269] focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer ${
              musicMuted || muted
                ? 'bg-[#0f1d40]/90 text-slate-500'
                : 'bg-[#13254f]/90 text-amber-300'
            }`}
          >
            <Music className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            title={muted ? 'Audio Muted' : 'Audio On'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-200/15 bg-[#13254f]/90 text-sky-200 transition-colors hover:bg-[#1a3269] focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4 text-slate-400" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onPause}
            aria-label="Pause game"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-sky-200/15 bg-[#13254f]/90 px-3 text-xs font-semibold text-slate-100 transition-colors hover:bg-[#1a3269] focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Pause</span>
          </button>
        </div>
      </div>

      {/* Boss Health Bar Strip (only on boss stages) */}
      {hud.bossName && (
        <div className="flex w-full max-w-[960px] items-center gap-3 rounded-lg border border-rose-400/30 bg-[#1b1026]/92 px-4 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.4)]">
          <span className="font-display text-xs font-bold text-rose-300 whitespace-nowrap">
            {hud.bossName}
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-950/90 ring-1 ring-white/10">
            <div
              className="h-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300 transition-all duration-150"
              style={{ width: `${bossPct}%` }}
            />
          </div>
          <span className="font-mono-num text-xs font-bold text-rose-200">
            {hud.bossHp}/{hud.bossMaxHp}
          </span>
        </div>
      )}
    </header>
  );
};
