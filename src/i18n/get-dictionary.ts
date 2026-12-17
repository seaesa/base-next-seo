import 'server-only';

import { en } from './dictionaries/en';
import { type Dictionary, vi } from './dictionaries/vi';
import type { Locale } from './locales';

/** `vi` is the source: every other locale must match its shape (checked by the type). */

const DICTIONARIES: Record<Locale, Dictionary> = { vi, en };

export const getDictionary = (locale: Locale): Dictionary => DICTIONARIES[locale];

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replaceAll(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
