import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./dist/_worker.js" with { type: "cf-worker" };

// zfb 9 adapter preview. `wrangler.toml` stays for the CI `wrangler deploy` /
// `wrangler versions upload` path. Local `pnpm preview` packages dist/ and
// serves this config through Workerd.
export default defineConfig(({ mode }) => ({
  worker: {
    name: "zudo-codemirror-wisdom",
    entrypoint,
    compatibilityDate: "2024-12-01",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    previewUrls: true,
    env: { ASSETS: bindings.assets() },
    assets: { notFoundHandling: "404-page", runWorkerFirst: false },
    domains:
      mode === "production"
        ? ["zudo-codemirror-wisdom.takazudomodular.com"]
        : [],
  },
}));
