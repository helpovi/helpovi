# The relay for closed iPhones

Apple wakes a closed app only for a message signed with the key of the account that published the app. Every company runs its own Novogent server, and that key cannot be given to them. This service holds it and passes on the notes those servers encrypted. [ADR-018](../../.agents/skills/novogent/decisions/018-push-through-expo-with-encrypted-payloads.md) owns the decision, what the relay sees and what was rejected.

## Who needs it

| Device                                                           | What carries a notification                              | Needs the relay |
| ---------------------------------------------------------------- | -------------------------------------------------------- | --------------- |
| A browser, or the web app on a home screen, an iPhone's included | The company's server, through the browser's push service | No              |
| The Android app                                                  | The company's server, through Google Play services       | No              |
| The desktop app                                                  | The app itself, while it is open                         | No              |
| The iPhone and iPad app while it is closed                       | The company's server, through this relay and Apple       | Yes             |

When the relay is away, only the last row stops. The publisher runs one relay for every installation of the published app. A company that builds the app under its own Apple account and app id runs its own relay with its own key.

## Run it

`pnpm --filter relay build` writes `dist/index.mjs`, one file that Node runs. It needs a public https address in front of it, writes nothing to disk and reads its settings from the environment:

| Variable                      | Meaning                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| `RELAY_ORIGIN`                | The public https origin, without a path. Servers sign for exactly this one.                             |
| `APNS_KEY_FILE`               | The path of Apple's `.p8` key. Keep it outside the repository, readable by the service's account alone. |
| `APNS_KEY_ID`, `APNS_TEAM_ID` | The key's id and the Apple team's id.                                                                   |
| `APNS_TOPIC`                  | The app's bundle id. Default `com.novogent.bot`.                                                        |
| `HOST`, `PORT`                | Where it listens. Default `127.0.0.1` and `5760`.                                                       |

`GET /health` answers `{"ok":true,"alarm":1}`. Without `alarm` the relay does not reach its own public address yet, or is an older one that takes no notes for silent servers. Apple offers a key's file for download once, so keep a backup. A new key ends every address the relay gave out, and each phone signs up again when its app opens.

## Notes for a server that falls silent

A server that is off cannot send a note, so a server whose owner asked for it leaves one here beforehand and renews it every five minutes ([off-alarm.ts](../../packages/api/src/push/off-alarm.ts)). The relay sends the last one once when no new one came in time, and forgets it.

- `PUT /alarm/<address>` leaves an encrypted note of at most 2048 bytes in place of the phone's earlier one. The header `alarm-after` says in seconds, from 600 to 86400, how long the silence may last. `204` means kept, and `503` means that the relay is full or does not reach itself.
- `DELETE /alarm/<address>` takes the note back.

Both are signed as a push is, and `<address>` is the last part of the phone's push address. The relay keeps at most 20,000 of these notes, in memory alone. After a restart it has none until each server leaves its next one, so a server that dies within those minutes is not reported.

Once a minute the relay asks its own `/health` at `RELAY_ORIGIN`. While that fails it sends no such note, because the silence is then its own. Once it is reached again, every server first gets 15 minutes. The relay's machine must therefore be able to open its own public address.

## Name it in the app

Set `NOVOGENT_RELAY` to the relay's origin when the iOS project is generated (`expo prebuild`). The address is part of the native app, so the updates a server hands out keep it, and another address needs a new build. An app built without it signs up nowhere and shows notes only while it is open.
