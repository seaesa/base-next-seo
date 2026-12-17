import 'server-only';

import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';

import { isLocale, type Locale } from './locales';

/** The `[lang]` root param, checked: any server component can call it without prop drilling. */
export async function currentLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}
