# pexel-nitro-ui

Monorepo to explore **Nitro UI** (native mobile UI with React) through a real use case: a mobile app for Pexels photos and videos.
The mobile app never calls Pexels directly. It calls our API, which proxies Pexels and holds the API key.

## Structure

Bun workspaces (`apps/*`, `packages/*`, `apps/mobile/Modules/*`).

| Path | Role | Stack |
|------|------|-------|
| `apps/api` | Pexels proxy API | Cloudflare Worker (wrangler), vitest. Key: `PEXELS_API_KEY` in `.dev.vars` |
| `apps/mobile` | Mobile app | Nitro UI 0.6.1, React 19, `nitro-ui-navigation` |
| `packages/shared` | Types and contracts shared by api and mobile (`@nitro-ui-pexel/shared`) | TypeScript only, no runtime deps |

Each app has its own `AGENTS.md` with stack-specific rules. Read it before working in that app.

## Commands

Run from the repo root:

- `bun install`
- `bun run api`: start the API locally (wrangler dev)
- `bun run mobile` / `bun run ios` / `bun run android`
- `bun run test`: API tests
- `bun run typecheck`: all workspaces

## Workflow

1. API first: endpoint in `apps/api`, types in `packages/shared`.
2. Then mobile: service calling the API, then screens.

One issue per small feature.

## Native builds (Limrun)

Native builds run on Limrun, not on this machine: do not start a local Xcode, Gradle, simulator or emulator build unless asked. The `limrun-xcode`, `limrun-ios-simulator`, `limrun-gradle` and `limrun-android-emulator` skills in `.claude/skills/` describe the CLI. Refresh them with `npx -y lim skills install --agents claude`.

- Run `lim` as `npx -y lim`. Auth is `lim login` or `LIM_API_KEY`.
- Run every command from the repo root: the sandbox needs the whole monorepo, because `node_modules` is hoisted there.
- Pass `--ignore '(^|/)\.(env|dev\.vars)'` to every command that syncs, so secrets stay on this machine.
- Build Release: the app is then self-contained and needs no dev server.
- A build is done when the app runs on a Limrun device. End with its signed stream URL as a Markdown link.

### iOS

```bash
npx -y lim xcode run --ignore '(^|/)\.(env|dev\.vars)' -- bun install
npx -y lim xcode build . --ios \
  --project apps/mobile/ios/NitroUI.xcodeproj --scheme NitroUI \
  --configuration Release --ignore '(^|/)\.(env|dev\.vars)'
```

`bun install` runs `nitro-ui prepare` on the sandbox, which generates `.nitro/` with the sandbox's own paths. `--ios` attaches a simulator: each successful build installs and relaunches the app there.

### Android

```bash
npx -y lim gradle run --ignore '(^|/)\.(env|dev\.vars)' -- bun install
npx -y lim android create --no-open --no-connect --inactivity-timeout 1h --json   # prints the emulator ID
npx -y lim gradle attach-emulator <android-instance-id>
npx -y lim gradle build . --project-path apps/mobile/android \
  --task :app:assembleRelease --ignore '(^|/)\.(env|dev\.vars)'
```

With an emulator attached, each successful `lim gradle build` installs the APK there. Launch it with `lim android launch-app <application-id>` and get the stream URL from `lim android get <android-instance-id> --json` (`status.signedStreamUrl`). A cold release build takes about 20 minutes. Do not fetch the APK with `lim gradle pull-file`: it hung on a 31 MB APK.
