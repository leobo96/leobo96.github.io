import type { SVGProps } from "react";

export type IconId =
  | "rail-home"
  | "rail-about"
  | "rail-projects"
  | "rail-notes"
  | "rail-stack"
  | "rail-letture";

const ICON_PATHS: Record<IconId, string> = {
  "rail-home":
    "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1",
  "rail-about":
    "M19 21l-7-5 7-5M5 21l14-2m-13 0l7-5 7 5M5 10l14 2",
  "rail-projects":
    "M20 6.9A9 9 0 005 19c0 .55.113 1.063.297 1.557L9.17 19.5l4.283-1.17L20 10.15V6.9zM15.15 5.27a1 1 0 01.282.636V7c0 .552-.448 1-1 1h-4c-.552 0-1-.448-1-1V4.207c0-.237.113-.448.282-.636l1.414-1.414A1 1 0 0110.586 2h4c.272 0 .534.113.732.296l1.414 1.414a1 1 0 01.282.636z",
  "rail-notes":
    "M4 7h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V9c0-1.1.9-2 2-2zm0 0v2.5c0 .134.053.264.144.356l2.678 2.678c.103.103.244.156.391.156h2.5c.35 0 .664-.181.842-.48l3.707-3.707a1 1 0 00.156-.391V7h4v2.5c0 .134.053.264.144.356l2.678 2.678c.103.103.244.156.391.156H20c.147 0 .288-.053.391-.156l3.707-3.707a1 1 0 00.156-.391V9c0-1.1-.9-2-2-2H4z",
  "rail-stack":
    "M20 6.9A9 9 0 005 19c0 .55.113 1.063.297 1.557L9.17 19.5l4.283-1.17L20 10.15V6.9zM15.15 5.27a1 1 0 01.282.636V7c0 .552-.448 1-1 1h-4c-.552 0-1-.448-1-1V4.207c0-.237.113-.448.282-.636l1.414-1.414A1 1 0 0110.586 2h4c.272 0 .534.113.732.296l1.414 1.414a1 1 0 01.282.636z",
  "rail-letture": "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
};

export type IconProps = Omit<SVGProps<SVGSVGElement>, "id"> & {
  id: IconId;
  width?: number | string;
  height?: number | string;
  className?: string;
};

export function Icon({
  id,
  width = 14,
  height = 14,
  className,
  ...props
}: IconProps) {
  const d = ICON_PATHS[id];
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`ml-[4px] text-text-secondary shrink-0 ${className ?? ""}`}
      aria-hidden="true"
      {...props}
    >
      <path d={d} />
    </svg>
  );
}
