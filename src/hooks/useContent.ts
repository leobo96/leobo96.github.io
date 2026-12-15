import { copy } from "../copy";

export function useNotes() {
  return copy.notes;
}

export function useLetture() {
  return copy.letture.areas;
}

export function useStackData() {
  return copy.stack;
}
