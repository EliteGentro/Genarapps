import type { Device } from '../data/types'
import { MESSAGES } from '../i18n/messages'
import type { Locale } from '../i18n/locale'

const DATE_FORMATS = new Map<Locale, Intl.DateTimeFormat>()

/** "2026-10-06" → "October 6, 2026" in English, "6 de octubre de 2026" in Spanish. */
export function formatDate(isoDate: string, locale: Locale = 'en'): string {
  let format = DATE_FORMATS.get(locale)
  if (!format) {
    format = new Intl.DateTimeFormat(MESSAGES[locale].dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    DATE_FORMATS.set(locale, format)
  }
  return format.format(new Date(`${isoDate}T00:00:00Z`))
}

/** Device names are the same in English and Spanish. */
export const DEVICE_LABELS: Record<Device, string> = {
  iphone: 'iPhone',
  ipad: 'iPad',
  mac: 'Mac',
  'apple-watch': 'Apple Watch',
  'apple-vision': 'Apple Vision Pro',
  android: 'Android',
  web: 'Web',
}

/** "01", "02", … for screenshot and issue numbers. */
export function twoDigits(value: number): string {
  return String(value).padStart(2, '0')
}
