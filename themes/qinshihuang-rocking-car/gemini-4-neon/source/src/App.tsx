import { useEffect, useRef, useState, useCallback } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Coins,
  Pause,
  Play,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  mountQinRideScene,
  type CameraPresetId,
  type QinRideSceneController,
  type SceneTelemetry,
} from './scene/buildScene';
import type { RideIntensity } from './scene/kinematics';
import { KiddieRideAudioEngine } from './scene/audio';

const CAMERA_LABELS: Array<{ id: CameraPresetId; label: string }> = [
  { id: 'palace', label: '大殿全景' },
  { id: 'emperor', label: '龙颜特写' },
  { id: 'ride', label: '摇摇车' },
  { id: 'side', label: '侧视动态' },
];

const INTENSITY_LABELS: Array<{ id: RideIntensity; label: string }> = [
  { id: 'gentle', label: '轻摇' },
  { id: 'classic', label: '经典' },
  { id: 'turbo', label: '狂喜' },
];

export default function App() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const sceneCtrlRef = useRef<QinRideSceneController | null>(null);
  const audioRef = useRef<KiddieRideAudioEngine | null>(null);

  const [running, setRunning] = useState(true);
  const [intensity, setIntensity] = useState<RideIntensity>('classic');
  const [dreamcore, setDreamcore] = useState(true);
  const [pathTrace, setPathTrace] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [activeCam, setActiveCam] = useState<CameraPresetId>('palace');
  const [dockOpen, setDockOpen] = useState(true);
  const [telemetry, setTelemetry] = useState<SceneTelemetry>({
    coinsInserted: 1,
    pathTraceSamples: 0,
    isSoftwareGl: false,
  });

  // Mount Three.js canvas once — never recreate on UI state updates
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const audio = new KiddieRideAudioEngine();
    audioRef.current = audio;

    const controller = mountQinRideScene(
      mount,
      {
        running: true,
        intensity: 'classic',
        dreamcore: true,
        pathTrace: false,
      },
      (nextTelemetry) => {
        setTelemetry((prev) => {
          if (
            prev.coinsInserted === nextTelemetry.coinsInserted &&
            prev.pathTraceSamples === nextTelemetry.pathTraceSamples &&
            prev.isSoftwareGl === nextTelemetry.isSoftwareGl
          ) {
            return prev;
          }
          return nextTelemetry;
        });
      },
    );
    sceneCtrlRef.current = controller;

    return () => {
      controller.dispose();
      sceneCtrlRef.current = null;
      audio.dispose();
      audioRef.current = null;
    };
  }, []);

  // Push settings cleanly to Three.js controller & audio engine
  useEffect(() => {
    sceneCtrlRef.current?.setSettings({
      running,
      intensity,
      dreamcore,
      pathTrace,
    });
    audioRef.current?.setDreamcoreMode(dreamcore);
    audioRef.current?.setTempoMultiplier(
      intensity === 'gentle' ? 0.86 : intensity === 'turbo' ? 1.18 : 1.0,
    );
  }, [running, intensity, dreamcore, pathTrace]);

  // Keyboard shortcut 'H' to toggle Zen Mode collapsible dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        setDockOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCameraPreset = useCallback((id: CameraPresetId) => {
    setActiveCam(id);
    sceneCtrlRef.current?.setCameraPreset(id);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      if (next) {
        audioRef.current?.start();
      } else {
        audioRef.current?.stop();
      }
      return next;
    });
  }, []);

  const handleInsertCoin = useCallback(() => {
    setPathTrace(false);
    setRunning(true);
    sceneCtrlRef.current?.insertCoin();
    audioRef.current?.playCoinInsertSfx();
    if (!musicOn) {
      audioRef.current?.start();
      setMusicOn(true);
    }
  }, [musicOn]);

  const handleTogglePathTrace = useCallback(() => {
    setPathTrace((prev) => !prev);
  }, []);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden bg-[#0c0d10] select-none"
      data-state={pathTrace ? 'pathtrace' : running ? 'running' : 'paused'}
      data-camera={activeCam}
      data-coins={telemetry.coinsInserted}
    >
      {/* Dedicated isolated WebGL canvas container (zero sibling React interference) */}
      <div
        ref={canvasMountRef}
        data-testid="scene-canvas-container"
        className="absolute inset-0 h-full w-full"
      />

      {/* Minimal Top-Left Editorial Title Lockup (Unboxed typography, zero pill clutter) */}
      <header className="pointer-events-none absolute top-5 left-6 z-10 flex flex-col gap-1">
        <h1 className="font-serif-cn text-xl font-bold tracking-[0.14em] text-[#efe7d6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
          咸阳梦核 · 始皇摇摇车
        </h1>
        <p className="text-xs tracking-wide text-[#c8c0ae]/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
          <span>秦始皇十二旒冕服</span>
          <span className="mx-1.5 text-[#a88a52]" aria-hidden="true">
            ·
          </span>
          <span>做旧喜羊羊摇摇乐</span>
          <span className="mx-1.5 text-[#a88a52]" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">已投币 {telemetry.coinsInserted} 枚</span>
          {pathTrace && (
            <>
              <span className="mx-1.5 text-[#a88a52]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#d9b872] tabular-nums">
                路径追踪采样 {telemetry.pathTraceSamples}/48
              </span>
            </>
          )}
        </p>
      </header>

      {/* Unified Collapsible Bottom Control Dock (Zero viewport center occlusion, no backdrop-filter) */}
      <div
        className={`fixed bottom-4 left-1/2 z-20 flex w-[min(1080px,96vw)] -translate-x-1/2 flex-col items-center transition-transform duration-300 ease-out ${
          dockOpen ? 'translate-y-0' : 'translate-y-[calc(100%-34px)]'
        }`}
      >
        <button
          type="button"
          onClick={() => setDockOpen((open) => !open)}
          aria-expanded={dockOpen}
          aria-label={dockOpen ? '隐藏控制栏' : '展开控制栏'}
          className="mb-1.5 flex items-center gap-1.5 rounded-t-md border border-b-0 border-[#c9a356]/30 bg-[#121318]/92 px-3.5 py-1 text-xs font-medium text-[#d8ceb8] transition-colors hover:bg-[#1d1f26] hover:text-[#f5ebd4] focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          <span className="whitespace-nowrap">{dockOpen ? '隐藏控制 (H)' : '展开控制 (H)'}</span>
        </button>

        <section
          aria-label="场景交互控制栏"
          className="flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-[#c9a356]/30 bg-[#111318]/92 px-3.5 py-2 shadow-[0_14px_36px_rgba(0,0,0,0.65)] lg:flex-nowrap"
        >
          {/* Primary Action: Insert 1 Yuan Coin + Play/Pause */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInsertCoin}
              className="flex items-center gap-1.5 rounded-lg bg-[#b93228] px-3 py-1.5 text-xs font-semibold text-[#fff7eb] transition-colors hover:bg-[#cf3c31] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
            >
              <Coins className="h-3.5 w-3.5" />
              <span>投币启动 ¥1</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPathTrace(false);
                setRunning((r) => !r);
              }}
              aria-label={running ? '暂停摇摆' : '开始摇摆'}
              className="flex items-center gap-1.5 rounded-lg border border-[#ffffff]/15 bg-[#1b1e26] px-2.5 py-1.5 text-xs font-medium text-[#e6decb] transition-colors hover:bg-[#272b36] focus-visible:outline-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
            >
              {running && !pathTrace ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>暂停</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>摇摆</span>
                </>
              )}
            </button>
          </div>

          {/* Ride Intensity Segmented Control */}
          <div
            role="group"
            aria-label="摇摆力度"
            className="flex items-center gap-0.5 rounded-lg bg-[#191b22] p-0.5 border border-[#ffffff]/10 shrink-0"
          >
            {INTENSITY_LABELS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPathTrace(false);
                  setIntensity(item.id);
                }}
                aria-pressed={intensity === item.id}
                className={`rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  intensity === item.id
                    ? 'bg-[#c49642] text-[#111014]'
                    : 'text-[#bcb4a3] hover:text-[#f2ead8]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Camera Viewpoint Presets */}
          <div
            role="group"
            aria-label="机位视角"
            className="flex items-center gap-0.5 rounded-lg bg-[#191b22] p-0.5 border border-[#ffffff]/10 shrink-0"
          >
            <Camera className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-[#a89f8d] shrink-0" aria-hidden="true" />
            {CAMERA_LABELS.map((cam) => (
              <button
                key={cam.id}
                type="button"
                onClick={() => handleCameraPreset(cam.id)}
                aria-pressed={activeCam === cam.id}
                className={`rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  activeCam === cam.id
                    ? 'bg-[#2c343d] text-[#f7efde]'
                    : 'text-[#b5ad9c] hover:text-[#f2ead8]'
                }`}
              >
                {cam.label}
              </button>
            ))}
          </div>

          {/* Audio, Chinese Dreamcore & Path Tracing Render Toggles */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-pressed={musicOn}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                musicOn
                  ? 'border-[#54a88f]/60 bg-[#1a332d] text-[#c8f3e5]'
                  : 'border-[#ffffff]/15 bg-[#1b1e26] text-[#c7bfae] hover:bg-[#272b36]'
              }`}
            >
              {musicOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{musicOn ? '儿歌中' : '儿童音乐'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDreamcore((d) => !d)}
              aria-pressed={dreamcore}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                dreamcore
                  ? 'border-[#6da89a]/60 bg-[#192b2a] text-[#cdebe3]'
                  : 'border-[#ffffff]/15 bg-[#1b1e26] text-[#c7bfae] hover:bg-[#272b36]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>中式梦核</span>
            </button>

            <button
              type="button"
              onClick={handleTogglePathTrace}
              aria-pressed={pathTrace}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                pathTrace
                  ? 'border-[#d8ad56]/70 bg-[#322714] text-[#fce0a2]'
                  : 'border-[#ffffff]/15 bg-[#1b1e26] text-[#c7bfae] hover:bg-[#272b36]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>路径追踪</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
