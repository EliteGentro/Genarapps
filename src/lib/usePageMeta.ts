import { useEffect } from 'react'
import { useI18n } from '../i18n/useI18n'

const SITE_NAME = 'GenarApps'

/** Sets the document title ("Page · GenarApps") and meta description for the current page, in its language. */
export function usePageMeta(title: string | null, description?: string): void {
  const { t } = useI18n()
  const fallbackTitle = `${SITE_NAME} · ${t.site.tagline}`
  const content = description ?? t.site.description

  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : fallbackTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', content)
  }, [title, content, fallbackTitle])
}
