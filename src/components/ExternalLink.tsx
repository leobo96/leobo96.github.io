import { type Role, Typography, type TypographyProps } from "./Typography";

/** External links open in a new tab (Leonardo, 15 Dec 2026). The text
 *  inside carries its own Typography role; the link sets behaviour, layout
 *  (props) and look (className), and takes a role only when the link owns
 *  its type (`preset`). */
export function ExternalLink({
  preset = "flow",
  ...props
}: Omit<TypographyProps<"a">, "as" | "preset" | "target" | "rel"> & {
  preset?: Role;
}) {
  return (
    <Typography
      {...props}
      as="a"
      preset={preset}
      target="_blank"
      rel="noopener noreferrer"
    />
  );
}
