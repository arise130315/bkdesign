import type { SVGProps } from 'react';

export type IconName =
  | 'arrow-left'
  | 'arrow-right-tail'
  | 'caret-left'
  | 'caret-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'reset'
  | 'ask-ai'
  | 'select-all'
  | 'block-order'
  | 'drag-grip'
  | 'restore-default'
  | 'font-style'
  | 'minus'
  | 'palette'
  | 'locate'
  | 'select-similar'
  | 'layer-up'
  | 'layer-down'
  | 'trash-16'
  | 'size-w'
  | 'size-h'
  | 'layout-row'
  | 'layout-col'
  | 'gap-h'
  | 'gap-v'
  | 'font-aa'
  | 'align-left'
  | 'align-center'
  | 'align-right'
  | 'align-top'
  | 'align-middle'
  | 'align-bottom'
  | 'line-h'
  | 'tracking'
  | 'alpha'
  | 'radius'
  | 'radius-tl'
  | 'radius-tr'
  | 'radius-bl'
  | 'radius-br'
  | 'ratio-lock'
  | 'arrow-down-16'
  | 'plus-16'
  | 'close-16'
  | 'search-clear'
  | 'token-shape'
  | 'unlink'
  | 'blur'
  | 'stroke-w'
  | 'attach'
  | 'bell'
  | 'shield-check'
  | 'shield-alert'
  | 'briefing-checklist-16'
  | 'briefing-bell-16'
  | 'blocks'
  | 'check'
  | 'check-16'
  | 'check-circle-16'
  | 'chevron-down'
  | 'chevron-down-16'
  | 'chevron-left'
  | 'chevron-right'
  | 'close'
  | 'copy'
  | 'copy-16'
  | 'canvas-edit'
  | 'flow-canvas'
  | 'comment'
  | 'chat-16'
  | 'computer'
  | 'cloud'
  | 'cursor'
  | 'apple'
  | 'calendar'
  | 'mail'
  | 'contact'
  | 'note'
  | 'fit-width'
  | 'discord'
  | 'download'
  | 'download-app'
  | 'doc-outline'
  | 'feedback'
  | 'gear'
  | 'figma'
  | 'design-auto'
  | 'design-auto-compact'
  | 'design-none'
  | 'design-none-compact'
  | 'design-file-folder'
  | 'design-file-new-sketch'
  | 'design-file-paste'
  | 'design-file-upload'
  | 'design-file-drop'
  | 'library-create'
  | 'library-import'
  | 'skill-library'
  | 'draw'
  | 'edit'
  | 'external-link'
  | 'file-open-in-app'
  | 'file-reload'
  | 'file-folder-reveal'
  | 'eye'
  | 'eyedropper'
  | 'eye-off'
  | 'file'
  | 'file-code'
  | 'export-pdf'
  | 'export-image'
  | 'export-zip'
  | 'export-html'
  | 'copy-doc'
  | 'save-template'
  | 'folder'
  | 'folder-filled'
  | 'folder-open'
  | 'folder-plus'
  | 'folder-reveal'
  | 'template'
  | 'github'
  | 'github-filled'
  | 'grid'
  | 'hammer'
  | 'hero-submit'
  | 'help-circle'
  | 'history'
  | 'home'
  | 'home-filled'
  | 'image'
  | 'video'
  | 'audio'
  | 'checklist'
  | 'deploy'
  | 'import'
  | 'info'
  | 'info-16'
  | 'rescan-16'
  | 'kanban'
  | 'layers-filled'
  | 'languages'
  | 'lightning'
  | 'link'
  | 'magnifier'
  | 'integrations-filled'
  | 'mic'
  | 'minus'
  | 'more-dots-16'
  | 'more-horizontal'
  | 'orbit'
  | 'paint-bucket'
  | 'palette'
  | 'palette-filled'
  | 'pencil'
  | 'plus'
  | 'plus-simple'
  | 'plus-filled'
  | 'puzzle'
  | 'star'
  | 'play'
  | 'play-16'
  | 'present'
  | 'refresh'
  | 'reload'
  | 'search'
  | 'send'
  | 'settings'
  | 'share'
  | 'share-forward'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'sliders'
  | 'smartphone'
  | 'spinner'
  | 'sparkles'
  | 'regroup'
  | 'swap-16'
  | 'stop'
  | 'pause-16'
  | 'sun'
  | 'tablet'
  | 'moon'
  | 'sun-moon'
  | 'thumbs-down'
  | 'thumbs-up'
  | 'tweaks'
  | 'upload'
  | 'trash'
  | 'rename'
  | 'delete'
  | 'zoom-in'
  | 'zoom-out'
  | 'bk-check'
  | 'nav-general'
  | 'nav-model'
  | 'nav-memory'
  | 'nav-blink-mcp'
  | 'nav-external-mcp'
  | 'nav-connector'
  | 'back'
  | 'nav-media'
  | 'nav-cli'
  | 'nav-about';

interface Props extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number | string;
}

/**
 * Lightweight inline-SVG icon set tuned to the design system. Stroke-based
 * (Feather/Lucide style) so they pair cleanly with `currentColor` and adopt
 * the local text color. Use sparingly inside buttons that already have
 * accessible labels — set `aria-hidden` by default.
 */
export function Icon({ name, size = 14, strokeWidth = 1.6, ...rest }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
    ...rest,
  };
  switch (name) {
    case 'arrow-left':
      return (
        <svg {...common}>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
    case 'arrow-right-tail':
      // 尾横箭头(16 栅格,1.2 描边),澄清弹窗「下一步」按钮专用;currentColor 跟随按钮文字色
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1.2}>
          <path d="M1 7.5H15M10.2502 2.5L15 7.5L10.2502 12.5" />
        </svg>
      );
    case 'design-file-drop':
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1.2}>
          <path d="M12 11.5H4" />
          <path d="M12 4.5L8.00718 8.5H7.99262L4 4.5" />
        </svg>
      );
    case 'back':
      // 返回箭头(16 栅格,1 描边):比 caret-left 更长的细 chevron,设置二级面板顶栏返回
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M10.6231 1.78271L4.5038 7.63559C4.29801 7.83242 4.29792 8.16112 4.5036 8.35807L10.6231 14.2175" />
        </svg>
      );
    case 'caret-left':
      // 细 chevron 左(16 栅格,1.2 描边),翻页器「上一题」
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1.2}>
          <path d="M9.5 12L6 8.00718V7.99262L9.5 4" />
        </svg>
      );
    case 'caret-right':
      // 细 chevron 右(16 栅格,1.2 描边),翻页器「下一题」
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1.2}>
          <path d="M6.5 4L10 7.99282V8.00738L6.5 12" />
        </svg>
      );
    case 'arrow-up':
      return (
        <svg {...common}>
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      );
    case 'arrow-down':
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      );
    case 'reset':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case 'ask-ai':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M10.5 4.49997V9.29817C10.5 10.5142 11.4858 11.5 12.7018 11.5C13.1561 11.5 13.6141 11.3781 13.9603 11.0839C14.5323 10.5979 15 9.87119 15 7.99997C15 4.13398 11.866 0.999969 8 0.999969C4.13401 0.999969 1 4.13398 1 7.99997C1 11.866 4.13401 15 8 15C9.27501 15 10.4704 14.6591 11.5 14.0635"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M10.5 6.3411C9.96254 5.53275 9.04349 5 8 5C6.34315 5 5 6.34315 5 8C5 9.65685 6.34315 11 8 11C9.04349 11 9.96254 10.4672 10.5 9.6589"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'block-order':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 1.5V13.5M15 11L12.5 13.5L10 11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 7.5H7.5" strokeLinecap="round" />
          <path d="M1.5 12.5H7.5" strokeLinecap="round" />
          <path d="M1.5 2.5H7.5" strokeLinecap="round" />
        </svg>
      );
    case 'drag-grip':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M5.5 12.0001C6.32843 12.0001 7 12.6717 7 13.5001C7 14.3285 6.32843 15.0001 5.5 15.0001C4.67157 15.0001 4 14.3285 4 13.5001C4 12.6717 4.67157 12.0001 5.5 12.0001ZM10.5 12.0001C11.3284 12.0001 12 12.6717 12 13.5001C12 14.3285 11.3284 15.0001 10.5 15.0001C9.67157 15.0001 9 14.3285 9 13.5001C9 12.6717 9.67157 12.0001 10.5 12.0001ZM5.5 6.50012C6.32843 6.50012 7 7.17169 7 8.00012C7 8.82855 6.32843 9.50012 5.5 9.50012C4.67157 9.50012 4 8.82855 4 8.00012C4 7.17169 4.67157 6.50012 5.5 6.50012ZM10.5 6.50012C11.3284 6.50012 12 7.17169 12 8.00012C12 8.82855 11.3284 9.50012 10.5 9.50012C9.67157 9.50012 9 8.82855 9 8.00012C9 7.17169 9.67157 6.50012 10.5 6.50012ZM5.5 1.00012C6.32843 1.00012 7 1.67169 7 2.50012C7 3.32855 6.32843 4.00012 5.5 4.00012C4.67157 4.00012 4 3.32855 4 2.50012C4 1.67169 4.67157 1.00012 5.5 1.00012ZM10.5 1.00012C11.3284 1.00012 12 1.67169 12 2.50012C12 3.32855 11.3284 4.00012 10.5 4.00012C9.67157 4.00012 9 3.32855 9 2.50012C9 1.67169 9.67157 1.00012 10.5 1.00012Z" />
        </svg>
      );
    case 'restore-default':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.88938 5.25509C2.93778 2.9234 5.28088 1.2998 8.00319 1.2998C11.7035 1.2998 14.7032 4.2995 14.7032 7.9998C14.7032 11.7001 11.7035 14.6998 8.00319 14.6998C4.46865 14.6998 1.57336 11.9629 1.32104 8.49268" strokeLinecap="round" />
          <path d="M1.48218 1.5V5.49C1.48218 5.49552 1.48665 5.5 1.49218 5.5H5.48218" strokeLinecap="round" />
        </svg>
      );
    case 'select-all':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M13.0882 18.7185L10.6318 10.6475C10.6289 10.638 10.6379 10.629 10.6474 10.6319L18.7183 13.0883C18.7294 13.0917 18.7304 13.1069 18.7199 13.1116L14.8641 14.8643L13.1115 18.72C13.1068 18.7305 13.0915 18.7295 13.0882 18.7185Z" />
          <path d="M18.125 10.0001V3.75012C18.125 3.40494 17.8452 3.12512 17.5 3.12512H2.5C2.15482 3.12512 1.875 3.40494 1.875 3.75012V16.2501C1.875 16.5953 2.15482 16.8751 2.5 16.8751H10" />
        </svg>
      );
    case 'font-style':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M18.75 8.125L13.75 13.125" strokeWidth={1.25} strokeLinecap="round" />
          <path d="M18.75 11.875L15.625 15" strokeWidth={1.25} strokeLinecap="round" />
          <path d="M9.375 18.125H13.125C14.5057 18.125 15.625 17.0057 15.625 15.625C15.625 14.2443 14.5057 13.125 13.125 13.125C11.7443 13.125 10.625 14.2443 10.625 15.625V16.2491C10.625 16.2497 10.6248 16.2503 10.6245 16.2508L9.375 18.125Z" strokeWidth={1.25} strokeLinejoin="round" />
          <path d="M8.75 1.875L1.875 18.125" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M8.75 1.875L12.1875 10" strokeWidth={1.5} />
          <path d="M4.625 12H9.99998" strokeWidth={1.5} />
        </svg>
      );
    case 'minus':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M1.60156 7.59998H13.6016" strokeWidth={1.05} strokeLinecap="round" />
        </svg>
      );
    case 'locate':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <rect x="0.5" y="0.5" width="15" height="15" rx="7.5" />
          <rect x="4.5" y="4.5" width="7" height="7" rx="3.5" />
        </svg>
      );
    /* —— 编辑面板 v2 图标(Figma 340:5633 系,用户提供 svg;16 栅格 currentColor)—— */
    case 'select-similar':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 3C1.5 2.17157 2.17157 1.5 3 1.5H5C5.82843 1.5 6.5 2.17157 6.5 3V5C6.5 5.82843 5.82843 6.5 5 6.5H3C2.17157 6.5 1.5 5.82843 1.5 5L1.5 3Z" strokeLinejoin="round" />
          <path d="M11.375 1.5H11C10.1716 1.5 9.5 2.17157 9.5 3L9.5 3.375M12.625 1.5H13C13.8284 1.5 14.5 2.17157 14.5 3V3.375M9.5 4.625L9.5 5C9.5 5.82843 10.1716 6.5 11 6.5H11.375M14.5 4.625V5C14.5 5.82843 13.8284 6.5 13 6.5H12.625" strokeLinejoin="round" />
          <path d="M11.375 9.5H11C10.1716 9.5 9.5 10.1716 9.5 11L9.5 11.375M12.625 9.5H13C13.8284 9.5 14.5 10.1716 14.5 11V11.375M9.5 12.625L9.5 13C9.5 13.8284 10.1716 14.5 11 14.5H11.375M14.5 12.625V13C14.5 13.8284 13.8284 14.5 13 14.5H12.625" strokeLinejoin="round" />
          <path d="M3.375 9.5H3C2.17157 9.5 1.5 10.1716 1.5 11L1.5 11.375M4.625 9.5H5C5.82843 9.5 6.5 10.1716 6.5 11V11.375M1.5 12.625L1.5 13C1.5 13.8284 2.17157 14.5 3 14.5H3.375M6.5 12.625V13C6.5 13.8284 5.82843 14.5 5 14.5H4.625" strokeLinejoin="round" />
        </svg>
      );
    case 'layer-down':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M7.5 2V14M12.5 9.25024L7.5 14L2.5 9.25024" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'layer-up':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M7.5 14V2M2.5 6.74976L7.5 2L12.5 6.74976" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'trash-16':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M5.5 1.5H10.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4.5H14.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 4.5L4.3199 12.699C4.42214 13.7214 5.28247 14.5 6.30998 14.5H9.69002C10.7175 14.5 11.5779 13.7214 11.6801 12.699L12.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'size-w':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M2.47998 3.71606H3.58398L5.46798 10.9041H5.51598L7.47198 3.71606H8.53998L10.484 10.9041H10.532L12.416 3.71606H13.52L11.06 12.2841H9.96798L8.02398 5.14406H7.98798L6.03198 12.2841H4.93998L2.47998 3.71606Z" fill="currentColor" />
        </svg>
      );
    case 'size-h':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M4.53809 3.71606H5.52209V7.43606H10.4781V3.71606H11.4621V12.2841H10.4781V8.28806H5.52209V12.2841H4.53809V3.71606Z" fill="currentColor" />
        </svg>
      );
    case 'layout-row':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3.25 14.75C2.42157 14.75 1.75 14.0784 1.75 13.25L1.75 11.25C1.75 10.4216 2.42157 9.75 3.25 9.75L5.25 9.75C6.07843 9.75 6.75 10.4216 6.75 11.25L6.75 13.25C6.75 14.0784 6.07843 14.75 5.25 14.75L3.25 14.75Z" />
          <path d="M11.25 14.75C10.4216 14.75 9.75 14.0784 9.75 13.25L9.75 11.25C9.75 10.4216 10.4216 9.75 11.25 9.75L13.25 9.75C14.0784 9.75 14.75 10.4216 14.75 11.25L14.75 13.25C14.75 14.0784 14.0784 14.75 13.25 14.75L11.25 14.75Z" />
          <path d="M12.25 6.25L14.7429 3.75707C14.7468 3.75317 14.7468 3.74683 14.7429 3.74293L12.25 1.25M1.75 3.75L14.25 3.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'layout-col':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 3C1.5 2.17157 2.17157 1.5 3 1.5H5C5.82843 1.5 6.5 2.17157 6.5 3V5C6.5 5.82843 5.82843 6.5 5 6.5H3C2.17157 6.5 1.5 5.82843 1.5 5V3Z" />
          <path d="M1.5 11C1.5 10.1716 2.17157 9.5 3 9.5H5C5.82843 9.5 6.5 10.1716 6.5 11V13C6.5 13.8284 5.82843 14.5 5 14.5H3C2.17157 14.5 1.5 13.8284 1.5 13V11Z" />
          <path d="M10 12L12.4929 14.4929C12.4968 14.4968 12.5032 14.4968 12.5071 14.4929L15 12M12.5 1.5V14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'gap-h':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M4 3C4.55228 3 5 3.44772 5 4L5 12C5 12.5523 4.55229 13 4 13M11.9998 3C11.4475 3 10.9998 3.44772 10.9998 4L10.9998 12C10.9998 12.5523 11.4475 13 11.9998 13M7.99976 10L7.99976 6" strokeLinecap="round" />
        </svg>
      );
    case 'gap-v':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3 4.00024C3 4.55253 3.44772 5.00024 4 5.00024H12C12.5523 5.00024 13 4.55253 13 4.00024" strokeLinecap="round" />
          <path d="M3 12C3 11.4477 3.44772 11 4 11H12C12.5523 11 13 11.4477 13 12" strokeLinecap="round" />
          <path d="M6 8H10" strokeLinecap="round" />
        </svg>
      );
    case 'font-aa':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M4.44671 3.63208H5.58671L8.95871 12.2001H7.89071L6.97871 9.80008H3.04271L2.13071 12.2001H1.07471L4.44671 3.63208ZM3.35471 8.97208H6.66671L5.04671 4.68808H4.99871L3.35471 8.97208Z" fill="currentColor" />
          <path d="M12.4054 5.82808C13.2934 5.82808 13.9414 6.05608 14.3734 6.52408C14.7334 6.93208 14.9254 7.49608 14.9254 8.21608V12.2001H14.0254V11.1561C13.7854 11.4921 13.4614 11.7681 13.0774 11.9841C12.6214 12.2361 12.1054 12.3681 11.5294 12.3681C10.9054 12.3681 10.4134 12.2121 10.0414 11.9001C9.65743 11.5761 9.46543 11.1561 9.46543 10.6521C9.46543 9.94408 9.74143 9.41608 10.3174 9.05608C10.8214 8.72008 11.5414 8.54008 12.4774 8.52808L13.9654 8.50408V8.18008C13.9654 7.13608 13.4254 6.62008 12.3454 6.62008C11.8894 6.62008 11.5174 6.70408 11.2294 6.89608C10.9054 7.08808 10.7014 7.38808 10.6054 7.78408L9.65743 7.71208C9.78943 7.06408 10.1134 6.57208 10.6174 6.26008C11.0734 5.97208 11.6614 5.82808 12.4054 5.82808ZM13.9654 9.22408L12.5374 9.24808C11.1454 9.27208 10.4494 9.72808 10.4494 10.6281C10.4494 10.9161 10.5574 11.1441 10.7974 11.3361C11.0374 11.5161 11.3494 11.6121 11.7334 11.6121C12.3214 11.6121 12.8374 11.4201 13.2934 11.0361C13.7374 10.6641 13.9654 10.2321 13.9654 9.75208V9.22408Z" fill="currentColor" />
        </svg>
      );
    case 'align-left':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 2.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 7.5H7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 12.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'align-center':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 2.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 7.5H10.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 12.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'align-right':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 2.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 7.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 12.5H13.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'align-top':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3.5 7.5L7.49293 3.50707C7.49683 3.50317 7.50317 3.50317 7.50707 3.50707L11.5 7.5M7.5 4V13.5001" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 1.5H13.5" strokeLinecap="round" />
        </svg>
      );
    case 'align-middle':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 7.5H13.5" strokeLinecap="round" />
          <path d="M4.5 12.5L7.49293 9.50707C7.49683 9.50317 7.50317 9.50317 7.50707 9.50707L10.5 12.5M7.5 10V14.5001" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 2.50012L7.49293 5.49305C7.49683 5.49696 7.50317 5.49696 7.50707 5.49305L10.5 2.50012M7.5 5.00012V1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'align-bottom':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3.5 7.50012L7.49293 11.4931C7.49683 11.497 7.50317 11.497 7.50707 11.4931L11.5 7.50012M7.5 11.0001V1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 13.5H13.5" strokeLinecap="round" />
        </svg>
      );
    case 'line-h':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M13.5 2.50024H2.5M13.5 13.5002H2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 9.50024H10" />
          <path d="M5 11.5004L7.99081 4.52169C7.99427 4.51361 8.00573 4.51361 8.00919 4.52169L11 11.5004" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tracking':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M2.5 2.50024L2.5 13.5002M13.5 2.50024L13.5 13.5002" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 9.50024H10" />
          <path d="M5 11.5004L7.99081 4.52169C7.99427 4.51361 8.00573 4.51361 8.00919 4.52169L11 11.5004" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'alpha':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1 5C1 2.79086 2.79086 1 5 1H11C13.2091 1 15 2.79086 15 5V11C15 13.2091 13.2091 15 11 15H5C2.79086 15 1 13.2091 1 11V5Z" strokeLinecap="round" />
          <rect x="11" y="8" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
          <rect x="11" y="11" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
          <rect x="8" y="11" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
          <rect x="5" y="11" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
          <rect x="8" y="8" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
          <rect x="11" y="5" width="2" height="2" rx="1" fill="currentColor" stroke="none" opacity="0.66" />
        </svg>
      );
    case 'radius':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M5.25 1H4.5C2.567 1 1 2.567 1 4.5V5.25M10.75 1H11.5C13.433 1 15 2.567 15 4.5V5.25M15 10.75V11.5C15 13.433 13.433 15 11.5 15H10.75M5.25 15H4.5C2.567 15 1 13.433 1 11.5V10.75" strokeLinecap="round" />
        </svg>
      );
    case 'radius-tl':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M12.125 3.875H7.375C5.442 3.875 3.875 5.442 3.875 7.375V12.125" strokeLinecap="round" />
        </svg>
      );
    case 'radius-bl':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M12.125 12.125H7.375C5.442 12.125 3.875 10.558 3.875 8.625V3.875" strokeLinecap="round" />
        </svg>
      );
    case 'radius-tr':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3.875 3.875H8.625C10.558 3.875 12.125 5.442 12.125 7.375V12.125" strokeLinecap="round" />
        </svg>
      );
    case 'radius-br':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M12.125 3.875V8.625C12.125 10.558 10.558 12.125 8.625 12.125H3.875" strokeLinecap="round" />
        </svg>
      );
    /* ratio-lock/token-shape 按稿内矢量参数复刻(canvas_size/hexagon_shape,MD 未附);blur/stroke-w 稿无矢量,自绘语义形 */
    case 'ratio-lock':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V3.5C14.5 2.39543 13.6046 1.5 12.5 1.5Z" />
          <path d="M4.5 7.5V5.5C4.5 4.94772 4.94772 4.5 5.5 4.5H7.5" strokeLinecap="round" />
          <path d="M11.5 8.5V10.5C11.5 11.0523 11.0523 11.5 10.5 11.5H8.5" strokeLinecap="round" />
        </svg>
      );
    case 'plus-16':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M1.60156 7.59999H13.6016M7.60156 1.59999V13.6" strokeWidth={1.05} strokeLinecap="round" />
        </svg>
      );
    case 'close-16':
      // 与 plus-16 成对的 1.05 细线关闭叉(连接器卡「停止连接」态)。
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M3.5 3.5L12.5 12.5" strokeWidth={1.05} strokeLinecap="round" />
          <path d="M3.5 12.5L12.5 3.5" strokeWidth={1.05} strokeLinecap="round" />
        </svg>
      );
    case 'search-clear':
      // 填充圆 × 清除图标(搜索框专用,用户 2026-07-21 提供)。两色自带填充,
      // 不跟随 currentColor:35% 深灰圆 + 白 ×。
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path opacity="0.35" d="M14.75 8C14.75 11.7279 11.7279 14.75 8 14.75C4.27208 14.75 1.25 11.7279 1.25 8C1.25 4.27208 4.27208 1.25 8 1.25C11.7279 1.25 14.75 4.27208 14.75 8Z" fill="#333333" />
          <path fillRule="evenodd" clipRule="evenodd" d="M5.21448 6.24988C4.92851 5.96392 4.92851 5.50027 5.21448 5.2143C5.50045 4.92833 5.9641 4.92832 6.25007 5.21429L8 6.96417L9.74993 5.21429C10.0359 4.92832 10.4996 4.92833 10.7855 5.2143C11.0715 5.50027 11.0715 5.96392 10.7855 6.24988L9.0356 7.99976L10.7854 9.74954C11.0714 10.0355 11.0714 10.4992 10.7854 10.7851C10.4995 11.0711 10.0358 11.0711 9.74984 10.7851L8 9.03534L6.25016 10.7851C5.96419 11.0711 5.50054 11.0711 5.21456 10.7851C4.92859 10.4992 4.9286 10.0355 5.21457 9.74954L6.96439 7.99976L5.21448 6.24988Z" fill="white" />
        </svg>
      );
    case 'arrow-down-16':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M5 7L8.00007 10L11 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'token-shape':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path fillRule="evenodd" clipRule="evenodd" d="M14 5.60385C14 4.88771 13.6171 4.22623 12.9961 3.86956L8.99611 1.57212C8.37929 1.21785 7.62071 1.21785 7.00389 1.57212L3.00389 3.86956C2.3829 4.22623 2 4.88771 2 5.60385L2 10.3961C2 11.1123 2.3829 11.7738 3.00389 12.1304L7.00389 14.4279C7.62071 14.7822 8.37929 14.7822 8.99611 14.4279L12.9961 12.1304C13.6171 11.7738 14 11.1123 14 10.3961L14 5.60385Z" />
          <circle cx="8" cy="8" r="2.5" />
        </svg>
      );
    /* 断链(解除变量绑定):标准 link 拆两半,自绘 */
    case 'unlink':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M7 4.5L8.2 3.3a3 3 0 0 1 4.5 4.5L11.5 9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 11.5L7.8 12.7a3 3 0 0 1-4.5-4.5L4.5 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'blur':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <rect x="2.5" y="2.5" width="11" height="11" rx="3" strokeDasharray="2.6 2.2" />
        </svg>
      );
    case 'stroke-w':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden focusable="false" {...rest}>
          <path d="M2.5 4.25H13.5" strokeWidth={0.9} strokeLinecap="round" />
          <path d="M2.5 8H13.5" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M2.5 11.75H13.5" strokeWidth={2.1} strokeLinecap="round" />
        </svg>
      );
    case 'palette':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M5.75 7.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" fill="currentColor" />
          <path d="M8.75 4.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" fill="currentColor" />
          <path d="M12.25 6.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" fill="currentColor" />
          <path d="M11.75 10.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" fill="currentColor" />
          <path d="M1.54146 8C1.88211 11.0789 5.62902 11.0789 5.96967 11.0789C6.57474 11.0789 7.11575 10.9863 7.3322 11.4211C7.60473 11.9684 7.24106 12.6305 6.99157 13.1316C6.65092 13.8158 6.92337 14.5 8.01347 14.5C9.37609 14.5 14.1448 13.8158 14.4855 8C14.7399 3.65654 11.5881 1.5 8.01347 1.5C4.43883 1.5 1.08725 3.89474 1.54146 8Z" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    case 'attach':
      return (
        <svg {...common}>
          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case 'briefing-checklist-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M1.73633 2.28412L2.61158 3.06678C2.61565 3.07042 2.62188 3.07012 2.62559 3.06611L4.30452 1.25" strokeLinecap="round" />
          <path d="M1.73633 7.8432L2.61158 8.62586C2.61565 8.6295 2.62188 8.6292 2.62559 8.62519L4.30452 6.80908" strokeLinecap="round" />
          <path d="M1.73633 13.0578L2.61158 13.8405C2.61565 13.8441 2.62188 13.8438 2.62559 13.8398L4.30452 12.0237" strokeLinecap="round" />
          <path d="M6.5 2.5H14.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 7.5H14.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 12.5H14.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'briefing-bell-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M3.5 10L1.513 12.4838C1.50776 12.4903 1.51242 12.5 1.52081 12.5H14.4792C14.4876 12.5 14.4922 12.4903 14.487 12.4838L12.5 10V6.00003C12.5 3.51475 10.4853 1.50003 8 1.50003C5.51472 1.50003 3.5 3.51475 3.5 6.00003V10Z"
            stroke="currentColor"
            strokeWidth={1}
            strokeLinecap="round"
          />
          <path d="M8 15.5C8.82843 15.5 9.5 14.8285 9.5 14H6.5C6.5 14.8285 7.17157 15.5 8 15.5Z" fill="currentColor" />
        </svg>
      );
    case 'shield-check':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M7.60532 1.60764L3.60532 2.69855C2.95273 2.87653 2.5 3.46927 2.5 4.14569V7.84447C2.5 10.4292 4.03139 12.7682 6.40036 13.802L7.40008 14.2382C7.78261 14.4051 8.21739 14.4051 8.59992 14.2382L9.59964 13.802C11.9686 12.7682 13.5 10.4292 13.5 7.84447V4.14569C13.5 3.46927 13.0473 2.87653 12.3947 2.69855L8.39468 1.60764C8.13628 1.53717 7.86372 1.53717 7.60532 1.60764Z"
            stroke="currentColor"
          />
          <path
            d="M11 6L8.48727 9.09259C8.10002 9.5692 7.37868 9.58742 6.96786 9.13096L5.5 7.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'shield-alert':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          {/* 盾形轮廓与 shield-check 同一份资源,两态切换不跳形 */}
          <path
            d="M7.60532 1.60764L3.60532 2.69855C2.95273 2.87653 2.5 3.46927 2.5 4.14569V7.84447C2.5 10.4292 4.03139 12.7682 6.40036 13.802L7.40008 14.2382C7.78261 14.4051 8.21739 14.4051 8.59992 14.2382L9.59964 13.802C11.9686 12.7682 13.5 10.4292 13.5 7.84447V4.14569C13.5 3.46927 13.0473 2.87653 12.3947 2.69855L8.39468 1.60764C8.13628 1.53717 7.86372 1.53717 7.60532 1.60764Z"
            stroke="currentColor"
          />
          <path
            d="M8 4.9V8.1"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <circle cx="8" cy="10.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'blocks':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            opacity="0.9"
            d="M5.75 7.5C5.75 8.19036 5.19036 8.75 4.5 8.75C3.80964 8.75 3.25 8.19036 3.25 7.5C3.25 6.80964 3.80964 6.25 4.5 6.25C5.19036 6.25 5.75 6.80964 5.75 7.5Z"
            fill="currentColor"
          />
          <path
            opacity="0.9"
            d="M8.75 4.5C8.75 5.19036 8.19036 5.75 7.5 5.75C6.80964 5.75 6.25 5.19036 6.25 4.5C6.25 3.80964 6.80964 3.25 7.5 3.25C8.19036 3.25 8.75 3.80964 8.75 4.5Z"
            fill="currentColor"
          />
          <path
            opacity="0.9"
            d="M12.25 6.5C12.25 7.19036 11.6904 7.75 11 7.75C10.3096 7.75 9.75 7.19036 9.75 6.5C9.75 5.80964 10.3096 5.25 11 5.25C11.6904 5.25 12.25 5.80964 12.25 6.5Z"
            fill="currentColor"
          />
          <path
            opacity="0.9"
            d="M11.75 10.5C11.75 11.1904 11.1904 11.75 10.5 11.75C9.80964 11.75 9.25 11.1904 9.25 10.5C9.25 9.80964 9.80964 9.25 10.5 9.25C11.1904 9.25 11.75 9.80964 11.75 10.5Z"
            fill="currentColor"
          />
          <path
            opacity="0.9"
            d="M1.54146 8C1.88211 11.0789 5.62902 11.0789 5.96967 11.0789C6.57474 11.0789 7.11575 10.9863 7.3322 11.4211C7.60473 11.9684 7.24106 12.6305 6.99157 13.1316C6.65092 13.8158 6.92337 14.5 8.01347 14.5C9.37609 14.5 14.1448 13.8158 14.4855 8C14.7399 3.65654 11.5881 1.5 8.01347 1.5C4.43883 1.5 1.08725 3.89474 1.54146 8Z"
            stroke="currentColor"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case 'check-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M2.49998 7.87726L6.70085 12.6098C6.80073 12.7221 6.96647 12.742 7.08912 12.6616C7.10987 12.6481 7.12632 12.6291 7.14072 12.6089L14 3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'check-circle-16':
      // 双色图标:圆底走 currentColor(使用处配成功色),勾固定用反白。
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M14.75 7.99948C14.75 11.7274 11.7279 14.7495 8 14.7495C4.27208 14.7495 1.25 11.7274 1.25 7.99948C1.25 4.27156 4.27208 1.24948 8 1.24948C11.7279 1.24948 14.75 4.27156 14.75 7.99948Z"
            fill="currentColor"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path
            d="M5 8.24973L6.99293 10.2427C6.99683 10.2466 7.00317 10.2466 7.00707 10.2427L11.25 5.99973"
            stroke="var(--bk-color-text-white)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'chevron-down-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M4.25 6.5L8.00009 10L11.75 6.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chevron-left':
      return (
        <svg {...common}>
          <path d="m15 18-6-6 6-6" />
        </svg>
      );
    case 'chevron-right':
      return (
        <svg {...common}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      );
    case 'close':
      // Tighter X than the Lucide default (which uses coords 6→18 inside a
      // 24-unit viewBox, so the visible glyph is only 50% of the icon box).
      // Close buttons read as a small dot inside their container at typical
      // 14-18px icon sizes. Extending the strokes to 4→20 lifts the visible
      // extent to ~67% so the X feels balanced inside compact modal close
      // buttons (PluginMediaDetail / NewProjectModal / PreviewModal) without
      // overpowering chip-sized close icons (ChatComposer / SettingsDialog).
      return (
        <svg {...common}>
          <path d="M20 4 4 20" />
          <path d="m4 4 16 16" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'copy-16':
      // 复制(16 栅格,1px 描边),Blink MCP 命令块「复制命令」图标钮专用
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M9.5 4.5V3.5C9.5 2.39543 8.60457 1.5 7.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V9.5C1.5 10.6046 2.39543 11.5 3.5 11.5H6.5" />
          <path d="M10.1716 4.5H8.5C7.39543 4.5 6.5 5.39543 6.5 6.5V12.5C6.5 13.6046 7.39543 14.5 8.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V8.82843C14.5 8.29799 14.2893 7.78929 13.9142 7.41421L11.5858 5.08579C11.2107 4.71071 10.702 4.5 10.1716 4.5Z" />
          <path d="M10.5 4.5V7.5C10.5 8.05228 10.9477 8.5 11.5 8.5H14.5" />
        </svg>
      );
    case 'comment':
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'chat-16':
      // 聊天气泡(16 栅格,1px 描边),侧栏「主要聊天」入口专用;设计资源原色 #0D0D0D 改走 currentColor
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M15 7.50003C15 11.0899 11.866 14 8 14C7.30503 14 6.63371 13.906 6 13.7309L4.22634 14.6313C3.89372 14.8002 3.5 14.5585 3.5 14.1855V12.4791C1.97153 11.2868 1 9.49876 1 7.50003C1 3.91018 4.13401 1.00003 8 1.00003C11.866 1.00003 15 3.91018 15 7.50003Z" />
        </svg>
      );
    case 'flow-canvas':
      // 流程画布:左侧胶囊节点分叉连到右侧两块画板(16 栅格,1 描边),顶栏「流程画布」钮专用
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M5 9.5H3C2.17157 9.5 1.5 8.82843 1.5 8C1.5 7.17157 2.17157 6.5 3 6.5H5C5.82843 6.5 6.5 7.17157 6.5 8C6.5 8.82843 5.82843 9.5 5 9.5Z" />
          <path d="M4.5 6.5V4.5C4.5 3.94772 4.94772 3.5 5.5 3.5H9.5M4.5 9.5V11.5C4.5 12.0523 4.94772 12.5 5.5 12.5H9.5" />
          <path d="M13 1.5H11C10.1716 1.5 9.5 2.17157 9.5 3V4C9.5 4.82843 10.1716 5.5 11 5.5H13C13.8284 5.5 14.5 4.82843 14.5 4V3C14.5 2.17157 13.8284 1.5 13 1.5Z" />
          <path d="M13 10.5H11C10.1716 10.5 9.5 11.1716 9.5 12V13C9.5 13.8284 10.1716 14.5 11 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V12C14.5 11.1716 13.8284 10.5 13 10.5Z" />
        </svg>
      );
    case 'canvas-edit':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M9.32178 4L12.4289 7"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path
            d="M10.5239 2.76741L2.81421 9.81314C2.73234 9.88797 2.67767 9.98789 2.6588 10.0972L2.14287 13.086C2.10785 13.2889 2.2829 13.466 2.48616 13.4333L5.62358 12.9284C5.71938 12.913 5.80863 12.87 5.88043 12.8047L13.4379 5.93593C14.2933 5.1585 14.3135 3.81995 13.482 3.01708L13.2623 2.80496C12.5025 2.07143 11.3034 2.05499 10.5239 2.76741Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cloud':
      return <svg {...common}><path d="M7 18a5 5 0 0 1-1-9.9A6 6 0 0 1 17.7 7 5.5 5.5 0 0 1 18.5 18Z" /></svg>;
    case 'computer':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.55359 4.5C1.55359 3.39543 2.44902 2.5 3.55359 2.5H13.0179C14.1224 2.5 15.0179 3.39543 15.0179 4.5V9.5C15.0179 10.6046 14.1224 11.5 13.0179 11.5H3.55359C2.44902 11.5 1.55359 10.6046 1.55359 9.5V4.5Z"
            stroke="currentColor"
          />
          <path d="M5.69641 14.5H10.875" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'cursor':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M3.5 2.5L12.5 6.75L8.6 8.1L7.1 12.5L3.5 2.5Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M9 8.5L12.5 12" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'fit-width':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 4.5V3C1.5 2.17157 2.17157 1.5 3 1.5H4.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 1.5H13C13.8284 1.5 14.5 2.17157 14.5 3V4.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1.5 11.5V13C1.5 13.8284 2.17157 14.5 3 14.5H4.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 11.5V13C14.5 13.8284 13.8284 14.5 13 14.5H11.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 4.5H5.5C4.94772 4.5 4.5 4.94772 4.5 5.5V10.5C4.5 11.0523 4.94772 11.5 5.5 11.5H10.5C11.0523 11.5 11.5 11.0523 11.5 10.5V5.5C11.5 4.94772 11.0523 4.5 10.5 4.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'discord':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M8.52062 13.8458C7.48059 13.8458 6.63159 12.9014 6.63159 11.7446 6.63159 10.5879 7.45936 9.64331 8.52062 9.64331 9.57123 9.64331 10.4308 10.5879 10.4096 11.7446 10.4096 12.9014 9.57123 13.8458 8.52062 13.8458ZM15.4941 13.8458C14.454 13.8458 13.604 12.9014 13.604 11.7446 13.604 10.5879 14.4328 9.64331 15.4941 9.64331 16.5447 9.64331 17.4043 10.5879 17.3831 11.7446 17.3831 12.9014 16.5553 13.8458 15.4941 13.8458ZM10.1253 4.32296 9.81655 3.76001 9.18323 3.86556C7.71915 4.10958 6.32658 4.54677 5.02544 5.14604L4.79651 5.25148 4.65507 5.46009C2.0418 9.31441 1.3258 13.1087 1.68032 16.8362L1.71897 17.2425 2.04912 17.4824C3.78851 18.7465 5.47417 19.5189 7.12727 20.0257L7.91657 20.2676 9.03013 17.5506C10.9397 18.0226 13.0592 18.0228 14.969 17.5511L16.0757 20.2683 16.8668 20.0256C18.5173 19.5193 20.2137 18.7472 21.9466 17.4811L22.2726 17.243 22.3131 16.8414C22.7491 12.5213 21.616 8.75773 19.3547 5.45652L19.2128 5.24944 18.9846 5.14504C17.6767 4.54685 16.2852 4.10981 14.8309 3.86573L14.2132 3.76207 13.8987 4.30369C13.8112 4.45445 13.7215 4.62464 13.6364 4.79687 12.5441 4.6847 11.456 4.68446 10.3726 4.79652 10.2882 4.62736 10.2025 4.4638 10.1253 4.32296ZM6.71436 16.6102C6.91235 16.7243 7.11973 16.8358 7.32557 16.9381L6.8764 18.034C5.75585 17.6259 4.61837 17.0637 3.4476 16.2557 3.22313 13.1178 3.86092 9.951 6.01196 6.68626 6.90962 6.29123 7.8535 5.98279 8.83606 5.77295 8.89631 5.89831 8.95235 6.02066 8.99839 6.12917L9.27128 6.77238 9.96259 6.67098C11.3152 6.4726 12.6772 6.47234 14.0523 6.67124L14.7424 6.77106 15.0147 6.12917C15.0621 6.01743 15.1167 5.89547 15.1743 5.77322 16.1525 5.98326 17.098 6.29212 18.0029 6.68812 19.8781 9.50857 20.8241 12.6544 20.5486 16.2552 19.3837 17.0625 18.2422 17.6249 17.1193 18.0335L16.6735 16.939C16.8799 16.8365 17.0879 16.7246 17.2865 16.6102 17.7763 16.328 18.3039 15.976 18.6402 15.6397L17.3606 14.3602C17.1969 14.5239 16.837 14.7808 16.3831 15.0423 15.9388 15.2983 15.498 15.5052 15.2164 15.5983 13.2126 16.2608 10.7883 16.2608 8.78443 15.5983 8.50285 15.5052 8.06205 15.2983 7.61772 15.0423 7.16383 14.7808 6.80392 14.5239 6.64017 14.3602L5.36065 15.6397C5.6969 15.976 6.2245 16.328 6.71436 16.6102Z" />
        </svg>
      );
    case 'download':
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m7 10 5 5 5-5" />
          <path d="M12 15V3" />
        </svg>
      );
    case 'feedback':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M3.5 1.50003H12.5C13.6046 1.50003 14.5 2.39546 14.5 3.50003V10.5001C14.5 11.6046 13.6046 12.5 12.5 12.5001L4 12.5002L1.51625 14.4872C1.5097 14.4924 1.5 14.4877 1.5 14.4793V3.50003C1.5 2.39546 2.39543 1.50003 3.5 1.50003Z" stroke="currentColor" />
          <path d="M4.5 5.50003H11.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M4.5 8.50003H8.5" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'download-app':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M1.5 11.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V11.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M5 7.5L7.99293 10.4929C7.99683 10.4968 8.00317 10.4968 8.00707 10.4929L11 7.5M8 1.5V10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'gear':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M6.59069 2.44336C6.81836 1.87364 7.37005 1.5 7.98358 1.5H8.01684C8.63037 1.5 9.18205 1.87364 9.40973 2.44336L9.73921 3.26782C9.84929 3.54329 10.063 3.7617 10.3162 3.91617C10.5885 4.08222 10.9048 4.1727 11.2205 4.12718L12.1022 4.00003C12.7095 3.91244 13.309 4.20364 13.6156 4.7352L13.6335 4.76616C13.9397 5.29706 13.8922 5.96087 13.5134 6.44269L12.7906 7.362C12.6475 7.54405 12.5816 7.77316 12.5826 8.00473C12.5836 8.23318 12.6497 8.45872 12.7909 8.63833L13.5134 9.55734C13.8922 10.0392 13.9397 10.703 13.6335 11.2339L13.6156 11.2648C13.309 11.7964 12.7096 12.0876 12.1022 12L11.3325 11.889C10.9822 11.8385 10.6319 11.9426 10.3304 12.1279C10.0531 12.2985 9.81727 12.537 9.69646 12.8393L9.40979 13.5566C9.18211 14.1264 8.63043 14.5 8.0169 14.5H7.98364C7.37011 14.5 6.81842 14.1264 6.59074 13.5566L6.30411 12.8394C6.18329 12.5371 5.94742 12.2985 5.67008 12.128C5.36863 11.9426 5.01825 11.8385 4.66798 11.889L3.89828 12C3.29091 12.0876 2.69145 11.7964 2.38484 11.2649L2.36697 11.2339C2.06074 10.703 2.1083 10.0392 2.48709 9.55737L3.20957 8.63837C3.35076 8.45876 3.41699 8.23305 3.41798 8.0046C3.41898 7.77304 3.35293 7.54411 3.20982 7.36207L2.48705 6.4427C2.10827 5.96088 2.06071 5.29707 2.36694 4.76617L2.3848 4.73521C2.69141 4.20365 3.29088 3.91245 3.89824 4.00004L4.77998 4.1272C5.0956 4.17271 5.41194 4.08224 5.68418 3.91619C5.93743 3.76172 6.15111 3.54332 6.26119 3.26786L6.59069 2.44336Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M9.5 7.99988C9.5 8.82831 8.82843 9.49988 8 9.49988C7.17157 9.49988 6.5 8.82831 6.5 7.99988C6.5 7.17145 7.17157 6.49988 8 6.49988C8.82843 6.49988 9.5 7.17145 9.5 7.99988Z" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    case 'design-file-folder':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path fillRule="evenodd" clipRule="evenodd" d="M4.75001 29.1748C2.67894 29.1748 1.00001 27.4959 1.00001 25.4248V23.4717L1 4.72168C1 3.16838 2.2592 1.90918 3.8125 1.90918C5.6875 1.90918 7.5625 1.90918 9.4375 1.90918C10.046 1.90918 10.6382 2.10655 11.125 2.47168L13.375 4.15918C13.8618 4.5243 14.454 4.72168 15.0625 4.72168C19.4375 4.72168 23.8125 4.72168 28.1875 4.72168C29.7408 4.72168 31 5.98088 31 7.53418V24.1748V25.4248C31 27.4959 29.3211 29.1748 27.25 29.1748H4.75001Z" fill="url(#design-file-folder-top)" />
          <g filter="url(#design-file-folder-inner)">
            <path d="M4.12524 8.1582C4.12524 7.46785 4.68489 6.9082 5.37524 6.9082H26.6252C27.3156 6.9082 27.8752 7.46785 27.8752 8.1582V20.6582C27.8752 21.0034 27.5954 21.2832 27.2502 21.2832H4.75024C4.40507 21.2832 4.12524 21.0034 4.12524 20.6582V8.1582Z" fill="white" />
          </g>
          <path d="M1 13.7842C1 11.7131 2.67893 10.0342 4.75 10.0342H27.25C29.3211 10.0342 31 11.7131 31 13.7842V25.3467C31 27.4177 29.3211 29.0967 27.25 29.0967H4.75C2.67893 29.0967 1 27.4177 1 25.3467V13.7842Z" fill="url(#design-file-folder-front)" />
          <g filter="url(#design-file-folder-front-blur)">
            <path d="M4.12524 11.2842C4.12524 10.5938 4.68489 10.0342 5.37524 10.0342H26.6252C27.3156 10.0342 27.8752 10.5938 27.8752 11.2842V25.3467C27.8752 25.6919 27.5954 25.9717 27.2502 25.9717H4.75024C4.40507 25.9717 4.12524 25.6919 4.12524 25.3467V11.2842Z" fill="white" fillOpacity="0.15" />
          </g>
          <defs>
            <filter id="design-file-folder-inner" x="3.50024" y="6.2832" width="25" height="15" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
              <feOffset dx="-0.625" dy="-0.625" />
              <feGaussianBlur stdDeviation="0.3125" />
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.0927346 0 0 0 0 0.327299 0 0 0 0.07 0" />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
              <feOffset dx="0.625" dy="-0.625" />
              <feGaussianBlur stdDeviation="0.3125" />
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.0642293 0 0 0 0 0.550537 0 0 0 0.03 0" />
              <feBlend mode="normal" in2="effect1_innerShadow" result="effect2_innerShadow" />
            </filter>
            <filter id="design-file-folder-front-blur" x="1.62524" y="7.53418" width="28.75" height="20.9375" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="1.25" result="effect1_foregroundBlur" />
            </filter>
            <linearGradient id="design-file-folder-top" x1="16" y1="3.31543" x2="16" y2="29.0967" gradientUnits="userSpaceOnUse">
              <stop stopColor="#166AE7" />
              <stop offset="0.361686" stopColor="#0A66DD" />
              <stop offset="1" stopColor="#0665DB" />
            </linearGradient>
            <linearGradient id="design-file-folder-front" x1="16" y1="9.46515" x2="16.2189" y2="29.0972" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E9DFE" />
              <stop offset="0.994576" stopColor="#027CE5" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'design-file-new-sketch':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M5.99976 13.5H4.49976C3.39519 13.5 2.49976 12.6046 2.49976 11.5V3.5C2.49976 2.39543 3.39519 1.5 4.49976 1.5H12.4998C13.6043 1.5 14.4998 2.39543 14.4998 3.5V5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M12.1464 6.85355L7.64645 11.3536C7.55268 11.4473 7.5 11.5745 7.5 11.7071V13.4901C7.5 13.4956 7.50448 13.5001 7.51 13.5001H9.29289C9.4255 13.5001 9.55268 13.4474 9.64645 13.3537L14.1465 8.85355C14.3417 8.65829 14.3417 8.34171 14.1465 8.14645L12.8536 6.85355C12.6583 6.65829 12.3417 6.65829 12.1464 6.85355Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 13.5H14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'design-file-paste':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M7.5 13.5H3C2.17157 13.5 1.5 12.8284 1.5 12V4C1.5 3.17157 2.17157 2.5 3 2.5H4C4.27614 2.5 4.5 2.27614 4.5 2C4.5 1.72386 4.72386 1.5 5 1.5H8C8.27614 1.5 8.5 1.72386 8.5 2C8.5 2.27614 8.72386 2.5 9 2.5H10C10.8284 2.5 11.5 3.17157 11.5 4V6.5" stroke="currentColor" />
          <path d="M3.5 2.5V4C3.5 4.27614 3.72386 4.5 4 4.5H9C9.27614 4.5 9.5 4.27614 9.5 4V2.5" stroke="currentColor" />
          <path d="M13 6.5H9C8.17157 6.5 7.5 7.17157 7.5 8V13C7.5 13.8284 8.17157 14.5 9 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V8C14.5 7.17157 13.8284 6.5 13 6.5Z" stroke="currentColor" />
        </svg>
      );
    case 'design-file-upload':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M4.5 5.5L7.49293 2.50707C7.49683 2.50317 7.50317 2.50317 7.50707 2.50707L10.5 5.5M7.5 3V10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 10.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H11.5C12.6046 13.5 13.5 12.6046 13.5 11.5V10.5" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'library-create':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M9.00024 4.00005L12.0002 7.00005" strokeLinejoin="round" />
          <path
            d="M10.0868 2.83759L2.71713 9.8132C2.63804 9.88806 2.58555 9.9867 2.56765 10.0941L2.06905 13.0857C2.03521 13.2888 2.21124 13.4648 2.41429 13.431L5.42155 12.9297C5.51926 12.9135 5.60994 12.8685 5.68207 12.8006L12.999 5.9129C13.8206 5.13958 13.8402 3.84019 13.0424 3.0424L12.8759 2.8759C12.11 2.10997 10.8735 2.09299 10.0868 2.83759Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'library-import':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M4.5 5.5L7.49293 2.50707C7.49683 2.50317 7.50317 2.50317 7.50707 2.50707L10.5 5.5M7.5 3V10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1.5 10.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H11.5C12.6046 13.5 13.5 12.6046 13.5 11.5V10.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'draw':
      return (
        <svg {...common}>
          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
          <path d="m14.06 6.19 3.75 3.75" />
        </svg>
      );
    case 'edit':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M9.32178 4L12.4289 7"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path
            d="M10.5239 2.76741L2.81421 9.81314C2.73234 9.88797 2.67767 9.98789 2.6588 10.0972L2.14287 13.086C2.10785 13.2889 2.2829 13.466 2.48616 13.4333L5.62358 12.9284C5.71938 12.913 5.80863 12.87 5.88043 12.8047L13.4379 5.93593C14.2933 5.1585 14.3135 3.81995 13.482 3.01708L13.2623 2.80496C12.5025 2.07143 11.3034 2.05499 10.5239 2.76741Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'eyedropper':
      return (
        <svg {...common}>
          <path d="m2 22 1-1h3l9-9" />
          <path d="M3 21v-3l9-9" />
          <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
        </svg>
      );
    case 'eye':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1 7.99603C3.69231 1.53455 12.3077 1.53452 14.9998 7.99604"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1 7.99609C3.69231 14.4577 12.3077 14.4577 15 7.9961"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.1534 7.99613C10.1534 9.18566 9.18909 10.15 7.99955 10.15C6.81001 10.15 5.8457 9.18566 5.8457 7.99613C5.8457 6.8066 6.81001 5.84229 7.99955 5.84229C9.18909 5.84229 10.1534 6.8066 10.1534 7.99613Z"
            stroke="currentColor"
          />
        </svg>
      );
    case 'eye-off':
      return (
        <svg {...common}>
          <path d="m3 3 18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 4.2A9.9 9.9 0 0 1 12 4c6.5 0 10 8 10 8a17.8 17.8 0 0 1-2.1 3.1" />
          <path d="M6.1 6.1C3.5 7.9 2 12 2 12s3.5 8 10 8a9.9 9.9 0 0 0 4.2-.9" />
        </svg>
      );
    case 'external-link':
      return (
        <svg {...common}>
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      );
    case 'file-open-in-app':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M8.5 1.5H14.49C14.4955 1.5 14.5 1.50448 14.5 1.51V7.5"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path d="M14.5 1.5L6.5 9.5" stroke="currentColor" strokeLinecap="round" />
          <path
            d="M6 3.5H3.5C2.39543 3.5 1.5 4.39543 1.5 5.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H10.5C11.6046 14.5 12.5 13.6046 12.5 12.5V10"
            stroke="currentColor"
          />
        </svg>
      );
    case 'file-reload':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.88938 5.25509C2.93778 2.9234 5.28088 1.2998 8.00319 1.2998C11.7035 1.2998 14.7032 4.2995 14.7032 7.9998C14.7032 11.7001 11.7035 14.6998 8.00319 14.6998C4.46865 14.6998 1.57336 11.9629 1.32104 8.49268"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M1.48218 1.5V5.49C1.48218 5.49552 1.48665 5.5 1.49218 5.5H5.48218"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'file-folder-reveal':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M14.5 6.5V5C14.5 4.17157 13.8284 3.5 13 3.5H10.0262C9.68556 3.5 9.3551 3.38408 9.08913 3.1713L7.41087 1.8287C7.1449 1.61592 6.81444 1.5 6.47383 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H12.2874C12.9947 13.5 13.6059 13.0059 13.7541 12.3143L14.6112 8.31429C14.8113 7.38053 14.0995 6.5 13.1445 6.5H6.11605C5.45363 6.5 4.86965 6.9345 4.67931 7.56898L3.5 11.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'file':
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
      );
    case 'file-code':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M9.50011 2.5L6.50011 13.5"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M11.5 4L14.275 7.70001C14.4083 7.87779 14.4083 8.12224 14.275 8.30001L11.5 12"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 4L1.725 7.70001C1.59167 7.87779 1.59167 8.12224 1.725 8.30001L4.5 12"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'export-pdf':
      // 导出菜单「导出为 PDF」(16 栅格):外框 + PDF 的「P」字,三条统一 1 描边
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V3.5C14.5 2.39543 13.6046 1.5 12.5 1.5Z" stroke="currentColor" />
          <path d="M7.49968 8.42857H9.91238C10.789 8.42857 11.5 7.44671 11.5 6.49994C11.5 5.55317 10.789 4.49994 9.91238 4.49994H7.71132C7.57983 4.49994 7.47323 4.61507 7.47323 4.75708L7.47355 11.2428C7.47355 11.3848 7.36695 11.4999 7.23545 11.4999H6.5" stroke="currentColor" />
          <path d="M7.5 8.5H5.78376C5.07368 8.5 4.49805 9.17157 4.49805 10C4.49805 10.8284 5.07368 11.5 5.78376 11.5H6.99805" stroke="currentColor" />
        </svg>
      );
    case 'export-image':
      // 导出菜单「导出为图片」(16 栅格):画框 + 太阳 + 远山
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 13V3C1.5 2.17157 2.17157 1.5 3 1.5H13C13.8284 1.5 14.5 2.17157 14.5 3V13C14.5 13.8284 13.8284 14.5 13 14.5H3C2.17157 14.5 1.5 13.8284 1.5 13Z" stroke="currentColor" />
          <path d="M6.5 6C6.5 6.82843 5.82843 7.5 5 7.5C4.17157 7.5 3.5 6.82843 3.5 6C3.5 5.17157 4.17157 4.5 5 4.5C5.82843 4.5 6.5 5.17157 6.5 6Z" stroke="currentColor" />
          <path d="M10.1464 8.85354L4.5 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V12.5L10.8536 8.85354C10.6583 8.65828 10.3417 8.65828 10.1464 8.85354Z" stroke="currentColor" />
        </svg>
      );
    case 'export-zip':
      // 导出菜单「下载为 .zip」(16 栅格):文件夹 + 拉链齿 + 拉链头
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M5.67157 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H12.5C13.6046 13.5 14.5 12.6046 14.5 11.5V5.5C14.5 4.39543 13.6046 3.5 12.5 3.5H9.32843C8.79799 3.5 8.28929 3.28929 7.91421 2.91421L7.08579 2.08579C6.71071 1.71071 6.20201 1.5 5.67157 1.5Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M1.5 7.5H5.5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M1.5 9.5H5.5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M10.5 7.5H14.5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M10.5 9.5H14.5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M7.5 6.5H8.5C9.60457 6.5 10.5 7.39543 10.5 8.5C10.5 9.60457 9.60457 10.5 8.5 10.5H7.5C6.39543 10.5 5.5 9.60457 5.5 8.5C5.5 7.39543 6.39543 6.5 7.5 6.5Z" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    case 'export-html':
      // 导出菜单「导出为独立 HTML」(16 栅格):带折角文件 + < / > 尖括号
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M4.5 1.5H9.17157C9.70201 1.5 10.2107 1.71071 10.5858 2.08579L12.9142 4.41421C13.2893 4.78929 13.5 5.29799 13.5 5.82843V12.5C13.5 13.6046 12.6046 14.5 11.5 14.5H4.5C3.39543 14.5 2.5 13.6046 2.5 12.5V3.5C2.5 2.39543 3.39543 1.5 4.5 1.5Z" stroke="currentColor" />
          <path d="M8.5 6L7.5 11" stroke="currentColor" strokeLinecap="round" />
          <path d="M10 7L11.4929 8.49293C11.4968 8.49683 11.4968 8.50317 11.4929 8.50707L10 10" stroke="currentColor" strokeLinecap="round" />
          <path d="M6 7L4.50707 8.49293C4.50317 8.49683 4.50317 8.50317 4.50707 8.50707L6 10" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'copy-doc':
      // 导出菜单「复制为公众号富文本」「保存为模板」共用(16 栅格):两张叠放的文档
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M9.5 4.5V3.5C9.5 2.39543 8.60457 1.5 7.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V9.5C1.5 10.6046 2.39543 11.5 3.5 11.5H6.5" stroke="currentColor" />
          <path d="M10.1716 4.5H8.5C7.39543 4.5 6.5 5.39543 6.5 6.5V12.5C6.5 13.6046 7.39543 14.5 8.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V8.82843C14.5 8.29799 14.2893 7.78929 13.9142 7.41421L11.5858 5.08579C11.2107 4.71071 10.702 4.5 10.1716 4.5Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M10.5 4.5V7.5C10.5 8.05228 10.9477 8.5 11.5 8.5H14.5" stroke="currentColor" />
        </svg>
      );
    case 'save-template':
      // 导出菜单「保存为模板」(16 栅格):带折角文件 + 顶部标题线 + 底部书签
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 3.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V6.0285C14.5 5.49807 14.2893 4.98937 13.9142 4.6143L11.3858 2.0858C11.0107 1.71072 10.502 1.5 9.97156 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5Z" stroke="currentColor" />
          <path d="M5.5 5.5H8.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M5.5 14.4999L5.5 10.4999C5.5 9.94759 5.94772 9.49988 6.5 9.49988H9.5C10.0523 9.49988 10.5 9.94759 10.5 10.4999V14.4999" stroke="currentColor" />
        </svg>
      );
    case 'figma':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <rect x="2.7002" width="5.33438" height="5.33327" rx="2.66663" fill="url(#figma-p0)" />
          <path
            d="M2.7002 2.66663C2.7002 1.19389 3.89409 0 5.36683 0H8.03457V5.33327H5.36683C3.89409 5.33327 2.7002 4.13938 2.7002 2.66663Z"
            fill="url(#figma-p1)"
          />
          <rect
            width="5.33438"
            height="5.33327"
            rx="2.66663"
            transform="matrix(-1 0 0 1 13.3682 0)"
            fill="url(#figma-p2)"
          />
          <path
            d="M13.3682 2.66663C13.3682 1.19389 12.1743 0 10.7015 0H8.03379V5.33327H10.7015C12.1743 5.33327 13.3682 4.13938 13.3682 2.66663Z"
            fill="url(#figma-p3)"
          />
          <rect
            width="5.33438"
            height="5.33327"
            rx="2.66663"
            transform="matrix(-1 0 0 1 13.3682 5.33301)"
            fill="url(#figma-p4)"
          />
          <path
            d="M13.3682 7.99964C13.3682 6.5269 12.1737 5.33301 10.701 5.33301C9.22824 5.33301 8.03379 6.5269 8.03379 7.99964C8.03379 9.47238 9.22824 10.6663 10.701 10.6663C12.1737 10.6663 13.3682 9.47238 13.3682 7.99964Z"
            fill="url(#figma-p5)"
          />
          <rect x="2.7002" y="5.33301" width="5.33438" height="5.33327" rx="2.66663" fill="url(#figma-p6)" />
          <path
            d="M2.7002 7.99964C2.7002 6.5269 3.89409 5.33301 5.36683 5.33301H8.03457V10.6663H5.36683C3.89409 10.6663 2.7002 9.47238 2.7002 7.99964Z"
            fill="url(#figma-p7)"
          />
          <rect x="2.7002" y="10.6665" width="5.33438" height="5.33327" rx="2.66663" fill="url(#figma-p8)" />
          <path
            d="M2.7002 13.3331C2.7002 11.8604 3.89409 10.6665 5.36683 10.6665H8.03457V13.3326C8.03457 14.8056 6.84015 15.9998 5.36711 15.9998C3.89436 15.9998 2.7002 14.8059 2.7002 13.3331Z"
            fill="url(#figma-p9)"
          />
          <defs>
            <radialGradient
              id="figma-p0"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(2.66719 2.66663 -2.66719 2.66663 5.36738 2.66663)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF6342" />
              <stop offset="1" stopColor="#F34628" />
            </radialGradient>
            <radialGradient
              id="figma-p1"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(2.66719 2.66663 -2.66719 2.66663 5.36738 2.66663)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF6342" />
              <stop offset="1" stopColor="#F34628" />
            </radialGradient>
            <radialGradient
              id="figma-p2"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(2.53383 2.66663 -2.66719 2.5333 2.66719 2.66663)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF867C" />
              <stop offset="1" stopColor="#FF756C" />
            </radialGradient>
            <radialGradient
              id="figma-p3"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(-2.53383 2.66663 2.66719 2.5333 10.701 2.66663)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF867C" />
              <stop offset="1" stopColor="#FF756C" />
            </radialGradient>
            <radialGradient
              id="figma-p4"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(2.66719 2.66663) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#1FC3F6" />
              <stop offset="1" stopColor="#41CDFB" />
            </radialGradient>
            <radialGradient
              id="figma-p5"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(10.701 7.99964) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#1FC3F6" />
              <stop offset="1" stopColor="#41CDFB" />
            </radialGradient>
            <radialGradient
              id="figma-p6"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(5.36738 7.99964) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#AC64F7" />
              <stop offset="1" stopColor="#A155F2" />
            </radialGradient>
            <radialGradient
              id="figma-p7"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(5.36738 7.99964) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#AC64F7" />
              <stop offset="1" stopColor="#A155F2" />
            </radialGradient>
            <radialGradient
              id="figma-p8"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(5.36738 13.3331) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#00DD8C" />
              <stop offset="1" stopColor="#00C984" />
            </radialGradient>
            <radialGradient
              id="figma-p9"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(5.36738 13.3331) rotate(90) scale(2.66663 2.66719)"
            >
              <stop stopColor="#00DD8C" />
              <stop offset="1" stopColor="#00C984" />
            </radialGradient>
          </defs>
        </svg>
      );
    case 'folder-open':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 6.5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5.82461C5.93815 1.5 6.0483 1.53864 6.13696 1.60957L8.5 3.5H12.5C13.6046 3.5 14.5 4.39543 14.5 5.5V6.5M1.5 6.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H12.5C13.6046 13.5 14.5 12.6046 14.5 11.5V6.5M1.5 6.5H14.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'folder-plus':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M8.67539 3.5H12.5C13.6046 3.5 14.5 4.39543 14.5 5.5V11.5C14.5 12.6046 13.6046 13.5 12.5 13.5H3.5C2.39543 13.5 1.5 12.6046 1.5 11.5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5.82461C5.93815 1.5 6.0483 1.53864 6.13696 1.60957L8.36304 3.39043C8.4517 3.46136 8.56185 3.5 8.67539 3.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M5.5 8.5H10.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M8 11V6" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'folder-reveal':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M14.5 7.5V6C14.5 5.17157 13.8284 4.5 13 4.5H10.0262C9.68556 4.5 9.3551 4.38408 9.08913 4.1713L7.41087 2.8287C7.1449 2.61592 6.81444 2.5 6.47383 2.5H3.5C2.39543 2.5 1.5 3.39543 1.5 4.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H12.3288C13.0171 13.5 13.6171 13.0316 13.784 12.3638L14.534 9.3638C14.7707 8.41708 14.0547 7.5 13.0788 7.5H6.0395C5.41423 7.5 4.85455 7.88786 4.63501 8.47331L3.5 11.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'template':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M2.5 3.5C2.5 2.39543 3.39543 1.5 4.5 1.5H11.5C12.6046 1.5 13.5 2.39543 13.5 3.5V12.5C13.5 13.6046 12.6046 14.5 11.5 14.5H4.5C3.39543 14.5 2.5 13.6046 2.5 12.5V3.5Z"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path d="M5.5 4.5H10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 7.5H8.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'doc-outline':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M4.5 1.5H9.79289C9.9255 1.5 10.0527 1.55268 10.1464 1.64645L13.3536 4.85355C13.4473 4.94732 13.5 5.0745 13.5 5.20711V12.5C13.5 13.6046 12.6046 14.5 11.5 14.5H4.5C3.39543 14.5 2.5 13.6046 2.5 12.5V3.5C2.5 2.39543 3.39543 1.5 4.5 1.5Z"
            stroke="currentColor"
          />
          <path
            d="M9.5 1.5V5C9.5 5.27614 9.72386 5.5 10 5.5H13.5"
            stroke="currentColor"
          />
        </svg>
      );
    // Step-bar action glyphs (生成视频/音频、规划、部署) — user-supplied,
    // strokes mapped to currentColor so they inherit --text-muted + flip dark.
    case 'video':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M6.5 10.482V5.51804C6.5 5.51019 6.50864 5.5054 6.5153 5.50956L10.4864 7.99152C10.4927 7.99544 10.4927 8.00456 10.4864 8.00848L6.5153 10.4904C6.50864 10.4946 6.5 10.4898 6.5 10.482Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.5 3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V3.5Z" stroke="currentColor" />
        </svg>
      );
    case 'audio':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M4.5 13C4.5 13.8284 3.82843 14.5 3 14.5C2.17157 14.5 1.5 13.8284 1.5 13C1.5 12.1716 2.17157 11.5 3 11.5C3.82843 11.5 4.5 12.1716 4.5 13Z" stroke="currentColor" />
          <path d="M14.5 12C14.5 12.8284 13.8284 13.5 13 13.5C12.1716 13.5 11.5 12.8284 11.5 12C11.5 11.1716 12.1716 10.5 13 10.5C13.8284 10.5 14.5 11.1716 14.5 12Z" stroke="currentColor" />
          <path d="M4.5 13V4.30998C4.5 3.28247 5.27859 2.42214 6.30099 2.3199L12.301 1.7199C13.4784 1.60216 14.5 2.52673 14.5 3.70998V12" stroke="currentColor" strokeLinejoin="round" />
          <path d="M4.5 6.5L14.5 5.5" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    // 系统连接器(macOS 应用 / 计算机控制)16 栅格图标:apple 为品牌标实心,
    // 其余描边映射 currentColor,随文字色翻转。
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path
            d="M11.182 8.51c.011-1.234.673-2.365 1.744-2.98a3.63 3.63 0 0 0-2.86-1.545c-1.2-.126-2.364.718-2.976.718-.624 0-1.566-.706-2.58-.685A3.808 3.808 0 0 0 1.305 5.97c-1.386 2.4-.352 5.926.976 7.865.664.95 1.44 2.01 2.456 1.973 .994-.041 1.365-.633 2.565-.633 1.188 0 1.537.633 2.573.61 1.066-.018 1.738-.954 2.379-1.912a7.86 7.86 0 0 0 1.088-2.216 3.577 3.577 0 0 1-2.16-3.147ZM9.28 2.716A3.643 3.643 0 0 0 10.113.106a3.707 3.707 0 0 0-2.398 1.24 3.467 3.467 0 0 0-.855 2.513A3.065 3.065 0 0 0 9.28 2.716Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 2.5H3.5C2.39543 2.5 1.5 3.39543 1.5 4.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6046 14.5 12.5V4.5C14.5 3.39543 13.6046 2.5 12.5 2.5Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.5 6H14.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M5 1V3.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M11 1V3.5" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'mail':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M13 3H3C1.89543 3 1 3.89543 1 5V11C1 12.1046 1.89543 13 3 13H13C14.1046 13 15 12.1046 15 11V5C15 3.89543 14.1046 3 13 3Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.5 4.5L7.4453 8.46353C7.7812 8.68746 8.2188 8.68746 8.5547 8.46353L14.5 4.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'contact':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M8 7.5C9.51878 7.5 10.75 6.26878 10.75 4.75C10.75 3.23122 9.51878 2 8 2C6.48122 2 5.25 3.23122 5.25 4.75C5.25 6.26878 6.48122 7.5 8 7.5Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M2.5 14C2.9 11.3 5.2 9.5 8 9.5C10.8 9.5 13.1 11.3 13.5 14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'note':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 1.5H3.5C2.39543 1.5 1.5 2.39543 1.5 3.5V12.5C1.5 13.6046 2.39543 14.5 3.5 14.5H9.67157C10.202 14.5 10.7107 14.2893 11.0858 13.9142L13.9142 11.0858C14.2893 10.7107 14.5 10.202 14.5 9.67157V3.5C14.5 2.39543 13.6046 1.5 12.5 1.5Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M4.5 5.5H11.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M4.5 8.5H11.5" stroke="currentColor" strokeLinecap="round" />
          <path d="M10 14V11.5C10 10.9477 10.4477 10.5 11 10.5H14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'checklist':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M1.73633 2.28412L2.61158 3.06678C2.61565 3.07042 2.62188 3.07012 2.62559 3.06611L4.30452 1.25" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.73633 7.8432L2.61158 8.62586C2.61565 8.6295 2.62188 8.6292 2.62559 8.62519L4.30452 6.80908" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.73633 13.0578L2.61158 13.8405C2.61565 13.8441 2.62188 13.8438 2.62559 13.8398L4.30452 12.0237" stroke="currentColor" strokeLinecap="round" />
          <path d="M6.5 2.5H14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 7.5H14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 12.5H14.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'deploy':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M12.5 1.49997H3.5C2.39543 1.49997 1.5 2.3954 1.5 3.49997V12.5C1.5 13.6045 2.39543 14.5 3.5 14.5H12.5C13.6046 14.5 14.5 13.6045 14.5 12.5V3.49997C14.5 2.3954 13.6046 1.49997 12.5 1.49997Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M6.26062 5.17876L10.6824 7.55973C11.033 7.74852 11.033 8.25142 10.6824 8.4402L6.26062 10.8212C5.84386 11.0456 5.37754 10.619 5.564 10.184L6.41559 8.19693C6.46949 8.07115 6.46949 7.92878 6.41559 7.80301L5.564 5.81596C5.37754 5.3809 5.84386 4.95436 6.26062 5.17876Z" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    // 16-grid step-bar glyphs (lightning: Figma 159-8026; magnifier: the
    // user-specified 查看/读取 glyph) — strokes mapped to currentColor so
    // the bars inherit --text-muted and flip in dark mode.
    case 'lightning':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M3.43602 8.22369L5.27276 2.68523C5.40842 2.27614 5.79093 2 6.22192 2H9.56182C10.2587 2 10.7419 2.69492 10.4992 3.34819L9 7.38462H12.7546C13.2054 7.38462 13.426 7.93412 13.1004 8.2458L6.39398 14.6656C6.02128 15.0224 5.41803 14.6494 5.57059 14.1566L7 9.53846H4.38519C3.70327 9.53846 3.22137 8.87094 3.43602 8.22369Z"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'magnifier':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z"
            stroke="currentColor"
          />
          <path d="M11.5 11.5002L15 15.0002" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'design-auto':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <rect width="28" height="28" rx="8" fill="#0D0D0D" fillOpacity="0.06" />
          <path
            d="M11.75 13.5C11.75 14.1904 11.1904 14.75 10.5 14.75C9.80964 14.75 9.25 14.1904 9.25 13.5C9.25 12.8096 9.80964 12.25 10.5 12.25C11.1904 12.25 11.75 12.8096 11.75 13.5Z"
            fill="#BF5513"
          />
          <path
            d="M14.75 10.4999C14.75 11.1902 14.1904 11.7499 13.5 11.7499C12.8096 11.7499 12.25 11.1902 12.25 10.4999C12.25 9.80952 12.8096 9.24988 13.5 9.24988C14.1904 9.24988 14.75 9.80952 14.75 10.4999Z"
            fill="#333333"
          />
          <path
            d="M18.25 12.5C18.25 13.1904 17.6904 13.75 17 13.75C16.3096 13.75 15.75 13.1904 15.75 12.5C15.75 11.8096 16.3096 11.25 17 11.25C17.6904 11.25 18.25 11.8096 18.25 12.5Z"
            fill="#333333"
          />
          <path
            d="M17.75 16.5C17.75 17.1904 17.1904 17.75 16.5 17.75C15.8096 17.75 15.25 17.1904 15.25 16.5C15.25 15.8096 15.8096 15.25 16.5 15.25C17.1904 15.25 17.75 15.8096 17.75 16.5Z"
            fill="#333333"
          />
          <path
            d="M7.54146 14C7.88211 17.0789 11.629 17.0789 11.9697 17.0789C12.5747 17.0789 13.1157 16.9863 13.3322 17.4211C13.6047 17.9684 13.2411 18.6305 12.9916 19.1316C12.6509 19.8158 12.9234 20.5 14.0135 20.5C15.3761 20.5 20.1448 19.8158 20.4855 14C20.7399 9.65654 17.5881 7.5 14.0135 7.5C10.4388 7.5 7.08725 9.89474 7.54146 14Z"
            stroke="#333333"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'design-auto-compact':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M5.75 7.5C5.75 8.19036 5.19036 8.75 4.5 8.75C3.80964 8.75 3.25 8.19036 3.25 7.5C3.25 6.80964 3.80964 6.25 4.5 6.25C5.19036 6.25 5.75 6.80964 5.75 7.5Z"
            fill="#BF5513"
          />
          <path
            d="M8.75 4.49988C8.75 5.19023 8.19036 5.74988 7.5 5.74988C6.80964 5.74988 6.25 5.19023 6.25 4.49988C6.25 3.80952 6.80964 3.24988 7.5 3.24988C8.19036 3.24988 8.75 3.80952 8.75 4.49988Z"
            fill="#333333"
          />
          <path
            d="M12.25 6.5C12.25 7.19036 11.6904 7.75 11 7.75C10.3096 7.75 9.75 7.19036 9.75 6.5C9.75 5.80964 10.3096 5.25 11 5.25C11.6904 5.25 12.25 5.80964 12.25 6.5Z"
            fill="#333333"
          />
          <path
            d="M11.75 10.5C11.75 11.1904 11.1904 11.75 10.5 11.75C9.80964 11.75 9.25 11.1904 9.25 10.5C9.25 9.80964 9.80964 9.25 10.5 9.25C11.1904 9.25 11.75 9.80964 11.75 10.5Z"
            fill="#333333"
          />
          <path
            d="M1.54146 8C1.88211 11.0789 5.62902 11.0789 5.96967 11.0789C6.57474 11.0789 7.11575 10.9863 7.3322 11.4211C7.60473 11.9684 7.24106 12.6305 6.99157 13.1316C6.65092 13.8158 6.92337 14.5 8.01347 14.5C9.37609 14.5 14.1448 13.8158 14.4855 8C14.7399 3.65654 11.5881 1.5 8.01347 1.5C4.43883 1.5 1.08725 3.89474 1.54146 8Z"
            stroke="#333333"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'design-none':
      // 「不使用设计风格」:与 design-auto 同款 28×28 浅灰圆角底,内放圆+斜杠(禁用符)。
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden focusable="false" {...rest}>
          <rect width="28" height="28" rx="8" fill="#0D0D0D" fillOpacity="0.06" />
          <g transform="translate(6 6)">
            <path d="M13 3L3 13" stroke="#333333" />
            <path d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8Z" stroke="#333333" />
          </g>
        </svg>
      );
    case 'design-none-compact':
      // compact(顶部选中态):无底,纯圆+斜杠。
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M13 3L3 13" stroke="#333333" />
          <path d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8Z" stroke="#333333" />
        </svg>
      );
    case 'folder':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M4.5 1.5H8.79289C8.9255 1.5 9.05268 1.55268 9.14645 1.64645L13.3536 5.85355C13.4473 5.94732 13.5 6.0745 13.5 6.20711V12.5C13.5 13.6046 12.6046 14.5 11.5 14.5H4.5C3.39543 14.5 2.5 13.6046 2.5 12.5V3.5C2.5 2.39543 3.39543 1.5 4.5 1.5Z"
            stroke="currentColor"
          />
          <path
            d="M8.5 1.5V6C8.5 6.27614 8.72386 6.5 9 6.5H13.5"
            stroke="currentColor"
          />
        </svg>
      );
    case 'skill-library':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M3.43602 8.22369L5.27276 2.68523C5.40842 2.27614 5.79093 2 6.22192 2H9.56182C10.2587 2 10.7419 2.69492 10.4992 3.34819L9 7.38462H12.7546C13.2054 7.38462 13.426 7.93412 13.1004 8.2458L6.39398 14.6656C6.02128 15.0224 5.41803 14.6494 5.57059 14.1566L7 9.53846H4.38519C3.70327 9.53846 3.22137 8.87094 3.43602 8.22369Z"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'folder-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M2 4C2 3.44772 2.44772 3 3 3H10.4142L12.4142 5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21L3 21C2.45 21 2 20.55 2 20V4ZM10.5858 6L9.58579 5H4V7H9.58579L10.5858 6ZM4 9V19L20 19V7H12.4142L10.4142 9H4Z" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'github-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M5.88401 18.6533C5.58404 18.4526 5.32587 18.1975 5.0239 17.8369C4.91473 17.7065 4.47283 17.1524 4.55811 17.2583C4.09533 16.6833 3.80296 16.417 3.50156 16.3089C2.9817 16.1225 2.7114 15.5499 2.89784 15.0301C3.08428 14.5102 3.65685 14.2399 4.17672 14.4263C4.92936 14.6963 5.43847 15.1611 6.12425 16.0143C6.03025 15.8974 6.46364 16.441 6.55731 16.5529C6.74784 16.7804 6.88732 16.9182 6.99629 16.9911C7.20118 17.1283 7.58451 17.1874 8.14709 17.1311C8.17065 16.7489 8.24136 16.3783 8.34919 16.0358C5.38097 15.3104 3.70116 13.3952 3.70116 9.63971C3.70116 8.40085 4.0704 7.28393 4.75917 6.3478C4.5415 5.45392 4.57433 4.37284 5.06092 3.15636C5.1725 2.87739 5.40361 2.66338 5.69031 2.57352C5.77242 2.54973 5.81791 2.53915 5.89878 2.52673C6.70167 2.40343 7.83573 2.69705 9.31449 3.62336C10.181 3.41879 11.0885 3.315 12.0012 3.315C12.9129 3.315 13.8196 3.4186 14.6854 3.62277C16.1619 2.69 17.2986 2.39649 18.1072 2.52651C18.1919 2.54013 18.2645 2.55783 18.3249 2.57766C18.6059 2.66991 18.8316 2.88179 18.9414 3.15636C19.4279 4.37256 19.4608 5.45344 19.2433 6.3472C19.9342 7.28337 20.3012 8.39208 20.3012 9.63971C20.3012 13.3968 18.627 15.3048 15.6588 16.032C15.7837 16.447 15.8496 16.9105 15.8496 17.4121C15.8496 18.0765 15.8471 18.711 15.8424 19.4225C15.8412 19.6127 15.8397 19.8159 15.8375 20.1281C16.2129 20.2109 16.5229 20.5077 16.6031 20.9089C16.7114 21.4504 16.3602 21.9773 15.8186 22.0856C14.6794 22.3134 13.8353 21.5538 13.8353 20.5611C13.8353 20.4708 13.836 20.3417 13.8375 20.1145C13.8398 19.8015 13.8412 19.599 13.8425 19.4094C13.8471 18.7019 13.8496 18.0716 13.8496 17.4121C13.8496 16.7148 13.6664 16.2602 13.4237 16.051C12.7627 15.4812 13.0977 14.3973 13.965 14.2999C16.9314 13.9666 18.3012 12.8177 18.3012 9.63971C18.3012 8.68508 17.9893 7.89571 17.3881 7.23559C17.1301 6.95233 17.0567 6.54659 17.199 6.19087C17.3647 5.77663 17.4354 5.23384 17.2941 4.57702L17.2847 4.57968C16.7928 4.71886 16.1744 5.0198 15.4261 5.5285C15.182 5.69438 14.8772 5.74401 14.5932 5.66413C13.7729 5.43343 12.8913 5.315 12.0012 5.315C11.111 5.315 10.2294 5.43343 9.40916 5.66413C9.12662 5.74359 8.82344 5.69492 8.57997 5.53101C7.8274 5.02439 7.2056 4.72379 6.71079 4.58376C6.56735 5.23696 6.63814 5.77782 6.80336 6.19087C6.94565 6.54659 6.87219 6.95233 6.61423 7.23559C6.01715 7.8912 5.70116 8.69376 5.70116 9.63971C5.70116 12.8116 7.07225 13.9683 10.023 14.2999C10.8883 14.3971 11.2246 15.4769 10.5675 16.0482C10.3751 16.2156 10.1384 16.7802 10.1384 17.4121V20.5611C10.1384 21.5474 9.30356 22.2869 8.17878 22.09C7.63476 21.9948 7.27093 21.4766 7.36613 20.9326C7.43827 20.5204 7.75331 20.2116 8.13841 20.1276V19.1381C7.22829 19.1994 6.47656 19.0498 5.88401 18.6533Z" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'puzzle':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M7 5C7 2.79086 8.79086 1 11 1C13.2091 1 15 2.79086 15 5H18C18.5523 5 19 5.44772 19 6V9C21.2091 9 23 10.7909 23 13C23 15.2091 21.2091 17 19 17V20C19 20.5523 18.5523 21 18 21H4C3.44772 21 3 20.5523 3 20V6C3 5.44772 3.44772 5 4 5H7ZM11 3C9.89543 3 9 3.89543 9 5C9 5.23554 9.0403 5.45952 9.11355 5.66675C9.22172 5.97282 9.17461 6.31235 8.98718 6.57739C8.79974 6.84243 8.49532 7 8.17071 7H5V19H17V15.8293C17 15.5047 17.1576 15.2003 17.4226 15.0128C17.6877 14.8254 18.0272 14.7783 18.3332 14.8865C18.5405 14.9597 18.7645 15 19 15C20.1046 15 21 14.1046 21 13C21 11.8954 20.1046 11 19 11C18.7645 11 18.5405 11.0403 18.3332 11.1135C18.0272 11.2217 17.6877 11.1746 17.4226 10.9872C17.1576 10.7997 17 10.4953 17 10.1707V7H13.8293C13.5047 7 13.2003 6.84243 13.0128 6.57739C12.8254 6.31235 12.7783 5.97282 12.8865 5.66675C12.9597 5.45952 13 5.23555 13 5C13 3.89543 12.1046 3 11 3Z" />
        </svg>
      );
    case 'hammer':
      // Lucide-style hammer — a slanted head plus diagonal handle, used
      // to signal "tool / functionality" affordances. Pairs with the
      // entry topbar's Use everywhere chip where a chain link would
      // misleadingly read as a hyperlink instead of a callable tool.
      return (
        <svg {...common}>
          <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" />
          <path d="m18 15 4-4" />
          <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
        </svg>
      );
    case 'hero-submit':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M8 14V2M3 6.74976L8 2L13 6.74976" />
        </svg>
      );
    case 'help-circle':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'history':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M7.5 4.5V8.49C7.5 8.49552 7.50448 8.5 7.51 8.5H10.5"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M14.1136 5.25509C13.0652 2.9234 10.7221 1.2998 7.9998 1.2998C4.2995 1.2998 1.2998 4.2995 1.2998 7.9998C1.2998 11.7001 4.2995 14.6998 7.9998 14.6998C11.5343 14.6998 14.4296 11.9629 14.682 8.49268"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M14.4988 2.49976V5.48976C14.4988 5.49528 14.4943 5.49976 14.4888 5.49976H11.4988"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'home':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            opacity="0.9"
            d="M17.072 6.31266L11.1345 1.80016C10.464 1.29057 9.53599 1.29057 8.86547 1.80016L2.92797 6.31267C2.46144 6.66722 2.1875 7.2195 2.1875 7.80547V16.4417C2.1875 16.9925 2.63292 17.4396 3.18373 17.4417L6.80873 17.4554C7.36248 17.4575 7.8125 17.0091 7.8125 16.4554V13.7504C7.8125 12.5423 8.79188 11.5629 10 11.5629C11.2081 11.5629 12.1875 12.5423 12.1875 13.7504V16.4554C12.1875 17.0091 12.6375 17.4575 13.1913 17.4554L16.8163 17.4417C17.3671 17.4396 17.8125 16.9925 17.8125 16.4417V7.80547C17.8125 7.2195 17.5386 6.66722 17.072 6.31266Z"
            stroke="currentColor"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'home-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M19 21H5C4.44772 21 4 20.5523 4 20V11L1 11L11.3273 1.6115C11.7087 1.26475 12.2913 1.26475 12.6727 1.6115L23 11L20 11V20C20 20.5523 19.5523 21 19 21ZM6 19H18V9.15745L12 3.7029L6 9.15745V19ZM8 15H16V17H8V15Z" />
        </svg>
      );
    case 'image':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 13V3C1.5 2.17157 2.17157 1.5 3 1.5H13C13.8284 1.5 14.5 2.17157 14.5 3V13C14.5 13.8284 13.8284 14.5 13 14.5H3C2.17157 14.5 1.5 13.8284 1.5 13Z"
            stroke="currentColor"
          />
          <path
            d="M6.5 6C6.5 6.82843 5.82843 7.5 5 7.5C4.17157 7.5 3.5 6.82843 3.5 6C3.5 5.17157 4.17157 4.5 5 4.5C5.82843 4.5 6.5 5.17157 6.5 6Z"
            stroke="currentColor"
          />
          <path
            d="M10.1464 8.85355L4.5 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V12.5L10.8536 8.85355C10.6583 8.65829 10.3417 8.65829 10.1464 8.85355Z"
            stroke="currentColor"
          />
        </svg>
      );
    case 'import':
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m17 8-5-5-5 5" />
          <path d="M12 3v12" />
        </svg>
      );
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
    case 'info-16':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path
            d="M14.75 8C14.75 11.7279 11.7279 14.75 8 14.75C4.27208 14.75 1.25 11.7279 1.25 8C1.25 4.27208 4.27208 1.25 8 1.25C11.7279 1.25 14.75 4.27208 14.75 8Z"
            stroke="currentColor"
          />
          <path
            d="M7.19995 7.59961H7.99995C8.16564 7.59961 8.29995 7.73392 8.29995 7.89961V11.3996M7.19995 11.3996H9.29995"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M9 5C9 5.55228 8.55228 6 8 6C7.44772 6 7 5.55228 7 5C7 4.44772 7.44772 4 8 4C8.55228 4 9 4.44772 9 5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'rescan-16':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path
            d="M1.88938 5.25509C2.93778 2.9234 5.28088 1.2998 8.00319 1.2998C11.7035 1.2998 14.7032 4.2995 14.7032 7.9998C14.7032 11.7001 11.7035 14.6998 8.00319 14.6998C4.46865 14.6998 1.57336 11.9629 1.32104 8.49268"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M1.48218 1.5V5.49C1.48218 5.49552 1.48665 5.5 1.49218 5.5H5.48218"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'kanban':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            opacity="0.9"
            d="M18.75 10C18.75 14.8325 14.8325 18.75 10 18.75C5.16751 18.75 1.25 14.8325 1.25 10C1.25 5.16751 5.16751 1.25 10 1.25C14.8325 1.25 18.75 5.16751 18.75 10Z"
            stroke="currentColor"
            strokeWidth={1.2}
          />
          <path
            opacity="0.9"
            d="M9.375 5.625V10.615C9.375 10.6205 9.37948 10.625 9.385 10.625H13.125"
            stroke="currentColor"
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        </svg>
      );
    case 'layers-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M20.0833 15.1999L21.2854 15.9212C21.5221 16.0633 21.5989 16.3704 21.4569 16.6072C21.4146 16.6776 21.3557 16.7365 21.2854 16.7787L12.5144 22.0412C12.1977 22.2313 11.8021 22.2313 11.4854 22.0412L2.71451 16.7787C2.47772 16.6366 2.40093 16.3295 2.54301 16.0927C2.58523 16.0223 2.64413 15.9634 2.71451 15.9212L3.9166 15.1999L11.9999 20.0499L20.0833 15.1999ZM20.0833 10.4999L21.2854 11.2212C21.5221 11.3633 21.5989 11.6704 21.4569 11.9072C21.4146 11.9776 21.3557 12.0365 21.2854 12.0787L11.9999 17.6499L2.71451 12.0787C2.47772 11.9366 2.40093 11.6295 2.54301 11.3927C2.58523 11.3223 2.64413 11.2634 2.71451 11.2212L3.9166 10.4999L11.9999 15.3499L20.0833 10.4999ZM12.5144 1.30864L21.2854 6.5712C21.5221 6.71327 21.5989 7.0204 21.4569 7.25719C21.4146 7.32757 21.3557 7.38647 21.2854 7.42869L11.9999 12.9999L2.71451 7.42869C2.47772 7.28662 2.40093 6.97949 2.54301 6.7427C2.58523 6.67232 2.64413 6.61343 2.71451 6.5712L11.4854 1.30864C11.8021 1.11864 12.1977 1.11864 12.5144 1.30864ZM11.9999 3.33233L5.88723 6.99995L11.9999 10.6676L18.1126 6.99995L11.9999 3.33233Z" />
        </svg>
      );
    case 'languages':
      return (
        <svg {...common}>
          <path d="m5 8 6 6" />
          <path d="m4 14 6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="m22 22-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
      );
    case 'link':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            opacity="0.9"
            d="M6.875 5V3.875C6.875 2.77043 7.77043 1.875 8.875 1.875H16.125C17.2296 1.875 18.125 2.77043 18.125 3.875V11.125C18.125 12.2296 17.2296 13.125 16.125 13.125H8.875C7.77043 13.125 6.875 12.2296 6.875 11.125V8.75"
            stroke="currentColor"
            strokeWidth={1.2}
          />
          <path
            opacity="0.9"
            d="M13.125 15V16.125C13.125 17.2296 12.2296 18.125 11.125 18.125H3.875C2.77043 18.125 1.875 17.2296 1.875 16.125V8.875C1.875 7.77043 2.77043 6.875 3.875 6.875H11.125C12.2296 6.875 13.125 7.77043 13.125 8.875V11.25"
            stroke="currentColor"
            strokeWidth={1.2}
          />
        </svg>
      );
    case 'integrations-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M6.00723 7.29726C6.00242 7.19876 5.99998 7.09965 5.99998 7C5.99998 3.68629 8.68627 1 12 1C13.3496 1 14.5977 1.44677 15.6006 2.20007L14.3994 3.7992C13.731 3.29712 12.9016 3 12 3C11.7239 3 11.4542 3.02798 11.1938 3.08127C9.37112 3.45426 8 5.06701 8 7C8 9.03308 9.51679 10.7119 11.4805 10.9666C12.5039 9.55847 14.055 8.70883 15.696 8.53306C16.3796 8.45983 17.0792 8.50382 17.7635 8.67248C18.3006 8.80481 18.828 9.01404 19.33 9.3039C22.1998 10.9608 23.183 14.6303 21.5262 17.5C19.8693 20.3698 16.1998 21.3531 13.33 19.6962C12.828 19.4064 12.3832 19.0543 12 18.6554C11.6169 19.0543 11.172 19.4064 10.6699 19.6963C7.80019 21.3531 4.13065 20.3699 2.47379 17.5001C0.81694 14.6304 1.80019 10.9608 4.66995 9.30397C5.17193 9.01416 5.69919 8.80494 6.23623 8.67261C6.11278 8.24646 6.03531 7.80079 6.00955 7.3413L6.00723 7.29726ZM7.14979 10.5328C6.64359 10.5989 6.14138 10.7638 5.66995 11.036C3.75678 12.1406 3.10128 14.587 4.20585 16.5001C5.31042 18.4133 7.75678 19.0688 9.66995 17.9642C10.3021 17.5993 10.7949 17.09 11.1337 16.5024C11.7429 15.4457 11.8532 14.1391 11.3649 12.9669C10.9807 12.9264 10.6072 12.8497 10.2481 12.7402C10.2028 12.7264 10.1577 12.712 10.1128 12.6972C8.91238 12.2997 7.87997 11.5335 7.14979 10.5328ZM13.1543 16.9343C13.4647 17.3396 13.8586 17.692 14.33 17.9642C16.2432 19.0687 18.6895 18.4132 19.7941 16.5C20.2936 15.635 20.4332 14.6609 20.2593 13.7511C20.0488 12.6488 19.3781 11.6409 18.33 11.0357C17.6978 10.6708 17.0104 10.4986 16.3322 10.499C15.1125 10.4998 13.9259 11.0576 13.1548 12.0666C13.2661 12.3165 13.3588 12.5707 13.4336 12.8277C13.4774 12.9785 13.5151 13.1302 13.5467 13.2825C13.5602 13.3478 13.5726 13.4131 13.5839 13.4786C13.7871 14.6567 13.6297 15.8611 13.1543 16.9343ZM18.5774 7C18.866 7.33402 19.106 7.71371 19.2866 8.12811L19.5331 8.69379C19.7136 9.10792 20.2864 9.10792 20.4668 8.69379L20.7134 8.12811C21.1529 7.11947 21.9445 6.31641 22.9323 5.87708L23.67 5.53922C24.0808 5.35653 24.0808 4.75881 23.67 4.57612L22.9748 4.25714C21.9616 3.80651 21.1558 2.97373 20.7238 1.93083L20.4706 1.31953C20.2942 0.893489 19.7058 0.893489 19.5293 1.31953L19.2761 1.93083C19.1965 2.12319 19.1041 2.3084 19 2.48538C18.5399 3.26793 17.8515 3.88963 17.0252 4.25714L16.308 4.57612C15.8973 4.75881 15.8973 5.35653 16.308 5.53922L17.0677 5.87708C17.6496 6.13591 18.1635 6.521 18.5774 7Z" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...common}>
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
          <path d="M12 18v3" />
        </svg>
      );
    case 'more-dots-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M9.25 8C9.25 8.69036 8.69036 9.25 8 9.25C7.30964 9.25 6.75 8.69036 6.75 8C6.75 7.30964 7.30964 6.75 8 6.75C8.69036 6.75 9.25 7.30964 9.25 8Z" fill="currentColor" />
          <path d="M14.75 8C14.75 8.69036 14.1904 9.25 13.5 9.25C12.8096 9.25 12.25 8.69036 12.25 8C12.25 7.30964 12.8096 6.75 13.5 6.75C14.1904 6.75 14.75 7.30964 14.75 8Z" fill="currentColor" />
          <path d="M3.75 8C3.75 8.69036 3.19036 9.25 2.5 9.25C1.80964 9.25 1.25 8.69036 1.25 8C1.25 7.30964 1.80964 6.75 2.5 6.75C3.19036 6.75 3.75 7.30964 3.75 8Z" fill="currentColor" />
        </svg>
      );
    case 'more-horizontal':
      return (
        <svg {...common}>
          <circle cx="5" cy="12" r="1.4" />
          <circle cx="12" cy="12" r="1.4" />
          <circle cx="19" cy="12" r="1.4" />
        </svg>
      );
    case 'orbit':
      // Tilted elliptical orbit + central body + a small satellite riding the
      // path. Reads unmistakably as "orbit/automation" rather than the
      // generic refresh loop, and the rotated ellipse keeps the silhouette
      // distinct from `refresh` and `reload` at small sizes.
      return (
        <svg {...common}>
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            transform="rotate(-25 12 12)"
          />
          <circle cx="12" cy="12" r="2.25" fill="currentColor" stroke="none" />
          <circle cx="16" cy="6.8" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'paint-bucket':
      return (
        <svg {...common}>
          <path d="M11 7 6 2m12.992 10H2.041m19.104 6.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595M8.5 4.5l2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" />
        </svg>
      );
    case 'palette-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 2C17.5222 2 22 5.97778 22 10.8889C22 13.9556 19.5111 16.4444 16.4444 16.4444H14.4778C13.5556 16.4444 12.8111 17.1889 12.8111 18.1111C12.8111 18.5333 12.9778 18.9222 13.2333 19.2111C13.5 19.5111 13.6667 19.9 13.6667 20.3333C13.6667 21.2556 12.9 22 12 22C6.47778 22 2 17.5222 2 12C2 6.47778 6.47778 2 12 2ZM10.8111 18.1111C10.8111 16.0843 12.451 14.4444 14.4778 14.4444H16.4444C18.4065 14.4444 20 12.851 20 10.8889C20 7.1392 16.4677 4 12 4C7.58235 4 4 7.58235 4 12C4 16.19 7.2226 19.6285 11.324 19.9718C10.9948 19.4168 10.8111 18.7761 10.8111 18.1111ZM7.5 12C6.67157 12 6 11.3284 6 10.5C6 9.67157 6.67157 9 7.5 9C8.32843 9 9 9.67157 9 10.5C9 11.3284 8.32843 12 7.5 12ZM16.5 12C15.6716 12 15 11.3284 15 10.5C15 9.67157 15.6716 9 16.5 9C17.3284 9 18 9.67157 18 10.5C18 11.3284 17.3284 12 16.5 12ZM12 9C11.1716 9 10.5 8.32843 10.5 7.5C10.5 6.67157 11.1716 6 12 6C12.8284 6 13.5 6.67157 13.5 7.5C13.5 8.32843 12.8284 9 12 9Z" />
        </svg>
      );
    case 'pencil':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M9.00034 4.00003L12.0003 7.00003"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <path
            d="M10.0868 2.83759L2.71713 9.8132C2.63804 9.88806 2.58555 9.9867 2.56765 10.0941L2.06905 13.0857C2.03521 13.2888 2.21124 13.4648 2.41429 13.431L5.42155 12.9297C5.51926 12.9135 5.60994 12.8685 5.68207 12.8006L12.999 5.9129C13.8206 5.13958 13.8402 3.84019 13.0424 3.0424L12.8759 2.8759C12.11 2.10997 10.8735 2.09299 10.0868 2.83759Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'plus':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M8 14C11.866 14 15 11.0899 15 7.5C15 3.91015 11.866 1 8 1C4.13401 1 1 3.91015 1 7.5C1 9.49873 1.97153 11.2868 3.5 12.4791V14.9896C3.5 14.9943 3.50504 14.9974 3.5093 14.9953L6 13.7308C6.63371 13.906 7.30503 14 8 14Z"
            stroke="currentColor"
          />
          <path
            d="M5.5 7.63965H10.5"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M8 9.99951L8 4.99951"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'plus-simple':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.60156 7.60001H13.6016M7.60156 1.60001V13.6"
            stroke="currentColor"
            strokeWidth={1.05}
            strokeLinecap="round"
          />
        </svg>
      );
    case 'plus-filled':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
        </svg>
      );
    case 'play':
      return (
        <svg {...common}>
          <path d="M6 4v16l14-8z" />
        </svg>
      );
    case 'play-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M3.5 12.3155V3.68454C3.5 2.92548 4.31248 2.44317 4.97885 2.80665L12.8905 7.1221C13.5854 7.50112 13.5854 8.49888 12.8905 8.8779L4.97885 13.1934C4.31248 13.5568 3.5 13.0745 3.5 12.3155Z"
            stroke="currentColor"
            strokeWidth={1}
            strokeLinecap="round"
          />
        </svg>
      );
    case 'present':
      return (
        <svg {...common}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      );
    case 'refresh':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 0 1 15.9-5.7L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-15.9 5.7L3 16" />
          <path d="M3 21v-5h5" />
        </svg>
      );
    case 'reload':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M7.5 4.5V8.49C7.5 8.49552 7.50448 8.5 7.51 8.5H10.5"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M14.1136 5.25509C13.0652 2.9234 10.7221 1.2998 7.9998 1.2998C4.2995 1.2998 1.2998 4.2995 1.2998 7.9998C1.2998 11.7001 4.2995 14.6998 7.9998 14.6998C11.5343 14.6998 14.4296 11.9629 14.682 8.49268"
            stroke="currentColor"
            strokeLinecap="round"
          />
          <path
            d="M14.4988 2.49976V5.48976C14.4988 5.49528 14.4943 5.49976 14.4888 5.49976H11.4988"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'search':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path d="M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" />
          <path d="M11.5 11.5002L15 15.0002" />
        </svg>
      );
    case 'send':
      return (
        <svg {...common}>
          <path d="M22 2 11 13" />
          <path d="m22 2-7 20-4-9-9-4z" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 0 1-2.82 2.83l-.06-.07a1.7 1.7 0 0 0-1.88-.33 1.7 1.7 0 0 0-1.04 1.56V21a2 2 0 0 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.82l.07-.06a1.7 1.7 0 0 0 .33-1.88 1.7 1.7 0 0 0-1.56-1.04H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.56-1.04 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.07A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.04-1.56V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1.04 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.07.06a1.7 1.7 0 0 0-.33 1.87V9a1.7 1.7 0 0 0 1.56 1.04H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.56 1.04Z" />
        </svg>
      );
    case 'share':
      return (
        <svg {...common}>
          <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
          <path d="m16 6-4-4-4 4" />
          <path d="M12 2v13" />
        </svg>
      );
    case 'share-forward':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M2.5 7.49999C3.66667 5.83332 7.7 2.69998 14.5 3.49999"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1.5 9.5V11.5C1.5 12.6046 2.39543 13.5 3.5 13.5H12.5C13.6046 13.5 14.5 12.6046 14.5 11.5V9.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 6L14.4929 3.50703C14.4968 3.50313 14.4968 3.4968 14.4929 3.49289L12 1"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'sidebar-left':
      // Figma 设计稿「sidebar_left」16 栅格:圆角外框 + 左侧竖线,
      // 垂直居中于 16×16 框(y: 2..14, 中心 8.0),用于全局侧边栏(左侧)的展开/收起按钮。
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 4C1.5 2.89543 2.39543 2 3.5 2H12.5C13.6046 2 14.5 2.89543 14.5 4V12C14.5 13.1046 13.6046 14 12.5 14H3.5C2.39543 14 1.5 13.1046 1.5 12V4Z"
            stroke="currentColor"
          />
          <path d="M5.5 2V14" stroke="currentColor" />
        </svg>
      );
    case 'sidebar-right':
      // sidebar-left 的镜像:圆角外框 + 右侧竖线,垂直居中于 16×16 框(y: 2..14, 中心 8.0),
      // 用于项目页预览面板(右侧)的展开/收起按钮。色值走 currentColor(令牌随主题翻转)。
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 4C1.5 2.89543 2.39543 2 3.5 2H12.5C13.6046 2 14.5 2.89543 14.5 4V12C14.5 13.1046 13.6046 14 12.5 14H3.5C2.39543 14 1.5 13.1046 1.5 12V4Z"
            stroke="currentColor"
          />
          <path d="M9.5 2V14" stroke="currentColor" />
        </svg>
      );
    case 'sliders':
      return (
        <svg {...common}>
          <path d="M4 21v-7" />
          <path d="M4 10V3" />
          <path d="M12 21v-9" />
          <path d="M12 8V3" />
          <path d="M20 21v-5" />
          <path d="M20 12V3" />
          <path d="M1 14h6" />
          <path d="M9 8h6" />
          <path d="M17 16h6" />
        </svg>
      );
    case 'spinner':
      return (
        <svg {...common} className={`icon-spin ${rest.className ?? ''}`.trim()}>
          <path d="M21 12a9 9 0 1 1-6.22-8.56" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
          <path d="M19 14v3" />
          <path d="M19 21v-1" />
          <path d="M22 17h-3" />
          <path d="M16 17h-1" />
        </svg>
      );
    case 'regroup':
      // 流程画布「重新分组」:四角星描边 + 左上小星实心,16 栅格(用户 2026-09-13 定稿,#0D0D0D 换成 currentColor)
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path
            d="M10.0886 6.6253C10.4346 7.12894 10.87 7.56517 11.3739 7.91105C12.1498 8.44371 13.1178 8.70312 14 8.99706C14 8.99706 12.1571 9.55398 11.3759 10.0901C10.8716 10.4363 10.4348 10.8726 10.0886 11.3769C9.69788 11.9461 9.46635 12.6309 9.00373 14C9.00373 14 8.44937 12.1553 7.91268 11.3738C7.56646 10.8697 7.12965 10.4341 6.62533 10.088C6.05575 9.69725 5.37017 9.46531 4 9.00264C4 9.00264 5.84379 8.44623 6.62533 7.91002C7.12973 7.5639 7.56643 7.12742 7.91268 6.62324C8.34111 5.9992 8.99885 4 8.99885 4L9.00088 4.0012C9.38774 4.87128 9.53946 5.82589 10.0886 6.6253Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 1C3.58821 1 3.66236 1.06578 3.68281 1.15159C3.77213 1.52625 3.82562 1.73318 3.9082 1.91602C4.14383 2.43734 4.56176 2.85504 5.08301 3.09082C5.26559 3.17339 5.47246 3.22675 5.84644 3.31595C5.93285 3.33656 6 3.41117 6 3.5C6 3.58824 5.93322 3.66237 5.8474 3.68288C5.47271 3.77241 5.26578 3.82653 5.08301 3.90918C4.56176 4.14496 4.14383 4.56266 3.9082 5.08398C3.82569 5.26666 3.77205 5.47335 3.68284 5.84739C3.66236 5.93322 3.58824 6 3.5 6C3.41117 6 3.33657 5.93284 3.31599 5.84643C3.22711 5.4731 3.17423 5.26647 3.0918 5.08398C2.85617 4.56266 2.43823 4.14496 1.91699 3.90918C1.73407 3.82646 1.52688 3.77249 1.15158 3.68286C1.06578 3.66237 1 3.58821 1 3.5C1 3.4112 1.06616 3.33656 1.15253 3.31597C1.52714 3.22667 1.73425 3.17346 1.91699 3.09082C2.43824 2.85504 2.85617 2.43734 3.0918 1.91602C3.1743 1.73337 3.22703 1.5265 3.31601 1.15254C3.33657 1.06616 3.41121 1 3.5 1Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'swap-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M11.501 8.49942L14.4939 11.4923C14.4978 11.4963 14.4978 11.5026 14.4939 11.5065L11.501 14.4994M14.001 11.4994L1.50098 11.4994"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.50098 1.49942L1.50805 4.49235C1.50414 4.49625 1.50414 4.50259 1.50805 4.50649L4.50098 7.49942M14.501 4.49942L2.00098 4.49942"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    case 'stop':
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
        </svg>
      );
    case 'pause-16':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M2.5 11.5V4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H11.5C12.6046 2.5 13.5 3.39543 13.5 4.5V11.5C13.5 12.6046 12.6046 13.5 11.5 13.5H4.5C3.39543 13.5 2.5 12.6046 2.5 11.5Z"
            stroke="currentColor"
            strokeWidth={1}
            strokeLinecap="round"
          />
        </svg>
      );
    case 'smartphone':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M3.5 3.5C3.5 2.39543 4.39543 1.5 5.5 1.5H10.5C11.6046 1.5 12.5 2.39543 12.5 3.5V12.5C12.5 13.6046 11.6046 14.5 10.5 14.5H5.5C4.39543 14.5 3.5 13.6046 3.5 12.5V3.5Z"
            stroke="currentColor"
          />
          <path d="M7.5 12.5H8.5" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'tablet':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          focusable="false"
          {...rest}
        >
          <path
            d="M1.5 4.5C1.5 3.39543 2.39543 2.5 3.5 2.5H12.5C13.6046 2.5 14.5 3.39543 14.5 4.5V11.5C14.5 12.6046 13.6046 13.5 12.5 13.5H3.5C2.39543 13.5 1.5 12.6046 1.5 11.5V4.5Z"
            stroke="currentColor"
          />
          <path d="M12.5 6.5V9.5" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case 'sun-moon':
      return (
        <svg {...common}>
          <path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.9 4.9 1.4 1.4" />
          <path d="m17.7 17.7 1.4 1.4" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.3 17.7-1.4 1.4" />
          <path d="m19.1 4.9-1.4 1.4" />
        </svg>
      );
    case 'thumbs-up':
      return (
        <svg {...common}>
          <path d="M7 10v11" />
          <path d="M15 6.8 14 10h4.5a2 2 0 0 1 2 2.3l-1.1 6.6A2.5 2.5 0 0 1 17 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h2.8L12 4a2 2 0 0 1 3 2.8Z" />
        </svg>
      );
    case 'thumbs-down':
      return (
        <svg {...common}>
          <path d="M7 14V3" />
          <path d="m15 17.2-1-3.2h4.5a2 2 0 0 0 2-2.3L19.4 5A2.5 2.5 0 0 0 17 3H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2.8L12 20a2 2 0 0 0 3-2.8Z" />
        </svg>
      );
    case 'tweaks':
      return (
        <svg {...common}>
          <path d="M4 6h13" />
          <circle cx="19" cy="6" r="2" />
          <path d="M4 18h7" />
          <circle cx="13" cy="18" r="2" />
          <path d="M17 12H4" />
          <circle cx="19" cy="12" r="2" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m17 8-5-5-5 5" />
          <path d="M12 3v12" />
        </svg>
      );
    case 'zoom-in':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M11 8v6" />
          <path d="M8 11h6" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'zoom-out':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M8 11h6" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...common}>
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
      );
    case 'delete':
      // 16 栅格、1px 描边 — Figma 项目菜单图标规格
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M5.5 1.5H10.5" />
          <path d="M1.5 4.5H14.5" />
          <path d="M3.5 4.5L4.3199 12.699C4.42214 13.7214 5.28247 14.5 6.30998 14.5H9.69002C10.7175 14.5 11.5779 13.7214 11.6801 12.699L12.5 4.5" />
        </svg>
      );
    case 'rename':
      // 16 栅格、1px 描边 — Figma 项目菜单图标规格
      return (
        <svg {...common} viewBox="0 0 16 16" strokeWidth={1}>
          <path d="M4.5 1.5H5.5M6.5 1.5H5.5M5.5 1.5V14.5M5.5 14.5H4.5M5.5 14.5H6.5" />
          <path d="M4 3.5H3.5C2.39543 3.5 1.5 4.39543 1.5 5.5V10.5C1.5 11.6046 2.39543 12.5 3.5 12.5H4M7 12.5H12.5C13.6046 12.5 14.5 11.6046 14.5 10.5V5.5C14.5 4.39543 13.6046 3.5 12.5 3.5H7" />
        </svg>
      );
    /* 设置面板专用图标(Figma 设置稿 16 栅格),stroke 走 currentColor */
    case 'bk-check':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M2.99988 8L6.49276 11.9147C6.61166 12.0485 6.81094 12.0693 6.95428 11.9676C6.97079 11.9559 6.98463 11.9409 6.99713 11.925L13.9998 3.00045" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nav-general':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M6.71635 2.12891C6.86814 1.74909 7.23592 1.5 7.64495 1.5H8.35547C8.76449 1.5 9.13228 1.74909 9.28407 2.12891L9.91042 3.69625C10.2001 3.83448 10.4734 4.00317 10.7268 4.19838L12.4374 3.95169C12.8423 3.89329 13.242 4.08742 13.4464 4.4418L13.8025 5.05913C14.0066 5.41306 13.9749 5.8556 13.7224 6.17681L12.5681 7.64505C12.5862 7.88274 12.5874 8.12149 12.5716 8.35935L13.7224 9.82323C13.9749 10.1444 14.0066 10.587 13.8025 10.9409L13.4464 11.5582C13.242 11.9126 12.8423 12.1067 12.4374 12.0484L10.7837 11.8099C10.5071 12.03 10.2056 12.2181 9.88447 12.3688L9.28413 13.8711C9.13234 14.2509 8.76455 14.5 8.35553 14.5H7.645C7.23598 14.5 6.86819 14.2509 6.71641 13.8711L6.11608 12.3689C5.79491 12.2181 5.49345 12.03 5.21684 11.8099L3.56303 12.0484C3.15812 12.1068 2.75848 11.9126 2.55407 11.5583L2.19799 10.9409C1.99383 10.587 2.02554 10.1445 2.27806 9.82326L3.42888 8.35939C3.41319 8.12325 3.41438 7.8806 3.43233 7.64511L2.27803 6.17682C2.02551 5.85561 1.9938 5.41307 2.19796 5.05914L2.55404 4.44181C2.75845 4.08743 3.15809 3.8933 3.563 3.9517L5.27368 4.1984C5.527 4.00319 5.80037 3.8345 6.08999 3.69627L6.71635 2.12891Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M9.5 8C9.5 8.82843 8.82843 9.5 8 9.5C7.17157 9.5 6.5 8.82843 6.5 8C6.5 7.17157 7.17157 6.5 8 6.5C8.82843 6.5 9.5 7.17157 9.5 8Z" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    case 'nav-model':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M7.58578 6.97569L8.9594 4.12279C9.17748 3.66984 9.82252 3.66984 10.0406 4.12279L11.4142 6.97569C11.4699 7.0914 11.5613 7.18618 11.6749 7.2461L13.9939 8.4693C14.4206 8.69441 14.4206 9.30559 13.9939 9.5307L11.6749 10.7539C11.5613 10.8138 11.4699 10.9086 11.4142 11.0243L10.0406 13.8772C9.82252 14.3302 9.17748 14.3302 8.9594 13.8772L7.58578 11.0243C7.53007 10.9086 7.4387 10.8138 7.32511 10.7539L5.00611 9.5307C4.57935 9.30559 4.57935 8.69441 5.00611 8.4693L7.32511 7.2461C7.4387 7.18618 7.53007 7.0914 7.58578 6.97569Z" stroke="currentColor" />
          <path d="M2.62156 2.67241L3.32294 1.3371C3.39787 1.19443 3.60213 1.19443 3.67706 1.3371L4.37844 2.67241C4.39835 2.71031 4.42989 2.74083 4.46844 2.75946L5.62761 3.31994C5.7782 3.39275 5.7782 3.60725 5.62761 3.68006L4.46844 4.24054C4.42989 4.25917 4.39835 4.28969 4.37844 4.32759L3.67706 5.6629C3.60213 5.80557 3.39787 5.80557 3.32294 5.6629L2.62156 4.32759C2.60165 4.28969 2.57011 4.25917 2.53156 4.24054L1.37239 3.68006C1.2218 3.60725 1.2218 3.39275 1.37239 3.31994L2.53156 2.75946C2.57011 2.74083 2.60165 2.71031 2.62156 2.67241Z" stroke="currentColor" />
        </svg>
      );
    case 'nav-memory':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M10.4585 12.3084C10.4138 12.4239 10.3026 12.5 10.1788 12.5H8H5.77079C5.6377 12.5 5.52052 12.4123 5.48297 12.2846L5.32661 11.7528C5.02174 10.634 4.29894 9.68775 3.71066 8.69257C3.25945 7.92928 3 7.03563 3 6.08041C3 3.27458 5.23858 1 8 1C10.7614 1 13 3.27458 13 6.08041C13 7.03551 12.7406 7.92905 12.2895 8.69228C11.7013 9.68742 10.9787 10.6336 10.6739 11.7524L10.4585 12.3084Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 5.25L6.992 7.23933C6.996 7.24467 7.004 7.24467 7.008 7.23933L8.49308 5.25922C8.49673 5.25436 8.50385 5.25385 8.50815 5.25815L10.5 7.25" stroke="currentColor" strokeLinecap="round" />
          <path d="M5.5 14.5H10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nav-blink-mcp':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M4.00059 6.99967L2.67124 5.67032C2.1833 5.18238 1.36173 5.33795 1.28457 6.02367C1.14519 7.26223 1.55032 8.55044 2.49999 9.50042C3.98674 10.9876 6.30277 11.1405 7.95994 9.95887L11.5013 13.5002C12.0536 14.0525 12.949 14.0525 13.5013 13.5002C14.0536 12.9479 14.0536 12.0525 13.5013 11.5002L9.95965 7.95858C11.1406 6.30131 10.9872 3.98572 9.49999 2.49945C8.55051 1.55059 7.26331 1.14558 6.02552 1.28439C5.33965 1.3613 5.18392 2.18299 5.67194 2.67102L7.00059 3.99967L6.5006 6.49967L4.00059 6.99967Z" stroke="currentColor" />
        </svg>
      );
    case 'nav-external-mcp':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M5 9.5H3C2.17157 9.5 1.5 8.82843 1.5 8C1.5 7.17157 2.17157 6.5 3 6.5H5C5.82843 6.5 6.5 7.17157 6.5 8C6.5 8.82843 5.82843 9.5 5 9.5Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M4.5 6.5C4.5 4.84315 5.84315 3.5 7.5 3.5H9.5M4.5 9.5C4.5 11.1569 5.84315 12.5 7.5 12.5H9.5" stroke="currentColor" strokeLinejoin="round" />
          <path d="M13 1.5H11C10.1716 1.5 9.5 2.17157 9.5 3V4C9.5 4.82843 10.1716 5.5 11 5.5H13C13.8284 5.5 14.5 4.82843 14.5 4V3C14.5 2.17157 13.8284 1.5 13 1.5Z" stroke="currentColor" strokeLinejoin="round" />
          <path d="M13 10.5H11C10.1716 10.5 9.5 11.1716 9.5 12V13C9.5 13.8284 10.1716 14.5 11 14.5H13C13.8284 14.5 14.5 13.8284 14.5 13V12C14.5 11.1716 13.8284 10.5 13 10.5Z" stroke="currentColor" strokeLinejoin="round" />
        </svg>
      );
    case 'nav-connector':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M5.5 4V3.5C5.5 2.39543 6.39543 1.5 7.5 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V8.5C14.5 9.60457 13.6046 10.5 12.5 10.5H7.5C6.39543 10.5 5.5 9.60457 5.5 8.5V7" stroke="currentColor" />
          <path d="M10.5 12V12.5C10.5 13.6046 9.60457 14.5 8.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V7.5C1.5 6.39543 2.39543 5.5 3.5 5.5H8.5C9.60457 5.5 10.5 6.39543 10.5 7.5V9" stroke="currentColor" />
        </svg>
      );
    case 'nav-media':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M6.5 10.482V5.51804C6.5 5.51019 6.50864 5.5054 6.5153 5.50956L10.4864 7.99152C10.4927 7.99544 10.4927 8.00456 10.4864 8.00848L6.5153 10.4904C6.50864 10.4946 6.5 10.4898 6.5 10.482Z" stroke="currentColor" strokeLinecap="round" />
          <path d="M1.5 3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V3.5Z" stroke="currentColor" />
        </svg>
      );
    case 'nav-cli':
      // 终端窗口 + 提示符:外框沿用 nav-media 的同一个圆角矩形,保证这一组导航图标
      // 的外形语言一致(暂由我按现有栅格画,有 Figma 稿再换成导出路径)。
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M1.5 3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V3.5Z" stroke="currentColor" />
          <path d="M4.75 6L6.75 8L4.75 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10.5H11.25" stroke="currentColor" strokeLinecap="round" />
        </svg>
      );
    case 'nav-about':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden focusable="false" {...rest}>
          <path d="M14.6667 7.99967C14.6667 11.6816 11.6819 14.6663 8.00004 14.6663C4.31814 14.6663 1.33337 11.6816 1.33337 7.99967C1.33337 4.31778 4.31814 1.33301 8.00004 1.33301C11.6819 1.33301 14.6667 4.31778 14.6667 7.99967Z" stroke="currentColor" />
          <path d="M7.06665 7.06641H7.96652C8.13221 7.06641 8.26652 7.20072 8.26652 7.36641V11.5997M7.06665 11.5997H9.46659" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M8.66671 4.66667C8.66671 5.03486 8.36823 5.33333 8.00004 5.33333C7.63185 5.33333 7.33337 5.03486 7.33337 4.66667C7.33337 4.29848 7.63185 4 8.00004 4C8.36823 4 8.66671 4.29848 8.66671 4.66667Z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
