// 通用富文本指令编辑器(自研 bk-* 通用件)。
//
// 以纯文本 `value` 为唯一事实,用 contenteditable 渲染:普通文字为可编辑文本,
// 引用为 contenteditable=false 的原子标签(浏览器原生当作整体删除 / 划选),
// 槽位为可编辑高亮文本。子节点由本组件**命令式**管理(React 不重渲内部),从而:
//   - 中文输入法合成期间不被 React 重渲打断
//   - 原子标签的光标删除 / 划选交给浏览器原生处理
//   - 只有在 value 发生「外部变更」(非本地输入回声)时才重建 DOM 并恢复光标
//
// 模型(序列化 / 光标偏移换算)在 utils/richPromptModel.ts,纯函数、可单测。
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import type { ForwardedRef, KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  currentCaretOffset,
  serializeEditor,
  setCaretToOffset,
} from '../utils/richPromptModel';
import {
  buildPromptLinkParts,
  type PromptLinkPart,
} from '../utils/promptLinks';

export type EditorPart =
  | { kind: 'text'; text: string }
  | { kind: 'atom'; token: string; className: string; html: string; interactive?: boolean; testId?: string }
  | { kind: 'slot'; text: string; className: string; testId?: string; filled?: boolean };

type RenderedEditorPart =
  | EditorPart
  | Extract<PromptLinkPart, { kind: 'link' }>;

function withEditableLinks(parts: EditorPart[]): RenderedEditorPart[] {
  return parts.flatMap((part): RenderedEditorPart[] => {
    if (part.kind !== 'text') return [part];
    return buildPromptLinkParts(part.text) ?? [part];
  });
}

function markLinksAsMarkdown(root: HTMLElement): void {
  root.querySelectorAll('[data-link-url]').forEach((link) => {
    link.setAttribute('data-link-format', 'markdown');
  });
}

export interface BkPromptEditorHandle {
  focus(): void;
  focusEnd(): void;
  getCaretOffset(): number | null;
  setCaretOffset(offset: number): void;
  insertText(text: string): void;
  element: HTMLDivElement | null;
}

interface Props {
  value: string;
  /** value 解析出的渲染分段(由调用方 memo,引用稳定时不会触发重建)。 */
  parts: EditorPart[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
  ariaControls?: string;
  ariaExpanded?: boolean;
  testId?: string;
  spellCheck?: boolean;
  disabled?: boolean;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
  /** 粘贴文件(图片等);返回 true 表示已消费(此时不再插入文本)。 */
  onPasteFiles?: (files: File[]) => boolean;
  /** 光标位置(字符串偏移)变化,供 @ 选择器按光标前缀算查询。 */
  onCaretChange?: (caretOffset: number) => void;
  /** 点击某个原子标签(传回其 token)。 */
  onAtomClick?: (token: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const BkPromptEditor = forwardRef(function BkPromptEditor(
  {
    value,
    parts,
    onChange,
    placeholder,
    className,
    ariaLabel,
    ariaControls,
    ariaExpanded,
    testId,
    spellCheck = false,
    disabled = false,
    onKeyDown,
    onPasteFiles,
    onCaretChange,
    onAtomClick,
    onFocus,
    onBlur,
  }: Props,
  ref: ForwardedRef<BkPromptEditorHandle>,
) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const composingRef = useRef(false);
  // value 当前在 DOM 中代表的字符串(用于区分「本地输入回声」与「外部变更」)。
  const domValueRef = useRef<string | null>(null);
  const partsRef = useRef<RenderedEditorPart[] | null>(null);
  // 本地输入后置位:下一次同步只记录引用、不重建(浏览器已把 DOM 改好,保住光标)。
  const skipSyncRef = useRef(false);
  // 粘贴后置位:这次输入要据新 parts 重建(把粘贴进来的 @token 重新渲染成标签),不跳过同步。
  const forceRebuildRef = useRef(false);
  // 整窗失焦(cmd+tab)时推迟下来的链接视图补做,等窗口回来重新聚焦时再做。
  const pendingLinkSyncRef = useRef(false);
  const renderedParts = useMemo(() => withEditableLinks(parts), [parts]);

  const updateEmpty = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    // 判空要容错 contenteditable 聚焦/失焦后浏览器留下的「占位」残留(空格 / &nbsp; /
    // 零宽字符 / 裸 <br>):只看「去掉这些不可见残留后还有没有内容」,否则残留会把
    // root.textContent 顶成非空、把灰色占位顶掉。有原子标签(@提及)时也算非空。
    const hasAtom = root.querySelector('[data-token], [data-link-url]') !== null;
    const text = (root.textContent ?? '').replace(/[\s\u200B\u200C\u200D\uFEFF]/g, '');
    root.classList.toggle('is-empty', !hasAtom && text.length === 0);
  }, []);

  const buildDom = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const doc = root.ownerDocument;
    while (root.firstChild) root.removeChild(root.firstChild);
    for (const part of renderedParts) {
      if (part.kind === 'text') {
        if (part.text) root.appendChild(doc.createTextNode(part.text));
      } else if (part.kind === 'link') {
        const link = doc.createElement('a');
        link.className = 'bk-prompt-editor__link';
        link.href = part.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('data-link-url', part.href);
        link.setAttribute('data-link-format', part.format);
        link.textContent = part.text;
        root.appendChild(link);
      } else if (part.kind === 'slot') {
        const span = doc.createElement('span');
        span.className = part.className;
        if (part.testId) span.setAttribute('data-testid', part.testId);
        span.setAttribute('data-filled', part.filled ? 'true' : 'false');
        span.textContent = part.text;
        root.appendChild(span);
      } else {
        const span = doc.createElement('span');
        span.className = part.className;
        span.contentEditable = 'false';
        span.setAttribute('data-token', part.token);
        if (part.interactive) span.setAttribute('data-interactive', 'true');
        if (part.testId) span.setAttribute('data-testid', part.testId);
        span.innerHTML = part.html;
        root.appendChild(span);
      }
    }
    updateEmpty();
  }, [renderedParts, updateEmpty]);

  // 重建会把承载光标的文本节点一起删掉,选区随之塌到编辑区开头。所有重建入口都走
  // 这里:重建前记下光标的字符串偏移,重建后放回去(元素本身没焦点时不碰选区)。
  const rebuildPreservingCaret = useCallback((fallbackOffset: number) => {
    const root = rootRef.current;
    if (!root) return;
    const hadFocus = root.contains(root.ownerDocument.activeElement);
    const caret = hadFocus ? currentCaretOffset(root) : null;
    buildDom();
    if (hadFocus) setCaretToOffset(root, Math.min(caret ?? fallbackOffset, fallbackOffset));
  }, [buildDom]);

  const reportCaret = useCallback(() => {
    if (!onCaretChange) return;
    const root = rootRef.current;
    if (!root) return;
    const offset = currentCaretOffset(root);
    if (offset != null) onCaretChange(offset);
  }, [onCaretChange]);

  // 选区高亮:::selection 改不了 contenteditable=false 原子的背景盒,所以用 JS 判断每个
  // 原子标签是否整体落在当前选区内,命中加 .is-selected(底色加深),让划选时标签可见被选中。
  const updateAtomSelection = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const sel = root.ownerDocument.getSelection();
    const active =
      sel != null &&
      sel.rangeCount > 0 &&
      !sel.isCollapsed &&
      sel.anchorNode != null &&
      root.contains(sel.anchorNode) &&
      typeof sel.containsNode === 'function';
    root.querySelectorAll('[data-token]').forEach((atom) => {
      const selected = active ? sel!.containsNode(atom, false) : false;
      atom.classList.toggle('is-selected', selected);
    });
  }, []);

  useEffect(() => {
    const doc = rootRef.current?.ownerDocument ?? document;
    const handler = () => updateAtomSelection();
    doc.addEventListener('selectionchange', handler);
    return () => doc.removeEventListener('selectionchange', handler);
  }, [updateAtomSelection]);

  // DOM 里的链接节点数与最新分段对不上 = 有待补做的链接视图(输入期只回声不重建,
  // 末尾裸 URL 会停在纯文本状态)。整窗失焦时用它决定要不要推迟补做,没待办就不动。
  const linkViewStale = useCallback(() => {
    const root = rootRef.current;
    if (!root) return false;
    const wanted = renderedParts.reduce((n, part) => (part.kind === 'link' ? n + 1 : n), 0);
    return root.querySelectorAll('[data-link-url]').length !== wanted;
  }, [renderedParts]);

  // 失焦时的链接视图补做:末尾裸 URL 没有空格边界,输入期不会转成链接标签,靠这一步
  // 按最新分段重建,并把受控 draft 规范成 Markdown。
  const syncLinkView = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const caretBefore = currentCaretOffset(root);
    rebuildPreservingCaret(value.length);
    const canonical = serializeEditor(root);
    markLinksAsMarkdown(root);
    domValueRef.current = canonical;
    partsRef.current = renderedParts;
    if (canonical === value) return;
    // 规范化改写了字符串(裸 URL → Markdown),旧偏移只在公共前缀内仍然成立;落在被
    // 改写段里/之后的光标(末尾裸 URL 就是这种)吸到新串末尾,不会掉进链接标签内部。
    if (caretBefore != null && root.contains(root.ownerDocument.activeElement)) {
      let shared = 0;
      while (
        shared < value.length &&
        shared < canonical.length &&
        value[shared] === canonical[shared]
      ) {
        shared += 1;
      }
      setCaretToOffset(root, caretBefore <= shared ? caretBefore : canonical.length);
    }
    skipSyncRef.current = true;
    onChange(canonical);
  }, [onChange, rebuildPreservingCaret, renderedParts, value]);

  const emitChange = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const next = serializeEditor(root);
    markLinksAsMarkdown(root);
    domValueRef.current = next;
    // 普通输入跳过重建保住光标;粘贴(forceRebuild)则放行同步 effect,据新 parts 重建,
    // 把粘贴进来的 @token 渲染成标签(effect 会读当前光标偏移并在重建后恢复)。
    if (forceRebuildRef.current) {
      forceRebuildRef.current = false;
    } else {
      skipSyncRef.current = true;
    }
    onChange(next);
    reportCaret();
  }, [onChange, reportCaret]);

  // value / parts 同步:本地回声跳过重建,外部变更则重建 DOM 并恢复光标。
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (skipSyncRef.current) {
      skipSyncRef.current = false;
      domValueRef.current = value;
      partsRef.current = renderedParts;
      updateEmpty();
      return;
    }
    if (composingRef.current) return;
    if (value === domValueRef.current && renderedParts === partsRef.current) return;
    rebuildPreservingCaret(value.length);
    domValueRef.current = value;
    partsRef.current = renderedParts;
  }, [value, renderedParts, rebuildPreservingCaret, updateEmpty]);

  // 一旦链接视图真正落入 DOM，就把受控 draft 规范成 Markdown；界面仍只显示
  // 链接文字，但链接后的普通文字不会再与裸 URL 粘连成一个新目标。
  useEffect(() => {
    const root = rootRef.current;
    if (!root || composingRef.current || !root.querySelector('[data-link-url]')) return;
    const canonical = serializeEditor(root);
    if (canonical === value || canonical === domValueRef.current) return;
    markLinksAsMarkdown(root);
    domValueRef.current = canonical;
    skipSyncRef.current = true;
    onChange(canonical);
  }, [value, renderedParts, onChange]);

  useImperativeHandle(
    ref,
    (): BkPromptEditorHandle => ({
      focus() {
        if (disabled) return;
        rootRef.current?.focus();
      },
      focusEnd() {
        if (disabled) return;
        const root = rootRef.current;
        if (!root) return;
        root.focus();
        setCaretToOffset(root, value.length);
      },
      getCaretOffset() {
        const root = rootRef.current;
        return root ? currentCaretOffset(root) : null;
      },
      setCaretOffset(offset: number) {
        const root = rootRef.current;
        if (root) setCaretToOffset(root, offset);
      },
      insertText(text: string) {
        if (disabled) return;
        const root = rootRef.current;
        if (!root) return;
        root.focus();
        root.ownerDocument.execCommand('insertText', false, text);
      },
      element: rootRef.current,
    }),
    [disabled, value],
  );

  return (
    <div
      ref={rootRef}
      className={`bk-prompt-editor${className ? ` ${className}` : ''}`}
      contentEditable={!disabled}
      suppressContentEditableWarning
      role="textbox"
      aria-multiline="true"
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      aria-controls={ariaControls}
      aria-expanded={ariaExpanded}
      data-placeholder={placeholder}
      data-testid={testId}
      spellCheck={spellCheck}
      onInput={(event) => {
        if (disabled) return;
        // 占位文案随内容即时显隐:输入法合成期间 input 也会触发,此时 DOM 已含合成文字,
        // 故先无条件刷新空态,再按合成态决定是否回传(合成中不回传、交给输入法)。
        updateEmpty();
        if (composingRef.current) return;
        const inputEvent = event.nativeEvent as InputEvent;
        if (
          inputEvent.inputType === 'insertParagraph' ||
          inputEvent.inputType === 'insertLineBreak' ||
          (inputEvent.inputType === 'insertText' && /\s/.test(inputEvent.data ?? ''))
        ) {
          // 手打 URL 时等空格 / 换行边界再转成链接，避免刚输入 `https://a`
          // 就过早冻结不完整目标；粘贴仍由 onPaste 立即触发重建。
          forceRebuildRef.current = true;
        }
        emitChange();
      }}
      onCompositionStart={() => {
        if (disabled) return;
        composingRef.current = true;
        updateEmpty();
      }}
      onCompositionEnd={() => {
        if (disabled) return;
        composingRef.current = false;
        emitChange();
      }}
      onKeyDown={(event) => {
        if (disabled) return;
        // 输入法合成中(中文候选词):整个键盘事件交给输入法,不提交、不插换行。
        if (composingRef.current || event.nativeEvent.isComposing) return;
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === 'Enter' && !event.shiftKey) {
          // 默认 contenteditable 会插入 <div>/<br>;调用方未拦截(未提交)则插入纯换行。
          event.preventDefault();
          rootRef.current?.ownerDocument.execCommand('insertText', false, '\n');
        }
      }}
      onCopy={(event) => {
        // 选区里的标签序列化成 token(@名)写进剪贴板,否则只会复制到可见 label 文字。
        const root = rootRef.current;
        const sel = root?.ownerDocument.getSelection();
        if (!root || !sel || sel.rangeCount === 0 || sel.isCollapsed) return;
        if (sel.anchorNode == null || !root.contains(sel.anchorNode)) return;
        const frag = sel.getRangeAt(0).cloneContents();
        event.preventDefault();
        event.clipboardData?.setData('text/plain', serializeEditor(frag));
      }}
      onCut={(event) => {
        const root = rootRef.current;
        const sel = root?.ownerDocument.getSelection();
        if (!root || !sel || sel.rangeCount === 0 || sel.isCollapsed) return;
        if (sel.anchorNode == null || !root.contains(sel.anchorNode)) return;
        const frag = sel.getRangeAt(0).cloneContents();
        event.preventDefault();
        event.clipboardData?.setData('text/plain', serializeEditor(frag));
        // 删除选区 → 触发 input → emitChange(常规跳过重建)
        root.ownerDocument.execCommand('delete');
      }}
      onPaste={(event) => {
        event.preventDefault();
        const files = Array.from(event.clipboardData?.files ?? []);
        if (files.length > 0 && onPasteFiles?.(files)) return;
        const text = event.clipboardData?.getData('text/plain') ?? '';
        if (!text) return;
        // 粘贴的纯文本里可能含 @token,要据新 parts 重建以渲染成标签 → 置 forceRebuild。
        forceRebuildRef.current = true;
        rootRef.current?.ownerDocument.execCommand('insertText', false, text);
      }}
      onKeyUp={reportCaret}
      onMouseUp={reportCaret}
      onClick={(event) => {
        const root = rootRef.current;
        const target = event.target as HTMLElement | null;
        const link = target?.closest?.('[data-link-url]') as HTMLElement | null;
        if (root && link && root.contains(link)) {
          event.preventDefault();
          const selection = root.ownerDocument.getSelection();
          const selectingLinkText =
            selection != null &&
            !selection.isCollapsed &&
            selection.anchorNode != null &&
            root.contains(selection.anchorNode);
          if (!selectingLinkText) {
            const href = link.getAttribute('data-link-url');
            if (href) {
              root.ownerDocument.defaultView?.open(
                href,
                '_blank',
                'noopener,noreferrer',
              );
            }
          }
          return;
        }
        if (!onAtomClick) return;
        const atom = target?.closest?.('[data-token]') as HTMLElement | null;
        if (atom) onAtomClick(atom.getAttribute('data-token') ?? '');
      }}
      onFocus={() => {
        // 整窗失焦时推迟下来的链接视图补做,回到窗口时做掉:此时窗口有焦点,重建能
        // 安全地把光标放回去。
        if (pendingLinkSyncRef.current) {
          pendingLinkSyncRef.current = false;
          syncLinkView();
        }
        onFocus?.();
        reportCaret();
      }}
      onBlur={() => {
        // cmd+tab 切到别的应用 = 整窗失焦,浏览器同样给输入框派发 blur。这时若照常
        // 重建,承载光标的文本节点被删、选区塌到开头,切回来光标就跳到最前面。故整窗
        // 失焦一个节点都不动,把链接视图补做推迟到重新聚焦时(见 onFocus)。
        if (!rootRef.current?.ownerDocument.hasFocus()) {
          pendingLinkSyncRef.current = linkViewStale();
        } else {
          // 末尾裸 URL 可能没有空格边界；失焦时用最新分段补做一次链接视图。
          syncLinkView();
        }
        // 失焦时按当前 DOM 重判空态:浏览器在聚焦/失焦期可能往空编辑器里塞不可见残留,
        // 这一步把灰色占位重新点亮(否则空输入框失焦后会一片空白)。
        updateEmpty();
        onBlur?.();
      }}
    />
  );
});
