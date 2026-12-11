export type PromptLinkPart =
  | { kind: 'text'; text: string }
  | { kind: 'link'; text: string; href: string; format: 'raw' | 'markdown' };

interface PromptLinkMatch {
  start: number;
  end: number;
  text: string;
  href: string;
  format: 'raw' | 'markdown';
}

const RAW_HTTP_URL_PATTERN = /https?:\/\/[^\s<>"'`，。！？；：、」』】》〉）]+/gi;
const MARKDOWN_ANGLE_LINK_PATTERN =
  /\[((?:\\.|[^\]\\])*)\]\(<(https?:\/\/[^>\s]+)>\)/gi;
const MARKDOWN_PLAIN_LINK_PATTERN =
  /\[((?:\\.|[^\]\\])*)\]\((https?:\/\/[^\s)]+)\)/gi;
const TRAILING_URL_PUNCTUATION = /([.,!?;:，。！？；：、'"」』】》〉）\]}]+)$/;

function isSafeHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function unescapeMarkdownLinkLabel(value: string): string {
  return value.replace(/\\(.)/g, '$1');
}

export function escapePromptLinkLabel(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\]/g, '\\]');
}

function findMarkdownLink(
  text: string,
  from: number,
  pattern: RegExp,
): PromptLinkMatch | null {
  pattern.lastIndex = from;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const href = match[2];
    if (!href || !isSafeHttpUrl(href)) continue;
    return {
      start: match.index,
      end: match.index + match[0].length,
      text: unescapeMarkdownLinkLabel(match[1] ?? ''),
      href,
      format: 'markdown',
    };
  }
  return null;
}

function findNextMarkdownLink(text: string, from: number): PromptLinkMatch | null {
  const angle = findMarkdownLink(text, from, MARKDOWN_ANGLE_LINK_PATTERN);
  const plain = findMarkdownLink(text, from, MARKDOWN_PLAIN_LINK_PATTERN);
  if (!angle) return plain;
  if (!plain) return angle;
  return angle.start <= plain.start ? angle : plain;
}

function findNextRawLink(text: string, from: number): PromptLinkMatch | null {
  RAW_HTTP_URL_PATTERN.lastIndex = from;
  let match: RegExpExecArray | null;
  while ((match = RAW_HTTP_URL_PATTERN.exec(text)) !== null) {
    const raw = match[0];
    const trailing = TRAILING_URL_PUNCTUATION.exec(raw)?.[1] ?? '';
    const href = trailing ? raw.slice(0, -trailing.length) : raw;
    if (!href || !isSafeHttpUrl(href)) continue;
    return {
      start: match.index,
      end: match.index + href.length,
      text: href,
      href,
      format: 'raw',
    };
  }
  return null;
}

function earlierMatch(
  markdown: PromptLinkMatch | null,
  raw: PromptLinkMatch | null,
): PromptLinkMatch | null {
  if (!markdown) return raw;
  if (!raw) return markdown;
  return markdown.start <= raw.start ? markdown : raw;
}

function pushText(parts: PromptLinkPart[], text: string): void {
  if (!text) return;
  const previous = parts.at(-1);
  if (previous?.kind === 'text') {
    previous.text += text;
  } else {
    parts.push({ kind: 'text', text });
  }
}

/**
 * 把输入框普通文本拆成可编辑链接与文本。只接受 http/https，既识别裸地址，
 * 也识别本编辑器为了保留“显示文本 + 固定地址”而写回的 Markdown 链接。
 */
export function buildPromptLinkParts(text: string): PromptLinkPart[] | null {
  if (!/https?:\/\//i.test(text)) return null;
  const parts: PromptLinkPart[] = [];
  let index = 0;
  let found = false;

  while (index < text.length) {
    const match = earlierMatch(
      findNextMarkdownLink(text, index),
      findNextRawLink(text, index),
    );
    if (!match) {
      pushText(parts, text.slice(index));
      break;
    }
    if (match.start > index) pushText(parts, text.slice(index, match.start));
    parts.push({
      kind: 'link',
      text: match.text,
      href: match.href,
      format: match.format,
    });
    found = true;
    index = match.end;
  }

  return found ? parts : null;
}

/**
 * 识别后统一写为标准 Markdown。界面仍只显示 text，但纯字符串 draft 始终
 * 带着独立 href，避免用户在链接后继续输入时把新字符误并进链接目标。
 */
export function serializePromptLink(text: string, href: string): string {
  return `[${escapePromptLinkLabel(text)}](<${href}>)`;
}
