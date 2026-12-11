import { Link, useLocation } from 'react-router'
import { switchLocalePath } from '../i18n/locale'
import { useI18n } from '../i18n/useI18n'

/** Links to the same page in the other language. It names that language in that language: "Español" or "English". */
export function LanguageSwitch() {
  const { pathname, hash } = useLocation()
  const { locale, t } = useI18n()
  const target = locale === 'en' ? 'es' : 'en'

  return (
    <Link
      to={`${switchLocalePath(pathname, target)}${hash}`}
      lang={t.layout.switchLang}
      hrefLang={t.layout.switchLang}
      aria-label={t.layout.switchAria}
      className="surface inline-flex min-h-9 items-center border-2 border-line bg-panel px-2.5 font-mono text-[11px] font-medium tracking-[.1em] text-ink no-underline uppercase shadow-chip transition-[translate,box-shadow] duration-75 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
    >
      {t.layout.switchLabel}
    </Link>
  )
}
