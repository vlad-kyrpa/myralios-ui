# Myralios UI

Simple personal UI components, made to be **copied** into other projects (not installed as a package).

## Structure

```
src/
  styles/        tokens.css (all visual settings) + styles.css (tokens + reset)
  icons/         icon registry: svg/ sources + generated registry.ts
  components/
    core/        shared enums, prop types, compound() utility, Field context, shared CSS
    Button/ …    one folder per component
  demo/          demo gallery — never copied
scripts/
  build-icons.js generates icons/registry.ts from icons/svg/
docs/
  requirements.md
```

## Running the demo

**Prerequisites:** Node.js 20.19+ or 22.12+ (required by Vite 8).

```sh
npm install
npm run dev
```

Open http://localhost:5173. The sidebar lists one page per component group, and the theme switcher at the bottom toggles System / Light / Dark.

| Script                 | What it does                                 |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Starts the demo with hot reload              |
| `npm run build`        | Type-checks and builds the demo into `dist/` |
| `npm run preview`      | Serves the built `dist/` locally             |
| `npm run typecheck`    | Type-checks only                             |
| `npm run icons`        | Regenerates the icon registry from SVG files |
| `npm run icons:check`  | Fails if the icon registry is out of date    |
| `npm run format`       | Formats all files with Prettier              |
| `npm run format:check` | Checks formatting without changing files     |

To add a component to the demo, create a page in `src/demo/pages/` and register it in the `pages` array in `src/demo/App.tsx`.

## Adding the library to a project

Components are copied as source, so you can edit them freely in the target project.

### Requirements for the target project

- React 19
- A bundler with CSS Modules support (Vite, Next.js, Parcel, Webpack with `css-loader`)
- TypeScript without `erasableSyntaxOnly` enabled (the components use `enum`s)

### 1. Copy the styles, icons and core (once per project)

Pick a folder for the library in the target project, e.g. `src/ui/`.

```sh
# bash / Git Bash — run from this repo, replace the target path
TARGET=../my-app/src/ui
mkdir -p $TARGET/components
cp -r src/styles src/icons $TARGET/
cp -r src/components/core $TARGET/components/
cp scripts/build-icons.js ../my-app/scripts/   # only if you will change the icons
```

```powershell
# PowerShell
$target = "..\my-app\src\ui"
New-Item -ItemType Directory -Force "$target\components" | Out-Null
Copy-Item -Recurse src\styles, src\icons $target
Copy-Item -Recurse src\components\core "$target\components"
Copy-Item scripts\build-icons.js ..\my-app\scripts\   # only if you will change the icons
```

If the icons folder isn't `src/icons/` in the target project, pass its path to the script:
`node scripts/build-icons.js src/ui/icons`.

### 2. Import the global styles once at the app root

```tsx
// Vite: src/main.tsx  ·  Next.js: app/layout.tsx
import './ui/styles/styles.css';
```

### 3. Copy the components you need

Copy each component folder next to `core/`:

```sh
cp -r src/components/Button src/components/Stack $TARGET/components/
```

```powershell
Copy-Item -Recurse src\components\Button, src\components\Stack "$target\components"
```

Each component depends only on `core/`, the tokens and the icon registry, never on another component
(the only exception is `IconButton`, which lives inside `Button/`).

### 4. Use them

```tsx
import { Button, ButtonVariant } from './ui/components/Button';
import { Stack } from './ui/components/Stack';
import { Space } from './ui/components/core';

export function Example() {
  return (
    <Stack gap={Space.S4}>
      <Button variant={ButtonVariant.Primary}>Save</Button>
    </Stack>
  );
}
```

### Updating and customizing

- **Restyle everything:** edit `styles/tokens.css` in the target project (colors, spacing, radius, fonts…).
- **Icons:** see [Icons](#icons) below.
- **Pull in a newer version:** copy the folder again and overwrite it. If you edited a component locally, compare the two versions before overwriting.
- **Next.js App Router:** components that use hooks or context (`Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `Alert`, `Icon`, `Modal`, plus `core/icons.tsx`) need `'use client';` as the first line of their `.tsx` file.

## Icons

Icons live in `src/icons/`, separate from the components, so you can swap the whole set without touching component code.

```
icons/
  svg/          source of truth: one 24×24 SVG per icon, kebab-case file names
  registry.ts   GENERATED: IconName enum + icons map (don't edit)
  types.ts      IconDefinition / IconSource
```

```tsx
<Icon name={IconName.Search} size={Size.Sm} />
<Icon name={IconName.Info} tone={TextTone.Info} label="Info" />
<Icon><svg>…</svg></Icon>   // one-off SVG, no registry needed
```

### Adding or editing an icon

1. Drop `my-icon.svg` into `icons/svg/`. Use `currentColor` or `none` for every color, and include a `viewBox`.
2. Run `npm run icons`. `IconName.MyIcon` now exists.

The script rejects hard-coded colors, `style` attributes, scripts, event handlers and bad file names.
It also requires `chevron-down` and `close`, which Select and Alert draw themselves.
Run `npm run icons:check` in CI to catch a registry that wasn't regenerated.

### Swapping the registry

- **Whole set, at build time:** replace the files in `icons/svg/` with another set (keep `chevron-down.svg` and `close.svg`) and run `npm run icons`. Any name the app still uses but the new set doesn't have becomes a type error.
- **Some or all icons, at runtime:** wrap part of the app in `IconProvider`. It applies to `<Icon name>` and to the icons components draw themselves. Only the names you pass change, and providers can be nested.

```tsx
import { IconName, IconProvider, type IconRegistry } from './ui/components/core';

const brandIcons: Partial<IconRegistry> = {
  // data, the same shape the script generates…
  [IconName.Close]: {
    viewBox: '0 0 24 24',
    attrs: { fill: 'currentColor' },
    body: '<path d="…"/>',
  },
  // …or any component that renders an <svg>, e.g. from an icon package
  [IconName.Search]: SearchIconFromSomePackage,
};

<IconProvider icons={brandIcons}>
  <App />
</IconProvider>;
```

Define the override object outside the component (or memoize it) so the provider doesn't rebuild the registry on every render.
The registry is bundled whole (lookup is by name), so keep it to the icons the app actually uses.
