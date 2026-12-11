export interface Email {
  to: string
  subject: string
  body: string
}

/** Builds a mailto: link. Spaces are encoded as %20 because many mail apps show "+" literally. */
export function mailtoHref({ to, subject, body }: Email): string {
  const params = [`subject=${encodeURIComponent(subject)}`]
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${to}?${params.join('&')}`
}

/** Plain-text version of the email for the clipboard. `labels` names the To and Subject lines. */
export function emailAsText({ to, subject, body }: Email, labels = { to: 'To', subject: 'Subject' }): string {
  return `${labels.to}: ${to}\n${labels.subject}: ${subject}\n\n${body}`
}
