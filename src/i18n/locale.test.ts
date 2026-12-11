import { describe, expect, it } from 'vitest'
import { localeFromPath, localizePath, switchLocalePath } from './locale'

describe('locale paths', () => {
  it('reads Spanish only from an /es path segment', () => {
    expect(localeFromPath('/es')).toBe('es')
    expect(localeFromPath('/es/apps/frible')).toBe('es')
    expect(localeFromPath('/')).toBe('en')
    expect(localeFromPath('/essentials')).toBe('en')
    expect(localeFromPath('/apps/es')).toBe('en')
  })

  it('builds links for each language', () => {
    expect(localizePath('en', '/support')).toBe('/support')
    expect(localizePath('es', '/support')).toBe('/es/support')
    expect(localizePath('es', '/')).toBe('/es')
  })

  it('finds the same page in the other language', () => {
    expect(switchLocalePath('/apps/frible/privacy', 'es')).toBe('/es/apps/frible/privacy')
    expect(switchLocalePath('/es/apps/frible/privacy', 'en')).toBe('/apps/frible/privacy')
    expect(switchLocalePath('/es', 'en')).toBe('/')
    expect(switchLocalePath('/es/', 'en')).toBe('/')
    expect(switchLocalePath('/', 'es')).toBe('/es')
  })
})
