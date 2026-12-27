import { createFileRoute } from "@tanstack/react-router";

import Home from "#/app/home";
import { pageHead } from "#/modules/_shared/lib/page-head";

export const Route = createFileRoute("/")({
  head: () => pageHead("en"),
  component: Home,
});
