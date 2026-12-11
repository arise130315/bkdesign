import { useEffect, useRef, useState } from 'react';
import type { MascotMode } from '../runtime/mascot-state';

const ACTIONS = ['look', 'wave', 'thinking', 'typing'] as const;
type Action = typeof ACTIONS[number];
const FADE_MS = 440;
const MIN_TASK_ACTION_MS = 1_000;
const isTaskAction = (action: Action) => action === 'thinking' || action === 'typing';

/** Four approved clips, with a decoded-frame handoff and static reduced-motion fallback. */
export function BkDynamicAvatar({ mode }: { mode: MascotMode }) {
  const [idleWave, setIdleWave] = useState(false);
  const desired: Action = mode === 'working' ? 'typing' : mode === 'thinking' ? 'thinking' : idleWave ? 'wave' : 'look';
  const [displayed, setDisplayed] = useState<Action>(desired);
  const [ready, setReady] = useState<Partial<Record<Action, boolean>>>({});
  const [failed, setFailed] = useState<Partial<Record<Action, boolean>>>({});
  const [motion, setMotion] = useState(false);
  const videos = useRef<Partial<Record<Action, HTMLVideoElement>>>({});
  const displayedRef = useRef(displayed);
  const displayedAtRef = useRef(Date.now());
  const desiredRef = useRef(desired);
  const readyRef = useRef(ready);
  const failedRef = useRef(failed);
  const motionRef = useRef(motion);
  displayedRef.current = displayed;
  desiredRef.current = desired;
  readyRef.current = ready;
  failedRef.current = failed;
  motionRef.current = motion;

  useEffect(() => {
    displayedAtRef.current = Date.now();
  }, [displayed]);

  useEffect(() => {
    // Capture the nodes now: React clears callback refs before effect cleanup.
    const clips = Object.values(videos.current);
    return () => { for (const video of clips) video.pause(); };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!document.hidden && !preference.matches);
    update();
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    setIdleWave(false);
    if (mode !== 'idle' || !motion) return;
    let timer: number;
    const look = () => {
      setIdleWave(false);
      timer = window.setTimeout(wave, 24_000);
    };
    const wave = () => {
      setIdleWave(true);
      timer = window.setTimeout(look, 6_000);
    };
    look();
    return () => window.clearTimeout(timer);
  }, [mode, motion]);

  useEffect(() => {
    let canceled = false;
    if (!motion) {
      for (const video of Object.values(videos.current)) video.pause();
      setDisplayed(desired);
      return;
    }
    const video = videos.current[desired];
    if (video && !failed[desired]) {
      if (desired !== displayed && video.paused) video.currentTime = 0;
      void video.play()?.catch((error: unknown) => {
        if (canceled || error instanceof DOMException && error.name === 'AbortError') return;
        setFailed((previous) => ({ ...previous, [desired]: true }));
      });
    }

    const canDisplay = (action: Action) => {
      const target = videos.current[action];
      return !motionRef.current || !target || Boolean(failedRef.current[action]) || Boolean(readyRef.current[action]);
    };
    const showLatest = () => {
      const latest = desiredRef.current;
      if (latest !== displayedRef.current && canDisplay(latest)) setDisplayed(latest);
    };
    const elapsed = Date.now() - displayedAtRef.current;
    const remaining = isTaskAction(displayed) ? Math.max(0, MIN_TASK_ACTION_MS - elapsed) : 0;
    let transitionTimer: number | undefined;
    if (desired !== displayed && canDisplay(desired)) {
      if (remaining > 0) transitionTimer = window.setTimeout(showLatest, remaining);
      else showLatest();
    }
    // Keep the outgoing clip alive throughout the fade. Hidden clips are paused.
    const pauseTimer = window.setTimeout(() => {
      for (const action of ACTIONS) {
        if ((action !== displayed && action !== desired) || failed[action]) videos.current[action]?.pause();
      }
    }, FADE_MS);
    return () => {
      canceled = true;
      if (transitionTimer !== undefined) window.clearTimeout(transitionTimer);
      window.clearTimeout(pauseTimer);
    };
  }, [desired, displayed, ready, failed, motion]);

  return (
    <div className="bk-dynamic-avatar" aria-hidden="true" data-mode={mode} data-action={displayed}>
      {ACTIONS.map((action) => (
        <div
          key={action}
          className={`bk-dynamic-avatar__layer bk-dynamic-avatar__layer--${action}${displayed === action ? ' is-visible' : ''}`}
        >
          <img className="bk-dynamic-avatar__media" src={`${import.meta.env.BASE_URL}dynamic-ip/${action}.webp`} alt="" draggable={false} />
          <video
            ref={(node) => { if (node) videos.current[action] = node; else delete videos.current[action]; }}
            className={`bk-dynamic-avatar__media bk-dynamic-avatar__video${motion && ready[action] && !failed[action] ? ' is-ready' : ''}`}
            src={`${import.meta.env.BASE_URL}dynamic-ip/${action}.mp4`}
            muted loop playsInline preload="auto" disablePictureInPicture
            onLoadedData={() => setReady((previous) => ({ ...previous, [action]: true }))}
            onError={() => setFailed((previous) => ({ ...previous, [action]: true }))}
          />
        </div>
      ))}
    </div>
  );
}
