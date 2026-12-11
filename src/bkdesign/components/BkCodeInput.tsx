import { translate } from '../i18n';
import { forwardRef, useImperativeHandle, useRef } from 'react';

/**
 * bk-code-input — 一次性验证码输入件:一排方格,每格一位数字。
 *
 * 对外是一个连续的数字串(中间没有空洞),和一个普通输入框的手感一致:
 *   - 逐位输入自动跳到下一格;整串粘贴 / 系统验证码自动填充会铺满各格;
 *   - 全角数字自动转半角,非数字丢弃;
 *   - 退格删掉当前位并回到前一格;左右方向键在已填的范围内移动;
 *   - 点到后面的空格子,焦点会落回第一个空格。
 * 填满最后一位时触发 onComplete(只在用户输入时触发,外部重置不触发)。
 * 样式见 styles/bk-code-input.css。
 */
export interface BkCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  /** 用户把最后一位填上的那一刻。用来做「填满自动提交」。 */
  onComplete?: (value: string) => void;
  /** 位数,默认 6。 */
  length?: number;
  disabled?: boolean;
  /** 校验未通过:描边换错误色。 */
  invalid?: boolean;
  /** 整组的读屏名称,如「六位邮箱验证码」。 */
  ariaLabel: string;
  describedBy?: string;
  testId?: string;
}

export interface BkCodeInputHandle {
  /** 聚焦到第一个空格(填满时是最后一格)。 */
  focus: () => void;
}

export const BkCodeInput = forwardRef<BkCodeInputHandle, BkCodeInputProps>(function BkCodeInput(
  { value, onChange, onComplete, length = 6, disabled, invalid, ariaLabel, describedBy, testId },
  ref,
) {
  const cells = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.replace(/\D/g, '').slice(0, length);
  // 聚焦回调跑在重渲染之前:用它拿「刚提交的那一串」的长度,否则会按旧长度把焦点拽回去。
  const filled = useRef(digits.length);
  filled.current = digits.length;
  const focusCell = (index: number) => cells.current[Math.max(0, Math.min(index, length - 1))]?.focus();
  useImperativeHandle(ref, () => ({ focus: () => focusCell(digits.length) }), [digits.length, length]);

  function commit(next: string, focusIndex: number, byUser: boolean) {
    onChange(next);
    filled.current = next.length;
    focusCell(focusIndex);
    if (byUser && next.length === length && next !== digits) onComplete?.(next);
  }

  function enter(index: number, raw: string) {
    let clean = raw.normalize('NFKC').replace(/\D/g, '');
    if (!clean) return;
    // 已有数字的格子里又敲了一位(没选中原来那位):只取新敲的,不把后一格也盖掉。
    const existing = digits[index];
    if (clean.length === 2 && existing !== undefined) clean = clean[0] === existing ? clean[1]! : clean[0]!;
    // 整串(粘贴 / 自动填充)从头铺;单个或几位从当前格起覆盖。
    const at = clean.length >= length ? 0 : Math.min(index, digits.length);
    const next = (digits.slice(0, at) + clean + digits.slice(at + clean.length)).slice(0, length);
    commit(next, Math.min(at + clean.length, length - 1), true);
  }

  function erase(index: number) {
    const target = index < digits.length ? index : digits.length - 1;
    if (target < 0) return;
    commit(digits.slice(0, target) + digits.slice(target + 1), index < digits.length ? index - 1 : target, false);
  }

  return (
    <div
      className={`bk-code-input${invalid ? ' bk-code-input--invalid' : ''}`}
      role="group"
      aria-label={ariaLabel}
      data-testid={testId}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(node) => { cells.current[index] = node; }}
          className="bk-code-input__cell"
          value={digits[index] ?? ''}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={translate('ui.BkCodeInput.digit', { v0: index + 1 })}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          onFocus={(event) => {
            if (index > filled.current) focusCell(filled.current);
            else event.currentTarget.select();
          }}
          onChange={(event) => enter(index, event.target.value)}
          onPaste={(event) => { event.preventDefault(); enter(index, event.clipboardData.getData('text')); }}
          onKeyDown={(event) => {
            if (event.key === 'Backspace') { event.preventDefault(); erase(index); }
            if (event.key === 'ArrowLeft') { event.preventDefault(); focusCell(index - 1); }
            if (event.key === 'ArrowRight') { event.preventDefault(); focusCell(Math.min(index + 1, digits.length)); }
          }}
        />
      ))}
    </div>
  );
});
