import { useSyncExternalStore } from "react";

/* One store, so accepting in the banner starts tracking on the same page. */
const KEY = "cookie-consent";
const listeners = new Set<() => void>();

function read(): boolean | null {
  const stored = localStorage.getItem(KEY);
  return stored === "true" ? true : stored === "false" ? false : null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function accept() {
  localStorage.setItem(KEY, "true");
  listeners.forEach((listener) => listener());
}

export function useCookieConsent() {
  const consent = useSyncExternalStore(subscribe, read, () => null);
  return { consent, accept };
}
