export const LANGS = ["en", "zh", "ja"] as const;
export type Lang = (typeof LANGS)[number];

/** Value for the document's lang attribute. */
export const HTML_LANG: Record<Lang, string> = { en: "en", zh: "zh-Hans", ja: "ja" };
/** Locale used to format dates and amounts. */
export const LOCALE: Record<Lang, string> = { en: "en-US", zh: "zh-CN", ja: "ja-JP" };

const isLang = (v: unknown): v is Lang => (LANGS as readonly string[]).includes(v as string);

/** A saved choice wins; otherwise follow a Chinese or Japanese browser, else English. */
export function resolveLang(stored: string | null | undefined, browser: string | null | undefined): Lang {
  if (isLang(stored)) return stored;
  const b = browser?.toLowerCase() ?? "";
  if (b.startsWith("zh")) return "zh";
  if (b.startsWith("ja")) return "ja";
  return "en";
}
