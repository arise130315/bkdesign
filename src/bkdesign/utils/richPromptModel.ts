// 富文本指令编辑器(BkPromptEditor)的「DOM ↔ 字符串 / 光标偏移」模型。
//
// 编辑器以一个纯文本 `string` 为唯一事实(prompt / draft),contenteditable 里:
//   - 普通文字 → 可编辑文本节点
//   - 原子标签(@提及)→ contenteditable=false 的 <span data-token="@Name">,浏览器
//     原生当作一个不可分割对象处理(光标删除 / 划选都是整体)
//   - 槽位高亮 → 可编辑的样式 <span>(无 data-token,序列化时取其文本)
//
// 这里只放纯 DOM 操作(序列化、光标偏移换算),不依赖 React,便于单测。
import {
  escapePromptLinkLabel,
  serializePromptLink,
} from './promptLinks';

/** 该元素是否为「原子标签」节点(序列化时输出其 data-token,而非递归子节点)。 */
function atomToken(node: Node): string | null {
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const el = node as HTMLElement;
  const token = el.getAttribute('data-token');
  return token !== null ? token : null;
}

/** 可编辑链接的固定目标；显示文本变化时该字段保持不变。 */
function linkUrl(node: Node): string | null {
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  return (node as HTMLElement).getAttribute('data-link-url');
}

function linkFormat(node: Node): 'raw' | 'markdown' {
  if (node.nodeType !== Node.ELEMENT_NODE) return 'markdown';
  return (node as HTMLElement).getAttribute('data-link-format') === 'raw'
    ? 'raw'
    : 'markdown';
}

// Chromium 把多行纯文本粘进 contenteditable 时,常见 DOM 不是 `文本<br>文本`,
// 而是 `文本<div>文本</div><div>文本</div>` 或连续的 `<div>/<p>`。这些块级节点
// 之间视觉上有换行,序列化时也必须保留；否则下一次受控值重建会把原本的多行合并。
// 这里只覆盖 contenteditable 实际会生成的行容器,避免把原子标签等普通 span 误断行。
const LINE_CONTAINER_TAGS = new Set(['DIV', 'P']);

function isLineContainer(node: Node): boolean {
  return node.nodeType === Node.ELEMENT_NODE && LINE_CONTAINER_TAGS.has((node as HTMLElement).tagName);
}

function hasImplicitLineBoundary(previous: Node, current: Node): boolean {
  return isLineContainer(previous) || isLineContainer(current);
}

function serializeNode(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? '';
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  const el = node as HTMLElement;
  const token = atomToken(el);
  if (token !== null) return token;
  const href = linkUrl(el);
  if (href !== null) return serializePromptLink(el.textContent ?? '', href);
  if (el.tagName === 'BR') return '\n';
  return serializeChildren(el);
}

function serializeChildren(root: Node): string {
  let out = '';
  const children = Array.from(root.childNodes);
  for (let index = 0; index < children.length; index += 1) {
    const child = children[index]!;
    const previous = children[index - 1];
    if (previous && hasImplicitLineBoundary(previous, child) && !out.endsWith('\n')) {
      out += '\n';
    }
    out += serializeNode(child);
  }
  return out;
}

/** 把编辑器根节点的当前 DOM 序列化回纯文本 prompt。 */
export function serializeEditor(root: Node): string {
  return serializeChildren(root);
}

function visibleCaretOffset(root: Node, container: Node, offset: number): number {
  let visibleBeforeCaret = '';
  let done = false;
  const visit = (node: Node) => {
    if (done) return;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node === container) {
        visibleBeforeCaret += (node.nodeValue ?? '').slice(0, offset);
        done = true;
        return;
      }
      visibleBeforeCaret += node.nodeValue ?? '';
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    if (el.tagName === 'BR') {
      visibleBeforeCaret += '\n';
      return;
    }
    const children = Array.from(el.childNodes);
    for (let index = 0; index < children.length; index += 1) {
      if (node === container && index === offset) {
        done = true;
        return;
      }
      visit(children[index]!);
      if (done) return;
    }
    if (node === container) done = true;
  };
  visit(root);
  return visibleBeforeCaret.length;
}

function serializedLinkPrefix(
  label: string,
  format: 'raw' | 'markdown',
  visibleOffset: number,
): string {
  const clamped = Math.max(0, Math.min(visibleOffset, label.length));
  const visiblePrefix = label.slice(0, clamped);
  return format === 'raw'
    ? visiblePrefix
    : `[${escapePromptLinkLabel(visiblePrefix)}`;
}

/**
 * 计算「某个选区端点(container, offset)」对应的字符串偏移(= 它之前所有序列化字符数)。
 * 用于:输入后把光标位置存成字符串偏移,或给 @ 选择器算光标处的查询。
 */
export function caretOffsetOf(root: Node, container: Node, offset: number): number {
  let serializedBeforeCaret = '';
  let done = false;
  const visit = (node: Node) => {
    if (done) return;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node === container) {
        serializedBeforeCaret += (node.nodeValue ?? '').slice(0, offset);
        done = true;
        return;
      }
      serializedBeforeCaret += node.nodeValue ?? '';
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const token = atomToken(el);
    if (token !== null) {
      serializedBeforeCaret += token;
      return;
    }
    const href = linkUrl(el);
    if (href !== null) {
      const label = el.textContent ?? '';
      if (el === container || el.contains(container)) {
        serializedBeforeCaret += serializedLinkPrefix(
          label,
          linkFormat(el),
          visibleCaretOffset(el, container, offset),
        );
        done = true;
        return;
      }
      serializedBeforeCaret += linkFormat(el) === 'raw'
        ? label
        : serializePromptLink(label, href);
      return;
    }
    if (el.tagName === 'BR') {
      serializedBeforeCaret += '\n';
      return;
    }
    const children = Array.from(el.childNodes);
    for (let index = 0; index < children.length; index += 1) {
      // 选区落在元素上时,offset 是当前子节点之前的边界；先停下,不要把后一个
      // 行容器引入的隐式换行算到光标之前。
      if (node === container && index === offset) {
        done = true;
        return;
      }
      const child = children[index]!;
      const previous = children[index - 1];
      if (
        previous &&
        hasImplicitLineBoundary(previous, child) &&
        !serializedBeforeCaret.endsWith('\n')
      ) {
        serializedBeforeCaret += '\n';
      }
      visit(child);
      if (done) return;
    }
    if (node === container) done = true;
  };
  visit(root);
  return serializedBeforeCaret.length;
}

/** 当前选区折叠端点的字符串偏移;无选区 / 不在编辑器内时返回 null。 */
export function currentCaretOffset(root: HTMLElement): number | null {
  const sel = root.ownerDocument.getSelection();
  if (!sel || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0);
  if (!root.contains(range.endContainer)) return null;
  return caretOffsetOf(root, range.endContainer, range.endOffset);
}

/**
 * 把光标(折叠选区)放到字符串偏移 `target` 处。原子标签整体跳过:偏移落在标签内部时
 * 吸附到标签前/后边界(标签不可分割)。
 */
export function setCaretToOffset(root: HTMLElement, target: number): void {
  const doc = root.ownerDocument;
  const range = doc.createRange();
  let remaining = Math.max(0, target);
  let placed = false;

  const setInsideText = (rootNode: Node, visibleTarget: number): boolean => {
    let visibleRemaining = Math.max(0, visibleTarget);
    const place = (node: Node): boolean => {
      if (node.nodeType === Node.TEXT_NODE) {
        const len = (node.nodeValue ?? '').length;
        if (visibleRemaining <= len) {
          range.setStart(node, visibleRemaining);
          return true;
        }
        visibleRemaining -= len;
        return false;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return false;
      const el = node as HTMLElement;
      if (el.tagName === 'BR') {
        if (visibleRemaining <= 0) {
          range.setStartBefore(el);
          return true;
        }
        visibleRemaining -= 1;
        return false;
      }
      for (const child of Array.from(el.childNodes)) {
        if (place(child)) return true;
      }
      return false;
    };
    if (place(rootNode)) return true;
    range.selectNodeContents(rootNode);
    range.collapse(false);
    return true;
  };

  const visibleOffsetFromEscaped = (label: string, escapedOffset: number): number => {
    let serialized = 0;
    let visible = 0;
    while (visible < label.length && serialized < escapedOffset) {
      const char = label[visible] ?? '';
      serialized += char === '\\' || char === ']' ? 2 : 1;
      visible += 1;
    }
    return visible;
  };

  const visit = (node: Node): boolean => {
    if (node.nodeType === Node.TEXT_NODE) {
      const len = (node.nodeValue ?? '').length;
      if (remaining <= len) {
        range.setStart(node, remaining);
        return true;
      }
      remaining -= len;
      return false;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return false;
    const el = node as HTMLElement;
    const token = atomToken(el);
    if (token !== null) {
      if (remaining <= 0) {
        range.setStartBefore(el);
        return true;
      }
      if (remaining <= token.length) {
        range.setStartAfter(el);
        return true;
      }
      remaining -= token.length;
      return false;
    }
    const href = linkUrl(el);
    if (href !== null) {
      const label = el.textContent ?? '';
      const format = linkFormat(el);
      const serialized = format === 'raw'
        ? label
        : serializePromptLink(label, href);
      if (remaining <= 0) {
        range.setStartBefore(el);
        return true;
      }
      if (remaining >= serialized.length) {
        if (remaining === serialized.length) {
          range.setStartAfter(el);
          return true;
        }
        remaining -= serialized.length;
        return false;
      }
      if (format === 'raw') return setInsideText(el, remaining);
      const escapedLabelLength = escapePromptLinkLabel(label).length;
      if (remaining <= 1) return setInsideText(el, 0);
      if (remaining <= 1 + escapedLabelLength) {
        return setInsideText(
          el,
          visibleOffsetFromEscaped(label, remaining - 1),
        );
      }
      // 光标目标落在不可见的 href / Markdown 包装字符里时吸附到链接后。
      range.setStartAfter(el);
      return true;
    }
    if (el.tagName === 'BR') {
      if (remaining <= 0) {
        range.setStartBefore(el);
        return true;
      }
      remaining -= 1;
      return false;
    }
    for (const child of Array.from(el.childNodes)) {
      if (visit(child)) return true;
    }
    return false;
  };

  for (const child of Array.from(root.childNodes)) {
    if (visit(child)) {
      placed = true;
      break;
    }
  }
  if (!placed) {
    range.selectNodeContents(root);
    range.collapse(false);
  } else {
    range.collapse(true);
  }
  const sel = doc.getSelection();
  if (!sel) return;
  sel.removeAllRanges();
  sel.addRange(range);
}
