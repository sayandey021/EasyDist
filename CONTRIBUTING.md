# Contributing to EasyDist

Thanks for your interest in improving EasyDist. This document covers the repository layout,
the local development workflow, and the conventions used for code and content.

## Prerequisites

| Requirement | Version |
| --- | --- |
| Node.js | 20 (see `.nvmrc`); minimum 18.18 |
| npm | 10 or newer |
| Rust | stable toolchain (`rustup default stable`) |
| Windows | 10 version 1809 / 11, for running the Tauri shell |
| WebView2 | preinstalled on Windows 11, Evergreen runtime on Windows 10 |

Please use [EditorConfig](https://editorconfig.org/) capable editor; `.editorconfig` is committed.

## Repository layout

```
src/app/(main)/          Next.js App Router pages - one folder per distribution platform
src/components/          Shared React components (ui/ holds shadcn primitives)
src/lib/                 Desktop bridge, settings, history and crypto helpers
public/                  Static assets served by the app (logos, badges)
assets/                  Design sources - app icons and store submission artwork
docs/                    Long-form documentation, store listing copy, privacy policy
scripts/                 Build, packaging, versioning and cleanup tooling
src-tauri/               Rust shell for the desktop build (Tauri v2)
```

## Development workflow

```bash
npm install          # install dependencies
npm run dev          # browser-only dev server on http://localhost:9002
npm run tauri:dev    # full desktop app with the native shell
```

Before opening a pull request, make sure the same checks that CI runs pass locally:

```bash
npm run typecheck    # tsc --noEmit
npm run build        # Next.js static export into out/
```

## Adding a distribution platform

Each platform is a self-contained route under `src/app/(main)/<slug>/page.tsx`.

1. Create the route folder with a `page.tsx` that follows the structure of a neighbouring
   platform page (header, requirements, wizard steps, fees, links).
2. Add the platform logo to `public/logos/`.
3. Register it in the platform list consumed by `src/components/app-sidebar.tsx` so it appears
   in the sidebar and the dashboard.
4. Cite the official developer documentation in the page content - pricing, revenue share and
   review timelines must be verifiable, not estimated.
5. Add an entry to `CHANGELOG.md` under the current release.

## Build, package and release tooling

| Command | Purpose |
| --- | --- |
| `npm run tauri:build` | Production desktop build |
| `npm run tauri:build:nsis` | Windows NSIS installer |
| `npm run tauri:build:msi` | Windows MSI installer |
| `npm run tauri:build:msix` | Microsoft Store MSIX package via `scripts/build-msix.js` |
| `npm run clean` | Remove build caches, keep installers in `dist/` |
| `npm run clean:all` | Full clean including the Rust target directory |
| `npm run clean:cache` | Windows helper: `scripts/clean.bat` |
| `scripts/change-version.bat` | Interactive version bump across all manifests |

## Conventions

- **TypeScript/React** - 2-space indentation, function components, no `any` in new code.
  `next.config.ts` currently suppresses build-time type errors, so run `npm run typecheck`.
- **Styling** - Tailwind CSS with the shadcn/ui tokens in `src/app/globals.css`. Reuse the
  primitives in `src/components/ui/` rather than adding one-off styles.
- **Rust** - 4-space indentation and `cargo fmt` before committing changes in `src-tauri/`.
- **Commits** - short imperative subject lines, e.g. `Add Xbox ID@Xbox submission guide`.
- **Documentation** - changes to user-visible behaviour update both `CHANGELOG.md` and the
  relevant sections of `README.md`.

## Security and privacy

- Never commit credentials, API tokens or `.env` contents. Environment files are ignored by
  `.gitignore`; templates belong in a reviewed `.env.example` if one is added.
- Do not add analytics, telemetry or remote calls without updating `docs/PRIVACY_POLICY.md`.
- Report security issues privately to the maintainer instead of opening a public issue.

## License

By contributing you agree that your work is licensed under the
[AGPL-3.0 License](LICENSE).
