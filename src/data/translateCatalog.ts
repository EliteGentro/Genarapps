import { CatalogError, list, object, optionalList, readFaq, readPlatform, readPrivacy, string } from './parseCatalog'
import type { AppEntry, Catalog } from './types'

export const TRANSLATION_FILE = 'apps.es.json'

function readScreenshotText(value: unknown, path: string): { caption: string; alt: string } {
  const shot = object(value, path)
  return { caption: string(shot.caption, `${path}.caption`), alt: string(shot.alt, `${path}.alt`) }
}

/** Reads one app's translated text and lays it over the English entry. Fields that aren't text (icon, status, links…) stay as in apps.json. */
function translateApp(base: AppEntry, value: unknown, path: string): AppEntry {
  const app = object(value, path)

  const platforms = list(app.platforms, `${path}.platforms`, readPlatform)
  const devices = (entries: { device: string }[]) => entries.map((entry) => entry.device).join(', ')
  if (devices(platforms) !== devices(base.platforms)) {
    throw new CatalogError(`${path}.platforms`, `must list the same devices as apps.json, in the same order (${devices(base.platforms)})`)
  }

  const screenshots = optionalList(app.screenshots, `${path}.screenshots`, readScreenshotText)
  if (screenshots.length !== base.screenshots.length) {
    throw new CatalogError(
      `${path}.screenshots`,
      `must have ${base.screenshots.length} entries, one per screenshot in apps.json, got ${screenshots.length}`,
    )
  }

  const languages = optionalList(app.languages, `${path}.languages`, string)
  if (base.languages.length > 0 && languages.length === 0) {
    throw new CatalogError(`${path}.languages`, 'is missing; apps.json lists languages for this app')
  }
  const faq = optionalList(app.faq, `${path}.faq`, readFaq)
  if (base.faq.length > 0 && faq.length === 0) {
    throw new CatalogError(`${path}.faq`, 'is missing; apps.json has questions for this app')
  }

  return {
    ...base,
    tagline: string(app.tagline, `${path}.tagline`),
    description: list(app.description, `${path}.description`, string),
    category: string(app.category, `${path}.category`),
    languages,
    platforms: base.platforms.map((platform, index) => ({ ...platform, requires: platforms[index].requires })),
    features: list(app.features, `${path}.features`, string),
    screenshots: base.screenshots.map((shot, index) => ({ ...shot, ...screenshots[index] })),
    privacy: readPrivacy(app.privacy, `${path}.privacy`),
    faq,
  }
}

function translate(base: Catalog, value: unknown): Catalog {
  const root = object(value, TRANSLATION_FILE)
  const site = object(root.site, 'site')
  const translations = new Map<string, AppEntry>()

  list(root.apps, 'apps', (item, path) => {
    const slug = string(object(item, path).slug, `${path}.slug`)
    const app = base.apps.find((candidate) => candidate.slug === slug)
    if (!app) throw new CatalogError(`${path}.slug`, `"${slug}" is not an app in apps.json`)
    if (translations.has(slug)) throw new CatalogError(`${path}.slug`, `"${slug}" is translated twice`)
    translations.set(slug, translateApp(app, item, path))
  })

  return {
    site: { ...base.site, responseTime: string(site.responseTime, 'site.responseTime') },
    // An app with no translation yet keeps its English text.
    apps: base.apps.map((app) => translations.get(app.slug) ?? app),
  }
}

/** Validates the raw contents of apps.es.json and returns the Spanish catalog. Errors name apps.es.json as the file. */
export function translateCatalog(base: Catalog, value: unknown): Catalog {
  try {
    return translate(base, value)
  } catch (error) {
    if (error instanceof CatalogError) {
      throw new CatalogError(error.path, error.problem, TRANSLATION_FILE)
    }
    throw error
  }
}
