/**
 * Collapsible step bar — the shared chrome for "process step" rows in the
 * assistant flow (Figma 159-7966 生成过程文件 / 159-8026 技能调用·读取动作).
 * Same KDButton spec as the artifact step card: 16px glyph + 13/20 label +
 * right chevron, 4px vertical padding, radius 10, --text-muted ink that
 * inks up on hover/open. Reuses the `.bk-webgen-*` class family so all
 * step rows share one visual source of truth (incl. the executing 扫光
 * sweep); the panel uses its own `.bk-step-panel` so embedded tool cards
 * can flatten their borders.
 *
 * The panel stays mounted inside `.accordion-collapsible` (height-animated,
 * like ToolGroupCard before it) so status badges remain queryable and the
 * open/close transition is smooth.
 */
import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface StepBarProps {
  icon?: ReactNode;
  label: string;
  labelSize?: 'lg';
  panelVariant?: 'flow';
  open: boolean;
  onToggle: () => void;
  /** Live sweep across the label while the underlying work runs. */
  executing?: boolean;
  /** Short trailing badge, e.g. an error state. Rendered after the label. */
  badge?: ReactNode;
  children?: ReactNode;
  testId?: string;
}

export function StepBar({
  icon,
  label,
  labelSize,
  panelVariant,
  open,
  onToggle,
  executing = false,
  badge,
  children,
  testId,
}: StepBarProps) {
  return (
    <div
      className={`bk-step bk-webgen${open ? ' bk-webgen--open' : ''}${
        executing ? ' bk-webgen--executing' : ''
      }`}
      data-testid={testId}
    >
      <button
        type="button"
        className="bk-webgen-toggle"
        aria-expanded={open}
        onClick={onToggle}
        onKeyDown={(event) => { if (event.key === 'Escape' && open) { event.stopPropagation(); onToggle(); } }}
        data-testid={testId ? `${testId}-toggle` : undefined}
      >
        {icon ? <span className="bk-webgen-icon" aria-hidden>{icon}</span> : null}
        <span className={`bk-webgen-label${labelSize ? ` bk-webgen-label--${labelSize}` : ''}`}>{label}</span>
        {badge}
        <span className="bk-webgen-chev" aria-hidden>
          <Icon name={open ? 'chevron-down' : 'chevron-right'} size={16} />
        </span>
      </button>
      {children !== undefined && children !== null ? (
        <div className={`accordion-collapsible${open ? ' open' : ''}`}>
          <div className="accordion-collapsible-inner">
            <div className={`bk-step-panel${panelVariant ? ` bk-step-panel--${panelVariant}` : ''}`}>{children}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
