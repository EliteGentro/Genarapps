import { useLocation } from 'react-router'
import { localeFromPath, localizePath, type Locale } from './locale'
import { MESSAGES, type Messages } from './messages'

export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname)
}

/** The current page's locale, its interface text, and `to()` for building links that stay in that language. */
export function useI18n(): { locale: Locale; t: Messages; to: (path: string) => string } {
  const locale = useLocale()
  return { locale, t: MESSAGES[locale], to: (path) => localizePath(locale, path) }
}
