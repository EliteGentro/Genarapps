import type { LoaderFunctionArgs } from 'react-router'
import { localeFromPath, type Locale } from '../i18n/locale'
import { MESSAGES } from '../i18n/messages'
import { parseCatalog } from './parseCatalog'
import { TRANSLATION_FILE, translateCatalog } from './translateCatalog'
import type { Catalog } from './types'

export const CATALOG_URL = `${import.meta.env.BASE_URL}apps.json`
export const TRANSLATION_URL = `${import.meta.env.BASE_URL}${TRANSLATION_FILE}`

/** The catalog in every language. Both files are small, so switching language never waits for a download. */
export type Catalogs = Record<Locale, Catalog>

/** Thrown when apps.json or apps.es.json cannot be downloaded or is not valid JSON. */
export class CatalogFetchError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CatalogFetchError'
  }
}

async function fetchJson(url: string, file: string, locale: Locale): Promise<unknown> {
  const text = MESSAGES[locale].fetch
  let response: Response
  try {
    response = await fetch(url, { headers: { Accept: 'application/json' } })
  } catch {
    throw new CatalogFetchError(text.offline)
  }
  if (!response.ok) throw new CatalogFetchError(text.http(response.status))

  try {
    return await response.json()
  } catch {
    throw new CatalogFetchError(text.invalid(file))
  }
}

/** Route loader: downloads public/apps.json and public/apps.es.json and validates them. */
export async function loadCatalog({ request }: LoaderFunctionArgs): Promise<Catalogs> {
  // Error messages follow the language of the page being opened.
  const locale = localeFromPath(new URL(request.url).pathname)
  const [english, spanish] = await Promise.all([
    fetchJson(CATALOG_URL, 'apps.json', locale),
    fetchJson(TRANSLATION_URL, TRANSLATION_FILE, locale),
  ])
  const en = parseCatalog(english)
  return { en, es: translateCatalog(en, spanish) }
}
