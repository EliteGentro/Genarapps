import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Panel } from '../components/Panel'
import { useI18n } from '../i18n/useI18n'
import { usePageMeta } from '../lib/usePageMeta'

export function NotFoundPage() {
  const { t, to } = useI18n()
  const text = t.notFound
  usePageMeta(text.title)

  return (
    <Container>
      <Panel tone="sky" halftone padding="lg" caption="Error 404" captionTone="plain" className="grid max-w-3xl gap-5">
        <h1 className="font-display text-[clamp(32px,6vw,56px)] leading-none font-normal uppercase">{text.heading}</h1>
        <p className="max-w-[52ch] text-[17px]">{text.text}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to={to('/')} tone="mint">
            {text.seeAll}
          </ButtonLink>
          <ButtonLink to={to('/support')} tone="ghost">
            {t.app.getSupport}
          </ButtonLink>
        </div>
      </Panel>
    </Container>
  )
}
