import { Link } from 'react-router'
import { AppIcon } from '../components/AppIcon'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Bubble } from '../components/Bubble'
import { Container } from '../components/Container'
import { CopyField } from '../components/CopyField'
import { MessageBuilder } from '../components/MessageBuilder'
import { Panel } from '../components/Panel'
import { useAppFromParams, useCatalog } from '../data/useCatalog'
import { useI18n } from '../i18n/useI18n'
import { mailtoHref } from '../lib/mailto'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFoundPage } from './NotFoundPage'
import { Faq } from '../components/Faq'

export function AppSupportPage() {
  const app = useAppFromParams()
  const { site, apps } = useCatalog()
  const { t, to } = useI18n()
  const text = t.appSupport
  usePageMeta(app ? text.title(app.name) : t.app.notFound, app ? text.description(app.name) : undefined)

  if (!app) return <NotFoundPage />

  return (
    <Container className="grid gap-10">
      <Breadcrumbs
        trail={[{ label: t.layout.apps, to: to('/') }, { label: app.name, to: to(`/apps/${app.slug}`) }, { label: t.app.support }]}
      />

      <header className="grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-7">
        <AppIcon app={app} size="md" />
        <div className="grid gap-3">
          <h1 className="font-display text-[clamp(28px,5vw,48px)] leading-none font-normal uppercase">{text.title(app.name)}</h1>
          <p className="max-w-[60ch] text-[17px] text-muted">{text.intro(app.name, site.responseTime)}</p>
        </div>
      </header>

      <div className="grid items-start gap-gutter lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel as="section" caption={t.message.write} aria-label={t.message.write} padding="lg" className="grid gap-5">
          <p className="max-w-[60ch] text-muted">{t.message.intro}</p>
          <MessageBuilder apps={apps} fallbackEmail={site.supportEmail} fixedApp={app} />
        </Panel>

        <div className="grid gap-gutter">
          <Panel as="section" tone="sky" halftone caption={t.copy.email} captionTone="plain" aria-label={t.copy.email}>
            <Panel padding="md">
              <CopyField
                label={t.copy.supportEmail}
                value={app.supportEmail}
                mailto={mailtoHref({ to: app.supportEmail, subject: t.message.supportSubject(app.name), body: '' })}
              />
            </Panel>
          </Panel>

          {app.faq.length > 0 && (
            <Panel as="section" caption={text.commonQuestions} captionTone="plain" aria-label={text.commonQuestions}>
              <Faq entries={app.faq} />
            </Panel>
          )}

          <Bubble tone="paper">
            {text.privacyBefore}
            <Link to={to(`/apps/${app.slug}/privacy`)} className="font-semibold text-link underline underline-offset-[3px] hover:no-underline">
              {text.privacyLink(app.name)}
            </Link>
            {text.privacyAfter}
          </Bubble>
        </div>
      </div>
    </Container>
  )
}
