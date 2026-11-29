# Building and releasing

How to build the package, check it, and release a new version. For installing it in an app, see
the [README](../README.md#installation).

A release is a git tag (`v0.2.0`). There is no npm registry: apps install the tag straight from
GitHub, and npm builds the package on their machine during the install.

## How it works

```
 This repo                                     An app
 ─────────                                     ──────
 commit → npm version minor → tag v0.2.0       npm install "github:vlad-kyrpa/myralios-ui#semver:^0.2.0"
          git push --follow-tags  ──────────►    1. lists the repo's tags, picks the newest match
                                                 2. clones that commit into a temp folder
                                                 3. installs this repo's devDependencies
                                                 4. runs "prepare" → npm run build:lib → dist/
                                                 5. keeps only "files": dist/, README, CHANGELOG
                                                 6. puts it in node_modules/myralios-ui
                                                 7. package-lock.json pins the exact commit
```

### What `npm run build:lib` does

| Step | Tool       | From                                          | Produces                                                         |
| ---- | ---------- | --------------------------------------------- | ---------------------------------------------------------------- |
| 1    | Vite       | `src/package.ts` (public API + global styles) | `dist/index.js`: every component, one ES module                  |
|      |            |                                               | `dist/styles.css`: tokens, reset and all component CSS, one file |
| 2    | TypeScript | `src/index.ts` (public API only)              | `dist/types/`: declarations, entry `dist/types/index.d.ts`       |

Details that matter:

- **React is not bundled.** It is a peer dependency, so the app's single copy is used.
- **`'use client'`** is the first line of `dist/index.js`, so the Next.js App Router accepts it.
- **Two entry files**, because the declarations must not contain the CSS import: apps' TypeScript
  can't resolve it. `src/index.ts` is the public API; `src/package.ts` adds the styles for Vite.
- **The public API is exactly what `src/index.ts` exports.** Anything else is private and can change
  in any release.
- **CSS modules** get hashed class names; the hashes are consistent within one build.
- **`light-dark()`** is rewritten by Lightning CSS into a variable-based form for older browsers.
  Theme switching works the same.
- The **`exports`** map in `package.json` points `myralios-ui` at `dist/index.js` (types:
  `dist/types/index.d.ts`) and `myralios-ui/styles.css` at `dist/styles.css`. Nothing else in the
  package can be imported.

### Files involved

| File                       | Role                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `src/index.ts`             | Public API; source of the type declarations                                          |
| `src/package.ts`           | Build entry: public API + `styles/styles.css`                                        |
| `vite.lib.config.ts`       | Package build (ESM, one CSS file, React external, `'use client'` banner)             |
| `tsconfig.build.json`      | Declarations into `dist/types/`                                                      |
| `vite.config.ts`           | Demo app, built into `dist-demo/`, never into `dist/`                                |
| `package.json`             | `version`, `exports`, `files`, peer dependencies, `prepare` → `build:lib`, `private` |
| `CHANGELOG.md`             | What changed in each version                                                         |
| `.github/workflows/ci.yml` | Checks every push to `main`, every pull request and every `v*` tag                   |

`"private": true` only blocks `npm publish`, so nothing reaches the npm registry by accident.
Installing from git is not affected.

## Building locally

```sh
npm install              # also runs "prepare", so dist/ is built
npm run build:lib        # rebuild dist/ after changes
npm pack --dry-run       # list exactly what an app would receive
```

Before tagging, check the same things CI checks:

```sh
npm run format:check && npm run icons:check && npm run typecheck && npm run build && npm run build:lib
```

### Trying the build in an app before releasing

Either point the app at this folder (live, see below), or install the exact package an app would get:

```sh
npm pack                                             # creates myralios-ui-0.2.0.tgz
cd ../my-app && npm install ../myralios-ui/myralios-ui-0.2.0.tgz
```

### Developing the library and an app together

1. Here: `npm run build:lib -- --watch` (rebuilds `dist/` on every save).
2. In the app's `package.json`: `"myralios-ui": "file:../myralios-ui"`, then `npm install`.
3. Avoid two copies of React ("Invalid hook call") in the app's `vite.config.ts`:
   ```ts
   export default defineConfig({
     resolve: { dedupe: ['react', 'react-dom'] },
   });
   ```
4. When done, switch the app back to the `github:` dependency and run `npm install`.

## Versioning

Versions follow [semantic versioning](https://semver.org): `MAJOR.MINOR.PATCH`.

**Before 1.0** (now): breaking changes bump the **minor** (`0.3.4` → `0.4.0`); everything else bumps
the **patch** (`0.3.4` → `0.3.5`). Apps on `^0.3.0` get every `0.3.x` and never a breaking `0.4.0`.

**From 1.0:** breaking → major, new features → minor, fixes → patch.

| Change                                                                | Before 1.0 | From 1.0 |
| --------------------------------------------------------------------- | ---------- | -------- |
| Remove or rename a component, prop, enum value or export              | minor      | major    |
| Change what a prop means or its default                               | minor      | major    |
| Remove or rename a CSS token (apps may override it)                   | minor      | major    |
| Remove or rename an icon (`IconName` member), or change what it shows | minor      | major    |
| Raise the minimum React version                                       | minor      | major    |
| New component, optional prop, token or icon                           | patch      | minor    |
| Bug fix; visual change that keeps sizes and layout                    | patch      | patch    |

When unsure, treat it as breaking.

## Releasing a version

1. **Merge** the changes into `main`. Each change apps will notice has a line under `## Unreleased`
   in `CHANGELOG.md`.
2. **Pick the bump** from the table above.
3. **Update the changelog:** rename `## Unreleased` to `## 0.2.0 — 2026-12-01` (new version, today's
   date), add a fresh empty `## Unreleased` above it, and commit.
4. **Check** locally (the command under [Building locally](#building-locally)).
5. **Bump and tag** on an up-to-date, clean `main`:
   ```sh
   npm version minor        # or patch / major: edits package.json, commits, tags v0.2.0
   git push --follow-tags   # pushes the commit and the tag
   ```
6. **Wait for CI** on the tag (repo → Actions). Green = apps can install it.

`npm version` refuses to run with uncommitted changes, and its tag always matches `package.json`.

### Fixing a bad release

- Never move or delete a pushed tag: apps may have it pinned in their lockfiles.
- Release the fix as the next patch (`v0.2.1`). Apps on `^0.2.0` get it with `npm update`.
- Note the problem under the bad version in `CHANGELOG.md`.

### First release

`package.json` is already at `0.1.0`, so tag it directly once the setup is merged:

```sh
git tag v0.1.0 && git push origin v0.1.0
```

## Troubleshooting

| Problem                                 | Cause and fix                                                                       |
| --------------------------------------- | ----------------------------------------------------------------------------------- |
| An app's install fails during `prepare` | That tag doesn't build. Check CI for it; release a fixed patch.                     |
| An app can't find a version             | The tag isn't pushed (`git push --follow-tags`), or no tag matches the app's range. |
| `npm version` fails                     | Uncommitted changes, or the tag already exists.                                     |
| Types missing in an app                 | `dist/types/` wasn't built: run `npm run build:lib` and check `npm pack --dry-run`. |
| A new component isn't importable        | It isn't exported from `src/components/index.ts` (and so not from `src/index.ts`).  |
| `npm publish` fails with "private"      | Intended: releases are git tags, not npm publishes.                                 |
