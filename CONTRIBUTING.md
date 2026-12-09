# Contributing

AO3 Reader is an Android reading app focused on Archive of Our Own (AO3), built with Kotlin, Jetpack Compose, GeckoView, and React-based internal pages.

## Development Setup

Install internal-page dependencies with pnpm:

```sh
pnpm --dir internal-pages install --frozen-lockfile
```

For changes to internal pages, run the local TypeScript check and production build:

```sh
pnpm --dir internal-pages typecheck
pnpm --dir internal-pages build
```

Android unit tests, lint, and APK builds should run through the repository's GitHub Actions workflow. Push to the `ao3-reader` branch or open a pull request to start CI. CI builds debug APKs only; it does not publish a GitHub Release.

## Generated Files

Internal page source lives under `internal-pages/`. Build output is copied into `app/src/main/assets/`.

Do not edit generated files under `app/src/main/assets/internal/` by hand. Change the TypeScript, TSX, CSS, or public asset source under `internal-pages/`, then run the internal-page build above. Keep `app/src/main/assets/ao3-zh/` intact: it contains AO3 Translator, including the external-image rewriting feature.

## Pull Request Guidelines

- Keep changes focused on AO3 reading, translation, privacy, or Android behavior.
- Explain behavior changes and manual test coverage.
- Include screenshots only when they help review UI changes.
- Avoid unrelated formatting churn.
- Do not commit local build output such as `.gradle/`, `.kotlin/`, `app/build/`, or `screenshots/`.

## AO3 Reader Review Checklist

For reading-related changes, check:

- AO3 work search from the home page and address bar.
- AO3-only external link handling and recent-reading entries.
- Work and chapter navigation, bookmarks, downloads, and offline reading.
- AO3 Translator behavior, especially external-image rewriting.
- Back navigation, tab behavior, and download/update status.
