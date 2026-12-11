import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
} from 'react';
import {
  BkGlassLayer,
  CARD_BLUR,
  CARD_OPTICS,
  CARD_TINT,
} from '../lib/liquid-glass';

export interface BkGlassDateValue {
  year: number;
  month: number; // 1–12
  day: number; // 1–31
}

export interface BkGlassDateReelProps {
  value?: BkGlassDateValue;
  defaultValue?: BkGlassDateValue;
  onChange?: (value: BkGlassDateValue) => void;
  minYear?: number;
  maxYear?: number;
  className?: string;
  'aria-label'?: string;
}

const ROW_H = 36;

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

interface WheelColProps {
  label: string;
  items: { value: number; text: string }[];
  selected: number;
  wide?: boolean;
  onChange: (value: number) => void;
}

function ReelColumn({ label, items, selected, wide, onChange }: WheelColProps) {
  const index = Math.max(0, items.findIndex((x) => x.value === selected));
  const [dragOffset, setDragOffset] = useState(0);
  const dragRef = useRef<{ id: number; startY: number } | null>(null);

  const commitIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIdx));
    const chosen = items[clamped];
    if (chosen) onChange(chosen.value);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic event
    }
    dragRef.current = { id: e.pointerId, startY: e.clientY };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    const raw = e.clientY - d.startY;
    // Rubber-band damping past list bounds
    const maxUp = index * ROW_H;
    const maxDown = -(items.length - 1 - index) * ROW_H;
    let clamped = raw;
    if (raw > maxUp) clamped = maxUp + (raw - maxUp) * 0.28;
    else if (raw < maxDown) clamped = maxDown + (raw - maxDown) * 0.28;
    setDragOffset(clamped);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    dragRef.current = null;
    const steps = Math.round(-dragOffset / ROW_H);
    setDragOffset(0);
    if (steps !== 0) commitIndex(index + steps);
  };

  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const step = e.deltaY > 0 ? 1 : -1;
    commitIndex(index + step);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      commitIndex(index + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      commitIndex(index - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitIndex(items.length - 1);
    }
  };

  const translateY = -index * ROW_H + dragOffset;

  return (
    <div
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={selected}
      aria-valuemin={items[0]?.value}
      aria-valuemax={items[items.length - 1]?.value}
      className={`bk-glass-reel__col${wide ? ' bk-glass-reel__col--wide' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
      onKeyDown={onKeyDown}
    >
      <div
        className="bk-glass-reel__track"
        style={{
          transform: `translateY(${translateY}px)`,
          transition: dragRef.current ? 'none' : 'transform 220ms cubic-bezier(0.2, 0.85, 0.25, 1)',
        }}
      >
        {items.map((item) => (
          <div
            key={item.value}
            className={`bk-glass-reel__cell${item.value === selected ? ' bk-glass-reel__cell--active' : ''}`}
            onClick={() => onChange(item.value)}
          >
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * BkGlassDateReel — 液态玻璃滚轮日期选择器(Spin 动词)。
 * 拖拽、滚轮与方向键均带边界橡皮筋阻尼,中央聚焦槽带磨砂折射高亮带。
 */
export function BkGlassDateReel({
  value,
  defaultValue,
  onChange,
  minYear = 2024,
  maxYear = 2030,
  className,
  'aria-label': ariaLabel = '选择日期',
}: BkGlassDateReelProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<BkGlassDateValue>(() => {
    if (defaultValue) return defaultValue;
    const now = new Date();
    return { year: Math.min(maxYear, Math.max(minYear, now.getFullYear())), month: now.getMonth() + 1, day: now.getDate() };
  });
  const current = isControlled ? value : internal;

  const update = (patch: Partial<BkGlassDateValue>) => {
    const nextYear = patch.year ?? current.year;
    const nextMonth = patch.month ?? current.month;
    const maxD = daysInMonth(nextYear, nextMonth);
    const nextDay = Math.min(maxD, Math.max(1, patch.day ?? current.day));
    const next = { year: nextYear, month: nextMonth, day: nextDay };
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => ({
    value: minYear + i,
    text: `${minYear + i}年`,
  }));
  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    text: `${i + 1}月`,
  }));
  const days = Array.from({ length: daysInMonth(current.year, current.month) }, (_, i) => ({
    value: i + 1,
    text: `${i + 1}日`,
  }));

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-glass-host=""
      data-bk-glass-native=""
      data-glass-keep-shadow=""
      className={['bk-glass-reel', className].filter(Boolean).join(' ')}
    >
      <BkGlassLayer
        material="clear"
        tint={CARD_TINT}
        blur={CARD_BLUR}
        optics={CARD_OPTICS}
        swell={false}
        pull={false}
      />
      <span aria-hidden className="bk-glass-reel__band" />
      <ReelColumn label="年份" items={years} selected={current.year} wide onChange={(year) => update({ year })} />
      <ReelColumn label="月份" items={months} selected={current.month} onChange={(month) => update({ month })} />
      <ReelColumn label="日期" items={days} selected={current.day} onChange={(day) => update({ day })} />
    </div>
  );
}
