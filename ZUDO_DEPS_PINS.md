# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold
- repo: zudolab/zudo-doc
- what: generated doc-site scaffold, selectively customized and drift-gated
- files: pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root
- track: releases
- pinned: 1add3753a4654054834f7903d51eba4978ec4630 (v17.0.1; published create-zudo-doc@17.0.1)
- updated: 2026-12-14
- notes: Compared published 17.0.1 base/i18n templates with this host. scripts/setup-doc-skill.sh matches 17.0.1 byte for byte (the 10.0.0 recopy was already that text). Doc route stubs were recopied from the 17 content-view templates and re-patched with DocHistoryBoundary via defineChromeBindings, the generator's docHistory post-process. global.css stays allowlisted for Noto/Futura branding and the header-logo font/weight tokens. Every other listed file matches 17.0.1. Preserve short codemirror-wisdom package-script arguments, branding, localized navigation, dark default, omitted themePack (omission resolves to Graphite; do not pin classic or list default with graphite), dynamicPageTransition:false, the CodeMirror IIFE build, and HtmlPreview asset injection. Do not add a direct @takazudo/zdtp pin while designTokenPanel is off. zfb 9 removed the wrangler preview gate. CI deploys with `cf` 1.1.0 and cloudflare.config.ts; wrangler.toml and the wrangler devDependency are gone. Adapter preview uses the same cf CLI. Node 26.15.0 verification: template drift, pin parity, category meta, link tests, format check, zfb check, build (92 pages), html-validate, and check-links passed. wrangler pin extraction warns and passes because the gate string is gone. Preview on port 4321 served Graphite (data-theme-pack=graphite, dark body rgb(36, 38, 41) / rgb(211, 213, 217)).
