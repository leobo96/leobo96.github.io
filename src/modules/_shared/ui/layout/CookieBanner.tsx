import { Button, Typography } from "@leobo96/design-system";
import { useCookieConsent } from "../../lib/cookie-consent";
import { useContent } from "./useContent";

/** One line across the bottom edge until the visitor accepts. */
export function CookieBanner() {
  const { consent, accept } = useCookieConsent();
  const { shell } = useContent();

  if (consent !== null) return null;

  return (
    <div className="cookie-bar fixed inset-x-0 bottom-0 z-50">
      <div className="border-0 border-t border-solid border-border-subtle bg-surface-page">
        <div className="flex items-center justify-between gap-12 px-32 py-8 max-phone:px-20">
          <p>
            <Typography
              preset="small"
              fontVariant="mono"
              tone="secondary"
              as="span"
            >
              {shell.notice}
            </Typography>
          </p>
          <Button onClick={accept}>{shell.accept}</Button>
        </div>
      </div>
    </div>
  );
}
