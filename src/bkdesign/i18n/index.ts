import { useSyncExternalStore } from 'react';

export type BkLocale = 'zh' | 'en' | 'ja';

const DICT: Record<BkLocale, Record<string, string>> = {
  zh: {
    'ui.BkAttachmentTile.removeAttachment': '移除附件',
    'ui.BkCodeInput.digit': '第 {v0} 位验证码',
    'skillPluginCandidate.dismiss': '关闭',
  },
  en: {
    'ui.BkAttachmentTile.removeAttachment': 'Remove attachment',
    'ui.BkCodeInput.digit': 'Digit {v0}',
    'skillPluginCandidate.dismiss': 'Dismiss',
  },
  ja: {
    'ui.BkAttachmentTile.removeAttachment': '添付を削除',
    'ui.BkCodeInput.digit': '{v0} 桁目',
    'skillPluginCandidate.dismiss': '閉じる',
  },
};

function currentLocale(): BkLocale {
  if (typeof document !== 'undefined') {
    const lang = document.documentElement.lang.toLowerCase();
    if (lang.startsWith('en')) return 'en';
    if (lang.startsWith('ja')) return 'ja';
  }
  return 'zh';
}

export function translate(key: string, params?: Record<string, string | number>): string {
  const loc = currentLocale();
  let template = DICT[loc][key] ?? DICT.zh[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return template;
}

function subscribeLocale(cb: () => void): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {};
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  return () => mo.disconnect();
}

export function useI18n(): { locale: BkLocale } {
  const locale = useSyncExternalStore(subscribeLocale, currentLocale, () => 'zh' as BkLocale);
  return { locale };
}

export function useT(): (key: string, params?: Record<string, string | number>) => string {
  useI18n();
  return translate;
}
