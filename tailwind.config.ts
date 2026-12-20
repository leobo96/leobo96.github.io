import { type Config } from "tailwindcss";
import path from "node:path";

// Real path to the design-system source
const designSystemSrc = path.resolve(__dirname, "../design-system/src");

export default {
  content: [
    "./src/**/*.{ts,tsx}",
    `${designSystemSrc}/**/*.{ts,tsx}`,
  ],
} satisfies Config;