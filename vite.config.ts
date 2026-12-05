// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import path from "node:path";

// React Email's htmlparser2 needs entities v4.5.0; pin its imports to the hoisted copy.
const entitiesAlias = [
  {
    find: "entities/lib/decode.js",
    replacement: path.resolve(process.cwd(), "node_modules/entities/lib/decode.js"),
  },
  {
    find: "entities/lib/encode.js",
    replacement: path.resolve(process.cwd(), "node_modules/entities/lib/encode.js"),
  },
  { find: /^entities$/, replacement: path.resolve(process.cwd(), "node_modules/entities") },
];

// BUILD_STATIC=true produces a fully prerendered static site (for GitHub Pages).
// It skips the nitro Cloudflare worker build, whose bundle cannot boot in the
// Node preview server TanStack Start uses for prerendering. Lovable builds keep
// the default SSR + nitro behavior.
const isStaticBuild = process.env["BUILD_STATIC"] === "true";

export default defineConfig({
  ...(isStaticBuild ? { nitro: false } : {}),
  vite: {
    ...(isStaticBuild ? { base: "/" } : {}),
    resolve: { alias: entitiesAlias },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isStaticBuild
      ? {
          prerender: { enabled: true },
          basename: "/",
        }
      : {}),
  },
});
