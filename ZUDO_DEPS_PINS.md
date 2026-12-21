# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold
- repo: zudolab/zudo-doc
- what: generated doc-site scaffold, selectively customized and drift-gated
- files: pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root
- track: releases
- pinned: b0f0fb050e16a83dac27368819f80029cb735ed2 (v19.1.1; published create-zudo-doc@19.1.1)
- updated: 2026-12-21
- notes: Compared published 17.0.1 and 19.1.1 base/i18n templates; the vendored file set is byte-identical across those releases, so no recopy was needed. scripts/setup-doc-skill.sh matches 19.1.1 byte for byte. Doc route stubs remain the 17 content-view templates re-patched with DocHistoryBoundary via defineChromeBindings, the generator's docHistory post-process. global.css stays allowlisted for Noto/Futura branding and the header-logo font/weight tokens. Every other listed file matches 19.1.1. Preserve short codemirror-wisdom package-script arguments, branding, localized navigation, dark default, omitted themePack (omission resolves to Graphite; do not pin classic or list default with graphite), dynamicPageTransition:false, the CodeMirror IIFE build, and HtmlPreview asset injection. Do not add a direct @takazudo/zdtp pin while designTokenPanel is off. Custom `logo: "/img/logo.svg"` keeps the 18.0.0 auto-logo glyph change from affecting this site. zfb 10 writes decoded UTF-8 output paths; this site has no percent-encoded route filenames. CI deploys with `cf` 1.1.0 and cloudflare.config.ts. Adapter preview uses the same cf CLI. Node 26.15.1 verification: template drift, pin parity, category meta, link tests, format check, zfb check, build (92 pages), html-validate, and check-links passed. wrangler pin extraction warns and passes because the gate string is gone. Built `/docs/overview/` has `data-theme-pack=graphite` and loads `/theme-packs/graphite/pack.css?v=1.0.0`.
