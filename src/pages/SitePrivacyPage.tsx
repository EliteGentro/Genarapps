import { Container } from '../components/Container'
import { CopyField } from '../components/CopyField'
import { Panel } from '../components/Panel'
import { SectionHeading } from '../components/SectionHeading'
import { useCatalog } from '../data/useCatalog'
import { useI18n } from '../i18n/useI18n'
import { formatDate } from '../lib/format'
import { mailtoHref } from '../lib/mailto'
import { usePageMeta } from '../lib/usePageMeta'

const UPDATED = '2026-10-06'

/** Privacy notice for this website itself. Each app has its own policy. The text lives in src/i18n/messages.ts. */
export function SitePrivacyPage() {
  const { site } = useCatalog()
  const { locale, t } = useI18n()
  const text = t.sitePrivacy
  usePageMeta(text.title, text.description)

  return (
    <Container className="grid gap-10">
      <div className="grid gap-4">
        <SectionHeading as="h1">{text.title}</SectionHeading>
        <p className="font-mono text-[13px] tracking-[.06em] text-muted uppercase">
          {t.privacy.lastUpdated} {formatDate(UPDATED, locale)}
        </p>
      </div>

      <Panel padding="lg" className="prose-comic grid gap-8 text-[16px] leading-relaxed">
        {text.sections.map((section) => (
          <section key={section.title} className="grid gap-3">
            <h2 className="text-[22px] leading-tight font-extrabold">{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <section className="grid gap-3">
          <h2 className="text-[22px] leading-tight font-extrabold">{t.privacy.contact}</h2>
          <CopyField
            label={t.copy.email}
            value={site.supportEmail}
            mailto={mailtoHref({ to: site.supportEmail, subject: text.subject, body: '' })}
            className="max-w-xl"
          />
        </section>
      </Panel>
    </Container>
  )
}
