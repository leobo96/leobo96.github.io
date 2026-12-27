// Client entry for `vite dev`. The production SSG build is driven by the
// @tanstack/react-start Vite plugin (vite.config.ts), which generates its own
// entry and prerenders every route to static HTML in dist/client/.
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "#/router";

const router = getRouter();
const root = document.getElementById("root");
if (!root) throw new Error("No #root element found");
ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
