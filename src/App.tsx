import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Snowflake } from 'lucide-react';
import { GameHud } from './components/GameHud';
import { GameModals } from './components/GameModals';
import { GoogleDriveModal } from './components/GoogleDriveModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { TitleScreen } from './components/TitleScreen';
import { SnowBrosEngine } from './game/engine';
import { STAGES } from './game/levels';
import { soundEngine } from './game/sound';
import { ControlScheme, Difficulty, GamePhase, HudSnapshot } from './game/types';
import { SnowBrosCloudSave } from './services/googleDrive';

function readInitialControlScheme(): ControlScheme {
  try {
    const raw = localStorage.getItem('snowbros_controls_v1');
    return raw === 'wasd' ? 'wasd' : 'classic';
  } catch {
    return 'classic';
  }
}

function readInitialHighScore(): number {
  try {
    const raw = localStorage.getItem('snowbros_high_score_v1');
    return raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
  } catch {
    return 0;
  }
}

const INITIAL_HUD: HudSnapshot = {
  score: 0,
  highScore: readInitialHighScore(),
  lives: 10,
  stageId: 1,
  totalStages: STAGES.length,
  stageName: STAGES[0].name,
  enemiesRemaining: STAGES[0].enemies.length,
  speedLevel: 0,
  powerLevel: 0,
  rangeLevel: 0,
  giantTimer: 0,
  bossName: null,
  bossHp: 0,
  bossMaxHp: 0,
  hurryUp: false,
  stageTime: 0,
  comboBest: 0,
  enemiesCrushedTotal: 0,
  ghostActive: false,
};

export function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [difficulty, setDifficulty] = useState<Difficulty>('arcade');
  const [controlScheme, setControlScheme] = useState<ControlScheme>(readInitialControlScheme);
  const [startStageIndex, setStartStageIndex] = useState<number>(0);
  const [ghostMode, setGhostMode] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [musicMuted, setMusicMuted] = useState<boolean>(() => soundEngine.isMusicMuted());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [driveOpen, setDriveOpen] = useState(false);
  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<SnowBrosEngine | null>(null);
  const phaseRef = useRef<GamePhase>(phase);
  phaseRef.current = phase;

  const ensureEngine = useCallback((): SnowBrosEngine | null => {
    if (engineRef.current) return engineRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const engine = new SnowBrosEngine(canvas, {
      onHudUpdate: (snapshot) => setHud(snapshot),
      onStageClear: (snapshot) => {
        setHud(snapshot);
        setPhase('STAGE_CLEAR');
      },
      onVictory: (snapshot) => {
        setHud(snapshot);
        setPhase('VICTORY');
      },
      onGameOver: (snapshot) => {
        setHud(snapshot);
        setPhase('GAME_OVER');
      },
    });
    engineRef.current = engine;
    return engine;
  }, []);

  const handleToggleMute = useCallback(() => {
    soundEngine.unlock();
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  }, []);

  const handleToggleMusicMute = useCallback(() => {
    soundEngine.unlock();
    const nextMusicMuted = soundEngine.toggleMusicMute();
    setMusicMuted(nextMusicMuted);
    if (!nextMusicMuted && phaseRef.current === 'TITLE_MENU') {
      soundEngine.setMusicTrack('title');
    }
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen errors inside restricted iframes
    }
  }, []);

  const handleSelectControlScheme = useCallback((scheme: ControlScheme) => {
    setControlScheme(scheme);
    try {
      localStorage.setItem('snowbros_controls_v1', scheme);
    } catch {
      // Ignore storage failures
    }
    engineRef.current?.setControlScheme(scheme);
  }, []);

  const handleRestoreDriveSave = useCallback((save: SnowBrosCloudSave) => {
    setDifficulty(save.difficulty);
    setStartStageIndex(save.startStageIndex);
    setControlScheme(save.controlScheme);
    try {
      localStorage.setItem('snowbros_controls_v1', save.controlScheme);
      const nextBest = Math.max(readInitialHighScore(), save.highScore);
      localStorage.setItem('snowbros_high_score_v1', String(nextBest));
      setHud((prev) => ({
        ...prev,
        highScore: Math.max(prev.highScore, nextBest),
      }));
    } catch {
      // Ignore storage errors
    }
    engineRef.current?.setControlScheme(save.controlScheme);
  }, []);

  const handleToggleGhost = useCallback(() => {
    soundEngine.unlock();
    const active = engineRef.current?.toggleGhost();
    if (typeof active === 'boolean') {
      setGhostMode(active);
    }
  }, []);

  const handleStartGame = useCallback(() => {
    soundEngine.unlock();
    setPhase('PLAYING');
    requestAnimationFrame(() => {
      const engine = ensureEngine();
      engine?.setControlScheme(controlScheme);
      engine?.startNewGame(difficulty, startStageIndex, ghostMode);
    });
  }, [controlScheme, difficulty, ensureEngine, ghostMode, startStageIndex]);

  const handlePause = useCallback(() => {
    if (phaseRef.current === 'PLAYING') {
      engineRef.current?.setPaused(true);
      engineRef.current?.clearInputs();
      setPhase('PAUSED');
    } else if (phaseRef.current === 'PAUSED') {
      engineRef.current?.setPaused(false);
      setPhase('PLAYING');
    }
  }, []);

  const handleNextStage = useCallback(() => {
    soundEngine.unlock();
    setPhase('PLAYING');
    engineRef.current?.advanceNextStage();
  }, []);

  const handleRestart = useCallback(() => {
    soundEngine.unlock();
    setPhase('PLAYING');
    const engine = ensureEngine();
    engine?.startNewGame(difficulty, startStageIndex, ghostMode);
  }, [difficulty, ensureEngine, ghostMode, startStageIndex]);

  const handleQuitToTitle = useCallback(() => {
    engineRef.current?.destroy();
    engineRef.current = null;
    setPhase('TITLE_MENU');
    soundEngine.setMusicTrack('title');
    setHud((prev) => ({
      ...INITIAL_HUD,
      highScore: Math.max(prev.highScore, readInitialHighScore()),
    }));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyM') {
        handleToggleMute();
        return;
      }
      if (e.code === 'KeyF') {
        e.preventDefault();
        handleToggleFullscreen();
        return;
      }

      const current = phaseRef.current;

      if (current === 'TITLE_MENU') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          handleStartGame();
        }
        return;
      }

      if (current === 'STAGE_CLEAR') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          handleNextStage();
        }
        return;
      }

      if (e.code === 'Escape' || e.code === 'KeyP' || e.code === 'Backspace') {
        if (current === 'PLAYING' || current === 'PAUSED') {
          e.preventDefault();
          handlePause();
        }
        return;
      }

      if (current === 'PAUSED' && e.code === 'Enter') {
        e.preventDefault();
        handlePause();
        return;
      }

      if (current === 'PLAYING') {
        if (e.code === 'KeyG') {
          e.preventDefault();
          handleToggleGhost();
          return;
        }
        soundEngine.unlock();
        const handled = engineRef.current?.handleKeyDown(e.code);
        if (handled) {
          e.preventDefault();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      engineRef.current?.handleKeyUp(e.code);
    };

    const onBlur = () => {
      engineRef.current?.clearInputs();
      if (phaseRef.current === 'PLAYING') {
        engineRef.current?.setPaused(true);
        setPhase('PAUSED');
      }
    };

    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [handleNextStage, handlePause, handleStartGame, handleToggleFullscreen, handleToggleGhost, handleToggleMute]);

  // Keep canvas internal pixel resolution locked to full viewport size (Full-HD / HiDPI)
  useEffect(() => {
    if (phase === 'TITLE_MENU') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1));
      const targetW = Math.min(1920, Math.max(960, Math.round(rect.width * dpr)));
      const targetH = Math.min(1080, Math.max(540, Math.round(rect.height * dpr)));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    syncCanvasSize();
    const observer = new ResizeObserver(syncCanvasSize);
    observer.observe(canvas);
    window.addEventListener('resize', syncCanvasSize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncCanvasSize);
    };
  }, [phase]);

  useEffect(() => {
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  const bindTouch = (control: 'left' | 'right' | 'down' | 'jump' | 'shoot') => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      soundEngine.unlock();
      engineRef.current?.setTouchControl(control, true);
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      engineRef.current?.setTouchControl(control, false);
    },
    onPointerCancel: () => {
      engineRef.current?.setTouchControl(control, false);
    },
    onPointerLeave: () => {
      engineRef.current?.setTouchControl(control, false);
    },
  });

  if (phase === 'TITLE_MENU') {
    return (
      <>
        <TitleScreen
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          controlScheme={controlScheme}
          onSelectControlScheme={handleSelectControlScheme}
          startStageIndex={startStageIndex}
          onSelectStartStage={setStartStageIndex}
          highScore={hud.highScore}
          muted={muted}
          musicMuted={musicMuted}
          isFullscreen={isFullscreen}
          ghostEnabled={ghostMode}
          onToggleMute={handleToggleMute}
          onToggleMusicMute={handleToggleMusicMute}
          onToggleFullscreen={handleToggleFullscreen}
          onToggleGhostEnabled={() => setGhostMode((v) => !v)}
          onOpenDrive={() => setDriveOpen(true)}
          onStart={handleStartGame}
        />
        <GoogleDriveModal
          open={driveOpen}
          onClose={() => setDriveOpen(false)}
          currentSave={{
            highScore: hud.highScore,
            startStageIndex,
            difficulty,
            controlScheme,
          }}
          onRestoreSave={handleRestoreDriveSave}
        />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#070f24]">
      {/* Edge-to-Edge Full-Screen Playfield Canvas */}
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        className="block h-full w-full bg-[#070f24]"
      />

      {/* Floating Full-HD HUD Overlay */}
      <GameHud
        hud={hud}
        muted={muted}
        musicMuted={musicMuted}
        isFullscreen={isFullscreen}
        onToggleMute={handleToggleMute}
        onToggleMusicMute={handleToggleMusicMute}
        onToggleFullscreen={handleToggleFullscreen}
        onToggleGhost={handleToggleGhost}
        onPause={handlePause}
      />

      {/* Floating Touch Controls on Mobile */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex md:hidden items-center justify-between gap-4 px-3 pb-3">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Move Left"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/25 bg-[#13254f]/90 text-sky-100 active:bg-sky-500 active:text-slate-950 touch-none"
            {...bindTouch('left')}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Drop Down"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/25 bg-[#13254f]/90 text-sky-100 active:bg-sky-500 active:text-slate-950 touch-none"
            {...bindTouch('down')}
          >
            <ArrowDown className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Move Right"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/25 bg-[#13254f]/90 text-sky-100 active:bg-sky-500 active:text-slate-950 touch-none"
            {...bindTouch('right')}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Jump"
            className="flex h-12 w-14 items-center justify-center rounded-xl border border-amber-300/30 bg-[#1a2e5c]/90 text-amber-200 active:bg-amber-400 active:text-slate-950 touch-none"
            {...bindTouch('jump')}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Throw Snow"
            className="flex h-12 w-16 items-center justify-center rounded-xl bg-sky-400 text-slate-950 font-bold active:bg-sky-300 touch-none"
            {...bindTouch('shoot')}
          >
            <Snowflake className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Pause / Stage Clear / Victory / Game Over Modal */}
      <GameModals
        phase={phase}
        hud={hud}
        onResume={handlePause}
        onNextStage={handleNextStage}
        onRestart={handleRestart}
        onQuitToTitle={handleQuitToTitle}
        onOpenDrive={() => setDriveOpen(true)}
      />
      <GoogleDriveModal
        open={driveOpen}
        onClose={() => setDriveOpen(false)}
        currentSave={{
          highScore: Math.max(hud.highScore, hud.score),
          startStageIndex: Math.max(startStageIndex, hud.stageId - 1),
          difficulty,
          controlScheme,
        }}
        onRestoreSave={handleRestoreDriveSave}
      />
      <OfflineIndicator />
    </div>
  );
}

export default App;
