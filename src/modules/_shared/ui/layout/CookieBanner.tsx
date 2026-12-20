import { useCookieConsent } from "../../lib/cookie-consent"

export function CookieBanner() {
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border-subtle bg-surface-page p-16 text-center text-text-secondary">
      <div className="mx-auto max-w-measure flex flex-col items-center gap-8 px-16">
        <p className="text-13 leading-150">
          We use cookie-free analytics to understand page traffic.
        </p>
        <button
          onClick={accept}
          className="rounded border border-border-subtle bg-surface-card px-16 py-4 text-13 text-text-primary hover:bg-surface-hover"
        >
          Accept
        </button>
      </div>
    </div>
  )
}
