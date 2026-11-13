# Myralios UI

Simple personal UI components, made to be **copied** into other projects (not installed as a package).

## Structure

```
src/
  styles/        tokens.css (all visual settings) + styles.css (tokens + reset)
  components/
    core/        shared enums, prop types, compound() utility, Field context, shared CSS
    Button/ …    one folder per component
  demo/          demo gallery — never copied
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
| `npm run format`       | Formats all files with Prettier              |
| `npm run format:check` | Checks formatting without changing files     |

To add a component to the demo, create a page in `src/demo/pages/` and register it in the `pages` array in `src/demo/App.tsx`.

## Adding the library to a project

Components are copied as source, so you can edit them freely in the target project.

### Requirements for the target project

- React 19
- A bundler with CSS Modules support (Vite, Next.js, Parcel, Webpack with `css-loader`)
- TypeScript without `erasableSyntaxOnly` enabled (the components use `enum`s)

### 1. Copy the styles and core (once per project)

Pick a folder for the library in the target project, e.g. `src/ui/`.

```sh
# bash / Git Bash — run from this repo, replace the target path
TARGET=../my-app/src/ui
mkdir -p $TARGET/components
cp -r src/styles $TARGET/
cp -r src/components/core $TARGET/components/
```

```powershell
# PowerShell
$target = "..\my-app\src\ui"
New-Item -ItemType Directory -Force "$target\components" | Out-Null
Copy-Item -Recurse src\styles $target
Copy-Item -Recurse src\components\core "$target\components"
```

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

Each component depends only on `core/` and the tokens, never on another component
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
- **Pull in a newer version:** copy the folder again and overwrite it. If you edited a component locally, compare the two versions before overwriting.
- **Next.js App Router:** components that use hooks or context (`Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`) need `'use client';` as the first line of their `.tsx` file.
