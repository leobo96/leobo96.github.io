/**
 * useContent — query-style hook returning all site copy/content.
 *
 * Centralises every data read from content.ts behind a single hook so
 * presentational components consume content through a stable interface
 * instead of importing the POJO directly. Returns a plain object; no
 * state, no effects, no async — pure data access.
 */
import {
  NAV_ITEMS,
  SIGNATURE,
  HOME,
  ABOUT,
  PROJECT_GROUPS,
  NOTES_INTRO,
  NOTES,
  STACK_INTRO,
  STACK,
  STACK_INVENTORY,
  LETTURE,
  FOOTER,
  TOOLKIT,
} from "./model";

export function useContent() {
  return {
    NAV_ITEMS,
    SIGNATURE,
    HOME,
    ABOUT,
    PROJECT_GROUPS,
    NOTES_INTRO,
    NOTES,
    STACK_INTRO,
    STACK,
    STACK_INVENTORY,
    LETTURE,
    FOOTER,
    TOOLKIT,
  };
}
