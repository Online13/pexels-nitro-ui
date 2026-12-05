# NitroUI app

Before working on this app, run `bun run nitro-ui upgrade --json` to check whether an SDK upgrade needs native project changes. When migrations are pending, read the skill and guides returned by that command. Apply them within the user's requested scope, or report the pending work. Do not mark migrations complete until their native changes have been validated.

Use the [nitro-ui skill](.agents/skills/nitro-ui/SKILL.md) to find and read the SDK package documentation relevant to the task.

Use [nitro-ui-migrate-react-native](.agents/skills/nitro-ui-migrate-react-native/SKILL.md) when porting an existing React Native or Expo app from source.

Use [nitro-ui-performance](.agents/skills/nitro-ui-performance/SKILL.md) when adding remote images, reviewing a feature for performance, or profiling the app.

`ios/` and `android/` are permanent, user-owned native projects. Native app settings and delegate customizations belong in those projects. Local Nitro modules live in `Modules/`, with their specs, Swift and Kotlin implementations, and native build manifests. `.nitro/` contains disposable build metadata and links to those sources. Run `bun run nitro-ui prepare` after changing module configuration or specs; do not edit generated files in `.nitro/`.

When NitroUI seems to be missing a feature, prop, or API, start with [nitro-ui-missing-api](.agents/skills/nitro-ui-missing-api/SKILL.md). For app-specific native functionality, use [nitro-ui-native-code](.agents/skills/nitro-ui-native-code/SKILL.md) to create or extend an app-local module or native view. The CLI scaffolds modules with `bun run nitro-ui module FeatureName`.

## Project structure

All app code lives in `src/`.

| Path | Content |
|------|---------|
| `src/App.tsx`, `src/index.tsx` | App entry and registration |
| `src/Routes.tsx` | Navigation stack and the `Routes` param list |
| `src/theme.ts` | Design tokens and `useTheme` |
| `src/assets/` | Images and icons |
| `src/components/` | App components, organized in atomic design: `atoms/`, `molecules/`, `organisms/`, `templates/`, plus `core/` for the low-level building blocks the other levels use |
| `src/constants/` | Global values shared across the app |
| `src/hooks/` | Project hooks |
| `src/lib/` | External logic the app wraps, such as native modules. Not external services: those go in `services/` |
| `src/screens/` | App screens, one per route |
| `src/services/` | External services: API client, storage. The infrastructure layer in clean architecture terms |
| `src/utils/` | Pure helpers with no app or platform dependency |

## Naming

| Kind | Case | Example |
|------|------|---------|
| Component file | PascalCase | `PhotoTile.tsx`, `DetailScreen.tsx` |
| Hook file | camelCase | `usePhotoFeed.ts` |
| Any other file | kebab-case | `photo-filters.ts`, `theme-storage.ts` |
| Folder | kebab-case, always | `status-bar/`, `services/api/` |

The rule applies in every folder of `src/`, including `lib/` and `assets/`.
