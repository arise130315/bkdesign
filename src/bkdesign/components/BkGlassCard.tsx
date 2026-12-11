import { useMemo, type HTMLAttributes, type ReactNode } from 'react';
import {
  BkGlassLayer,
  CARD_BLUR,
  CARD_DARK,
  CARD_OPTICS,
  CARD_TINT,
  useBkGlassEnabled,
  type GlassMaterial,
  type GlassOptics,
} from '../lib/liquid-glass';

export interface BkGlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  material?: GlassMaterial;
  /** 清澈态染色比例(0–1,浅色默认 0.85,深色默认 0.62)。 */
  tint?: number;
  /** 磨砂像素(默认 3)。 */
  blur?: number;
  /** 卡片背后存在实时动画/视频时置 true。 */
  live?: boolean;
  optics?: GlassOptics;
}

/**
 * BkGlassCard — 承载焦点的液态玻璃卡片(Hold 动词)。
 * 严格遵循 docs/layout.md:只用于盖在色彩、封面、渐变或动态内容之上的焦点卡片,
 * 不用作平底纯文本大容器。边缘采用 6.5% 视口径向折射 + 1.5× 饱和度 + 3px 磨砂。
 */
export function BkGlassCard({
  children,
  material = 'clear',
  tint,
  blur = CARD_BLUR,
  live = false,
  optics,
  className,
  ...rest
}: BkGlassCardProps) {
  const glassEnabled = useBkGlassEnabled();
  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...CARD_OPTICS,
      ...optics,
      dark: {
        ...CARD_DARK,
        tint: tint ?? CARD_DARK.tint,
        borderColor: optics?.borderColor ?? CARD_DARK.borderColor,
        borderAlpha: optics?.borderAlpha ?? CARD_DARK.borderAlpha,
        outlineColor: optics?.outlineColor ?? CARD_DARK.outlineColor,
        outlineAlpha: optics?.outlineAlpha ?? CARD_DARK.outlineAlpha,
        ...optics?.dark,
      },
    }),
    [optics, tint],
  );

  return (
    <div
      data-glass-host={glassEnabled ? '' : undefined}
      data-bk-glass-native=""
      className={['bk-glass-card', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <BkGlassLayer
        material={material}
        tint={tint ?? CARD_TINT}
        blur={blur}
        live={live}
        swell={false}
        pull={false}
        optics={mergedOptics}
      />
      <span aria-hidden className="bk-glass-card__shadow" />
      {children}
    </div>
  );
}
