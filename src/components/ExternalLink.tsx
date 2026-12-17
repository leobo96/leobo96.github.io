/** External links open in a new tab (Leonardo, 15 Dec 2026). Spread these on the
 *  native `<a>`: the link's hit box is its own layout, its text a Typography
 *  role inside it, so there is no link component to take a class. */
export const EXTERNAL_LINK = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
