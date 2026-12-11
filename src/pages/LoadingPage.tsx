import { Container } from '../components/Container'
import { SiteFrame } from '../components/Layout'
import { Mark } from '../components/Mark'
import { useI18n } from '../i18n/useI18n'

/** Shown while apps.json downloads on the first visit. */
export function LoadingPage() {
  const { t } = useI18n()
  return (
    <SiteFrame>
      <Container>
        <div role="status" className="grid min-h-[40vh] place-items-center content-center gap-4">
          <Mark size={72} className="motion-safe:animate-pulse" />
          <p className="font-mono text-[12px] tracking-[.12em] text-muted uppercase">{t.loading}</p>
        </div>
      </Container>
    </SiteFrame>
  )
}
