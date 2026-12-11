export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]

/** English pages live at the root ("/apps/frible"); Spanish pages under "/es" ("/es/apps/frible"). */
const SPANISH_PREFIX = /^\/es(?=\/|$)/

export function localeFromPath(pathname: string): Locale {
  return SPANISH_PREFIX.test(pathname) ? 'es' : 'en'
}

/** Turns a site path ("/apps/frible") into the path for that locale ("/es/apps/frible" in Spanish). */
export function localizePath(locale: Locale, path: string): string {
  if (locale === 'en') return path
  return path === '/' ? '/es' : `/es${path}`
}

/** The same page in another language: "/es/apps/frible/privacy" → "/apps/frible/privacy" for English. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(target, pathname.replace(SPANISH_PREFIX, '') || '/')
}
