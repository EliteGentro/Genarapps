import { Link } from 'react-router'
import { AppIcon } from '../components/AppIcon'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Container } from '../components/Container'
import { CopyField } from '../components/CopyField'
import { Panel } from '../components/Panel'
import { useAppFromParams } from '../data/useCatalog'
import { useI18n } from '../i18n/useI18n'
import { formatDate } from '../lib/format'
import { mailtoHref } from '../lib/mailto'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFoundPage } from './NotFoundPage'

const CONTACT_ID = 'contact'

export function PrivacyPage() {
  const app = useAppFromParams()
  const { locale, t, to } = useI18n()
  const text = t.privacy
  usePageMeta(
    app ? text.title(app.name) : t.app.notFound,
    app ? text.description(app.name, formatDate(app.privacy.updated, locale)) : undefined,
  )

  if (!app) return <NotFoundPage />

  const { privacy } = app
  const toc = [...privacy.sections.map(({ id, title }) => ({ id, title })), { id: CONTACT_ID, title: text.contact }]

  return (
    <Container className="grid gap-10">
      <Breadcrumbs
        trail={[{ label: t.layout.apps, to: to('/') }, { label: app.name, to: to(`/apps/${app.slug}`) }, { label: text.crumb }]}
      />

      <header className="grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-7">
        <AppIcon app={app} size="md" />
        <div className="grid gap-3">
          <h1 className="font-display text-[clamp(28px,5vw,48px)] leading-none font-normal uppercase">
            {text.title(app.name)}
          </h1>
          <p className="font-mono text-[13px] tracking-[.06em] text-muted uppercase">
            {text.lastUpdated} <time dateTime={privacy.updated}>{formatDate(privacy.updated, locale)}</time>
          </p>
        </div>
      </header>

      <div className="grid items-start gap-gutter lg:grid-cols-[230px_minmax(0,1fr)]">
        <nav aria-label={text.onThisPage} className="lg:sticky lg:top-6">
          <Panel tone="paper" padding="none" className="p-4">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-[.12em] text-muted uppercase">{text.onThisPage}</p>
            <ol className="grid gap-1.5 text-[15px]">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="font-semibold text-link underline underline-offset-[3px] hover:no-underline">
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </Panel>
        </nav>

        <article className="grid min-w-0 gap-gutter">
          <Panel tone="mint" halftone caption={text.shortVersion} captionTone="plain" aria-label={text.summary}>
            <ul className="square-list text-[17px] font-semibold [--bullet:var(--panel)]">
              {privacy.summary.map((point) => (
                <li key={point}>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel padding="lg" className="grid gap-10">
            {privacy.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="grid scroll-mt-6 gap-3">
                <h2 id={`${section.id}-title`} className="text-[22px] leading-tight font-extrabold">
                  {section.title}
                </h2>
                <div className="prose-comic grid gap-3 text-[16px] leading-relaxed">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.items.length > 0 && (
                    <ul className="square-list">
                      {section.items.map((item) => (
                        <li key={item}>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <section id={CONTACT_ID} aria-labelledby="contact-title" className="grid scroll-mt-6 gap-3">
              <h2 id="contact-title" className="text-[22px] leading-tight font-extrabold">
                {text.contact}
              </h2>
              <p className="prose-comic">{text.contactText(app.name)}</p>
              <CopyField
                label={text.contactLabel}
                value={app.supportEmail}
                mailto={mailtoHref({ to: app.supportEmail, subject: t.message.privacySubject(app.name), body: '' })}
                className="max-w-xl"
              />
            </section>
          </Panel>

          <p className="text-muted">
            {text.backTo} <Link to={to(`/apps/${app.slug}`)} className="font-semibold text-link underline underline-offset-[3px] hover:no-underline">{app.name}</Link>
            {' · '}
            <Link to={to(`/apps/${app.slug}/support`)} className="font-semibold text-link underline underline-offset-[3px] hover:no-underline">
              {t.appSupport.title(app.name)}
            </Link>
          </p>
        </article>
      </div>
    </Container>
  )
}
