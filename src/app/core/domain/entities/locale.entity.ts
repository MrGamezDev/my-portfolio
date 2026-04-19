/**
 * @domain Locale Entity
 * Defines supported locales and the LocalizedString value object.
 *
 * LocalizedString is used for any content field that must be rendered
 * in the active locale. Pure domain type — zero framework imports.
 */

export type Locale = 'en' | 'es';

/**
 * A bilingual string.
 * Use `LocalizePipe` in templates: `{{ field | localize }}`
 */
export interface LocalizedString {
  readonly en: string;
  readonly es: string;
}

/** Convenience factory */
export function ls(en: string, es: string): LocalizedString {
  return { en, es };
}
