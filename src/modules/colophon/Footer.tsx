import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import { MilanTime } from "@leobo96/design-system/src/components/MilanTime";
import { SignatureRule } from "@leobo96/design-system/src/components/SignatureRule";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
import { useContent } from "#/modules/_shared/lib/content/useContent";

/* The footer: the sticky stack position, the plate and hairline, then the padded
   body that carries the footer text role. */
const FOOTER_PLACE = "relative z-footer";
const FOOTER_LOOK =
  "border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail:**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent";
const FOOTER_BODY = "py-16 max-rail:pt-28 max-rail:pb-32";

/* Page grid shared with the page container: reading column plus rail. */
const PAGE_GRID =
  "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-page-gap px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";

/**
 * Page footer: signature + contacts + colophon, aligned to the reading column
 * (not centred). Desktop: hairline + colophon on the page surface — no slab,
 * no signature fragment, contacts stay in the rail's Elsewhere. At <=1024px
 * the slab returns with the full LB signature above the contacts. Sits above
 * the fixed rail, whose height reserves this footer (z-60).
 */
export function Colophon() {
  const { SIGNATURE, ABOUT, FOOTER } = useContent();
  return (
    <footer className={FOOTER_PLACE}>
      <div className={FOOTER_LOOK}>
        <div className={cx(FOOTER_BODY, typeRole("footerText"))}>
          {/* Aligned to the reading column, not centred. Desktop
              (review-90): hairline + colophon on the page surface —
              no slab, no signature fragment, contacts stay in the
              rail's Elsewhere. At <=1024px the slab returns with the
              full LB signature (same stacked form as everywhere)
              above the contacts. Sits above the fixed rail, whose
              height reserves this footer (z-60). */}
          <div className={PAGE_GRID}>
            <div className="col-start-1 min-w-size-0">
              <p
                className="mb-12 flex flex-col items-start rail:hidden print:flex"
                aria-hidden="true"
              >
                <Typography as="span" preset="footerSignatureMark">
                  {SIGNATURE.mark}
                </Typography>
                <span className="mt-8">
                  <SignatureRule />
                </span>
                <span className={cx("mt-4", typeRole("footerSignatureNote"))}>
                  {SIGNATURE.note}
                </span>
              </p>
              <nav
                className={cx(
                  "hidden max-rail:flex flex-wrap gap-x-28 gap-y-4 max-phone:gap-x-16 print:flex",
                  typeRole("footerNav"),
                )}
                aria-label="Elsewhere"
              >
                {ABOUT.links.map((link) => (
                  <ExternalLink
                    key={link.href}
                    className={cx(
                      "inline-flex min-h-size-44 items-center",
                      typeRole("footerLink"),
                    )}
                    href={link.href}
                  >
                    {link.label}
                    <Icon id="external" />
                  </ExternalLink>
                ))}
              </nav>
              <p className={cx("max-rail:mt-8", typeRole("footerColophon"))}>
                {FOOTER.colophon} <MilanTime place="footer" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
