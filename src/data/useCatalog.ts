import { useParams, useRouteLoaderData } from 'react-router'
import { useLocale } from '../i18n/useI18n'
import type { Catalogs } from './loadCatalog'
import type { AppEntry, Catalog } from './types'

export const ROOT_ROUTE_ID = 'root'

/** The catalog in the current page's language. */
export function useCatalog(): Catalog {
  const catalogs = useRouteLoaderData(ROOT_ROUTE_ID) as Catalogs | undefined
  const locale = useLocale()
  if (!catalogs) throw new Error('useCatalog must be used inside the root route')
  return catalogs[locale]
}

/** The app named by the :slug route param, or undefined when no app matches. */
export function useAppFromParams(): AppEntry | undefined {
  const { slug } = useParams()
  return useCatalog().apps.find((app) => app.slug === slug)
}
