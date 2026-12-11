import { describe, expect, it } from 'vitest'
import shippedTranslation from '../../public/apps.es.json?raw'
import shippedCatalog from '../../public/apps.json?raw'
import { CatalogError, parseCatalog } from './parseCatalog'
import { translateCatalog } from './translateCatalog'

const english = parseCatalog(JSON.parse(shippedCatalog))
const shipped = JSON.parse(shippedTranslation)

function withApp(change: (app: Record<string, unknown>) => void) {
  const copy = structuredClone(shipped)
  change(copy.apps[0])
  return copy
}

function errorFor(value: unknown): CatalogError {
  try {
    translateCatalog(english, value)
  } catch (error) {
    expect(error).toBeInstanceOf(CatalogError)
    return error as CatalogError
  }
  throw new Error('expected translateCatalog to throw')
}

describe('translateCatalog', () => {
  it('translates every app that ships with the site', () => {
    const spanish = translateCatalog(english, shipped)
    expect(spanish.site.responseTime).toBe('unos días')
    expect(spanish.site.supportEmail).toBe(english.site.supportEmail)
    spanish.apps.forEach((app, index) => {
      const base = english.apps[index]
      expect(app.slug).toBe(base.slug)
      expect(app.tagline).not.toBe(base.tagline)
      expect(app.privacy.summary).not.toEqual(base.privacy.summary)
      // Everything that isn't text comes from apps.json.
      expect(app.icon).toBe(base.icon)
      expect(app.status).toBe(base.status)
      expect(app.links).toEqual(base.links)
      expect(app.screenshots.map((shot) => shot.src)).toEqual(base.screenshots.map((shot) => shot.src))
      expect(app.privacy.sections.map((section) => section.id)).toEqual(base.privacy.sections.map((section) => section.id))
    })
  })

  it('keeps the English text of an app with no translation yet', () => {
    const spanish = translateCatalog(english, { ...shipped, apps: shipped.apps.slice(1) })
    expect(spanish.apps[0]).toEqual(english.apps[0])
    expect(spanish.apps[1].tagline).not.toBe(english.apps[1].tagline)
  })

  it('names apps.es.json and the field that is wrong', () => {
    const unknown = errorFor(withApp((app) => (app.slug = 'nope')))
    expect(unknown.file).toBe('apps.es.json')
    expect(unknown.message).toBe('apps[0].slug "nope" is not an app in apps.json')

    expect(errorFor(withApp((app) => (app.screenshots = []))).message).toMatch(
      /^apps\[0\]\.screenshots must have \d+ entries, one per screenshot in apps\.json, got 0$/,
    )
    expect(errorFor(withApp((app) => (app.platforms = [{ device: 'mac', requires: 'macOS 15' }]))).message).toMatch(
      /^apps\[0\]\.platforms must list the same devices as apps\.json/,
    )
    expect(errorFor(withApp((app) => delete app.tagline)).message).toBe('apps[0].tagline must be a non-empty string')
    expect(errorFor({ ...shipped, apps: [shipped.apps[0], shipped.apps[0]] }).message).toBe(
      'apps[1].slug "frible" is translated twice',
    )
  })
})
