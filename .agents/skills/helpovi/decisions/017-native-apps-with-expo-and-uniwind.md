# ADR-017: Native apps with Expo, React Native and Uniwind

> Status: Accepted
> Date: 2026-12-23
> Basis: The native clients are React Native with Expo and Uniwind for iOS and Android, with SwiftUI and Compose through Expo UI where needed and the watch app, share extension and Siri in Swift; iOS work runs on a Mac. Builds are local and need no hosted build service.
> Evidence: Source review

## Context

Owners talk to their Bots mostly from a phone, and a feature is done only when it works on iOS and Android as well as the web. The native apps must feel native (iOS navigation and sheets, Material 3 on Android) while sharing logic, strings and design values with the web, and system features such as notifications, widgets, Siri and the watch need platform code.

## Decision

- iPhone, iPad and Android use one Expo app in React Native (`apps/native`) with expo-router.
- Styling uses Uniwind with the same Tailwind theme and tokens as the web ([ADR-015](015-own-design-system-with-a-hue-per-bot.md)); shared native components live in `packages/ui-native`.
- Where the platform needs a real system component (the tab bar, Liquid Glass surfaces), Expo UI provides SwiftUI or Compose.
- System extensions that React Native cannot host are written natively: the Apple Watch app in SwiftUI, the share extension and App Intents in Swift, and the notification service extension in Swift.
- The app uses `packages/core`, `packages/i18n` and `packages/tokens` and talks only to the Helpovi API ([ADR-010](010-one-orpc-api-for-every-client.md)).
- Expo is used as a library and a local build tool only. No Expo account, project or hosted build takes part.
- The app's identifier is `com.helpovi.bot` on iOS and Android.
- `packages/ui-native` holds Helpovi's own controls. No component kit's theme stands beside it.
- Screens, words, styles and rules are written in TypeScript even where native code could do them, because that part reaches phones without a new build ([ADR-033](033-the-phone-app-takes-its-code-from-the-server.md)).
- iOS builds, signing and simulator tests run on a Mac.

## Alternatives and consequences

| Option                                        | Benefit                                                                                    | Cost or reason not selected                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Expo and React Native with Uniwind (selected) | Shares TypeScript, core, translations and tokens with web; native components where needed. | Extensions still need Swift; Expo SDK upgrades to track.       |
| Native Swift and Kotlin apps                  | Best platform fit.                                                                         | Two more codebases; logic and strings duplicated.              |
| A PWA only                                    | One codebase.                                                                              | No reliable push, widgets, Siri, watch or lock-screen actions. |

## Implementation and evidence

[apps/native](../../../../apps/native/package.json) is the Expo app with Uniwind ([metro.config.js](../../../../apps/native/metro.config.js)), expo-router and the oRPC client, and its pages stand at the addresses they have on the web. [packages/ui-native](../../../../packages/ui-native) holds its controls. Expo UI draws the date and time fields. The notification service extension is the one Swift target; [push-plugin.ts](../../../../apps/native/scripts/push-plugin.ts) adds it to the generated iOS project. The watch app, the share extension, App Intents and widgets are not built. The [native architecture](../references/mobile/architecture.md) lists the known limits and what is planned.

## Verification

Each native screen is proven on an iOS simulator or device built on a Mac and on an Android emulator or device, with screen readers, Dynamic Type, light and dark, and both languages. `pnpm --filter native check-types` covers types only.

## Revisit conditions

Revisit if Uniwind cannot share the theme with the web, or if an Expo SDK change blocks a required system feature.
