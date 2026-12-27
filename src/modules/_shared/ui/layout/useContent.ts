import { useLocale } from "#/modules/_shared/lib/locale";
import { CONTENT } from "./model";

/** The page's copy in the language of its address. */
export function useContent() {
  return CONTENT[useLocale()];
}
