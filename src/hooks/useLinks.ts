import { copy } from "../copy";

export function useNavLinks() {
  return copy.rail.navLinks;
}

export function useExternalLinks() {
  return copy.footer.external;
}
