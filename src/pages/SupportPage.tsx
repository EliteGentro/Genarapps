import { Link } from 'react-router'
import { AppIcon } from '../components/AppIcon'
import { Container } from '../components/Container'
import { CopyField } from '../components/CopyField'
import { MessageBuilder } from '../components/MessageBuilder'
import { Panel } from '../components/Panel'
import { SectionHeading } from '../components/SectionHeading'
import { useCatalog } from '../data/useCatalog'
import { useI18n } from '../i18n/useI18n'
import { mailtoHref } from '../lib/mailto'
import { usePageMeta } from '../lib/usePageMeta'

export function SupportPage() {
  const { site, apps } = useCatalog()
  const { t, to } = useI18n()
  const text = t.support
  usePageMeta(text.title, text.description)

  return (
    <Container className="grid gap-10">
      <SectionHeading as="h1" description={text.intro(site.responseTime)}>
        {text.title}
      </SectionHeading>

      <div className="grid items-start gap-gutter lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel as="section" caption={t.message.write} aria-label={t.message.write} padding="lg" className="grid gap-5">
          <p className="max-w-[60ch] text-muted">{t.message.intro}</p>
          <MessageBuilder apps={apps} fallbackEmail={site.supportEmail} />
        </Panel>

        <div className="grid gap-gutter">
          <Panel as="section" tone="mint" halftone caption={t.copy.email} captionTone="plain" aria-label={t.copy.email}>
            <Panel padding="md">
              <CopyField
                label={t.copy.supportEmail}
                value={site.supportEmail}
                mailto={mailtoHref({ to: site.supportEmail, subject: t.home.supportSubject, body: '' })}
              />
            </Panel>
          </Panel>

          <Panel as="section" caption={text.oneApp} captionTone="plain" aria-label={text.oneApp}>
            <ul className="grid">
              {apps.map((app) => (
                <li key={app.slug} className="border-b-2 border-line py-3 first:pt-0 last:border-b-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <AppIcon app={app} size="sm" />
                    <div className="grid min-w-0 gap-0.5">
                      <Link
                        to={to(`/apps/${app.slug}/support`)}
                        className="font-bold text-ink underline underline-offset-[3px] hover:no-underline"
                      >
                        {t.appSupport.title(app.name)}
                      </Link>
                      <Link
                        to={to(`/apps/${app.slug}/privacy`)}
                        className="w-fit text-[14px] font-semibold text-link underline underline-offset-[3px] hover:no-underline"
                      >
                        {t.app.privacyPolicy}
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </Container>
  )
}
