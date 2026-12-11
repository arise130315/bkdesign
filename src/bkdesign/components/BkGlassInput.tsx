import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  INPUT_BLUR,
  INPUT_OPTICS,
  INPUT_TINT,
  type GlassMaterial,
  type GlassOptics,
} from '../lib/liquid-glass';

export type BkGlassInputSize = 'sm' | 'md' | 'lg';

export interface BkGlassInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: BkGlassInputSize;
  start?: ReactNode;
  end?: ReactNode;
  clearable?: boolean;
  clearLabel?: string;
  /** 校验失败时触发左右弹性抖动(Lué 曲线)。 */
  invalid?: boolean;
  errorMessage?: ReactNode;
  material?: GlassMaterial;
  tint?: number;
  blur?: number;
  optics?: GlassOptics;
  inputClassName?: string;
  onValueChange?: (value: string) => void;
}

const SIZE_H: Record<BkGlassInputSize, number> = { sm: 32, md: 40, lg: 48 };
const APART = 1.25;
export const INPUT_SHAKE = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: 'cubic-bezier(.42,0,1,1)' } as const;

/**
 * BkGlassInput — 液态玻璃输入框(Type 动词)。
 * 采用与 Search 一致的磨砂玻璃配方(`INPUT_OPTICS`):有输入时右侧清除钮化作独立玻璃水滴
 * 裂开分离,清空后重新融回主玻璃体;校验不通过时触发 Lué 曲线水平轻抖并展示胶囊错误提示。
 */
export const BkGlassInput = forwardRef<HTMLInputElement, BkGlassInputProps>(function BkGlassInput(
  {
    size = 'md',
    start,
    end,
    clearable = true,
    clearLabel = '清除输入',
    invalid = false,
    errorMessage,
    material = 'clear',
    tint = INPUT_TINT,
    blur = INPUT_BLUR,
    optics,
    className,
    inputClassName,
    value,
    defaultValue = '',
    onChange,
    onValueChange,
    disabled,
    ...rest
  },
  ref,
) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(String(defaultValue ?? ''));
  const current = isControlled ? String(value ?? '') : internal;
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mergedOptics = useMemo<GlassOptics>(() => ({ ...INPUT_OPTICS, ...optics }), [optics]);

  useEffect(() => {
    if (!invalid) return;
    const el = wrapRef.current;
    if (!el || typeof el.animate !== 'function') return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    el.animate(
      INPUT_SHAKE.x.map((px) => ({ transform: `translateX(${px}px)` })),
      { duration: INPUT_SHAKE.ms, easing: INPUT_SHAKE.ease },
    );
  }, [invalid]);

  const h = SIZE_H[size];
  const hasValue = current.length > 0 && clearable && !disabled;

  const setRef = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternal(e.target.value);
    onChange?.(e);
    onValueChange?.(e.target.value);
  };

  const handleClear = () => {
    if (!isControlled) setInternal('');
    onValueChange?.('');
    if (inputRef.current) {
      const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      inputRef.current.focus();
    }
  };

  return (
    <div ref={wrapRef} className={['bk-glass-input-wrap', className].filter(Boolean).join(' ')}>
      <div
        data-glass-host=""
        data-bk-glass-native=""
        className={`bk-glass-input bk-glass-input--${size}`}
      >
        <BkGlassLayer
          material={material}
          tint={tint}
          blur={blur}
          optics={mergedOptics}
          droplet={clearable ? (hasValue ? 'apart' : 'merged') : 'none'}
          swell={false}
          pull={false}
          disabled={disabled}
        />
        {start ? (
          <span
            className="bk-glass-input__affix bk-glass-input__affix--start"
            onMouseDown={(e) => {
              e.preventDefault();
              inputRef.current?.focus();
            }}
          >
            {start}
          </span>
        ) : null}
        <input
          ref={setRef}
          className={['bk-glass-input__field', inputClassName].filter(Boolean).join(' ')}
          value={current}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          {...rest}
        />
        {end ? (
          <span
            className="bk-glass-input__affix bk-glass-input__affix--end"
            onMouseDown={(e) => {
              e.preventDefault();
              inputRef.current?.focus();
            }}
          >
            {end}
          </span>
        ) : null}
        <span
          aria-hidden
          className="bk-glass-input__spacer"
          style={{ width: hasValue ? Math.round(h * APART) : 14 }}
        />
        {clearable ? (
          <button
            type="button"
            tabIndex={hasValue ? 0 : -1}
            aria-label={clearLabel}
            data-glass-drop=""
            className={`bk-glass-input__drop${hasValue ? '' : ' bk-glass-input__drop--hidden'}`}
            style={{ width: h, height: h }}
            onClick={handleClear}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden>
              <path d="M7 7l10 10M17 7 7 17" />
            </svg>
          </button>
        ) : null}
      </div>
      {errorMessage ? <BkGlassInputError>{errorMessage}</BkGlassInputError> : null}
    </div>
  );
});

export function BkGlassInputError({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span role="alert" className={['bk-glass-input__error', className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
