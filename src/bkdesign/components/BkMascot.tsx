import { useEffect, useRef } from 'react';

export interface BkMascotProps {
  /** 看向输入区:首页指令框聚焦时面部与眼睛下移。 */
  lookingDown?: boolean;
  /** 左右张望、眨眼更勤:在看用户电脑内容的等待态。 */
  lookingAround?: boolean;
  /** 场景类,用来放外边距一类的排布(不覆写件本身的几何)。 */
  className?: string;
  testId?: string;
}

/**
 * Blink 吉祥物标识:呼吸浮动 + 随机眨眼。
 *
 * 尺寸走旋钮 `--bk-mascot-size`(默认 56px,首页问候位;关于页 72px),
 * 样式见 styles/bk-mascot.css。
 */
export function BkMascot({ lookingDown = false, lookingAround = false, className, testId }: BkMascotProps) {
  const headRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mascot = headRef.current;
    if (!mascot) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let blinkTimer: number | null = null;
    let resetTimer: number | null = null;

    const clearTimers = () => {
      if (blinkTimer !== null) window.clearTimeout(blinkTimer);
      if (resetTimer !== null) window.clearTimeout(resetTimer);
      blinkTimer = null;
      resetTimer = null;
    };

    const scheduleBlink = (delay: number) => {
      if (document.hidden || reducedMotion.matches) return;
      blinkTimer = window.setTimeout(() => {
        mascot.classList.add('is-blinking');
        resetTimer = window.setTimeout(() => {
          mascot.classList.remove('is-blinking');
          resetTimer = null;
        }, 370);
        scheduleBlink(lookingAround ? 1_600 + Math.random() * 1_600 : 6_000 + Math.random() * 4_000);
      }, delay);
    };

    const restartBlinking = () => {
      clearTimers();
      mascot.classList.remove('is-blinking');
      scheduleBlink(900);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearTimers();
        mascot.classList.remove('is-blinking');
        return;
      }
      scheduleBlink(900);
    };

    restartBlinking();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotion.addEventListener('change', restartBlinking);

    return () => {
      clearTimers();
      mascot.classList.remove('is-blinking');
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotion.removeEventListener('change', restartBlinking);
    };
  }, [lookingAround]);

  return (
    <div
      className={className ? `bk-mascot ${className}` : 'bk-mascot'}
      aria-hidden="true"
      data-testid={testId}
    >
      <div
        ref={headRef}
        className={`bk-mascot__head${lookingDown ? ' is-looking-down' : ''}${lookingAround ? ' is-looking-around' : ''}`}
        data-looking-down={lookingDown ? 'true' : 'false'}
      >
        <span className="bk-mascot__shell" />
        <span className="bk-mascot__face" />
        <span className="bk-mascot__eye bk-mascot__eye--left">
          <span className="bk-mascot__lid bk-mascot__lid--upper" />
          <span className="bk-mascot__lid bk-mascot__lid--lower" />
        </span>
        <span className="bk-mascot__eye bk-mascot__eye--right">
          <span className="bk-mascot__lid bk-mascot__lid--upper" />
          <span className="bk-mascot__lid bk-mascot__lid--lower" />
        </span>
      </div>
    </div>
  );
}
