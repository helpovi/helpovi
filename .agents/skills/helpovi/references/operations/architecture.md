# Operations

The installer in [packages/installer](../../../../../packages/installer) installs, runs, connects, updates and removes Helpovi on one machine. The `helpovi` command in [apps/cli](../../../../../apps/cli) runs it in a terminal and the desktop app ([desktop](../desktop.md)) runs it for its own computer. Both are verified on Linux with systemd and on macOS (Apple silicon) with launchd. The [install guide](../../../../../deploy/README.md) owns the steps a person follows; this page owns how they are built, what binds a change and what no run has shown yet.

## Run and build path

- **Server.** `pnpm --filter server build` compiles `packages/api`, then bundles with tsdown, which inlines every `@helpovi/*` package and keeps the server's own dependencies as imports. It starts with `node dist/index.mjs`. Its environment comes from varlock, described by [.env.schema](../../../../../apps/server/.env.schema). `GET /api/health` answers with the version. The server's `compile` script builds a single executable with bun; it is a scaffold leftover, not a release path.
- **Installed server.** It sets five folders: `HELPOVI_WEB_DIR`, so it serves the built web app itself at every address it answers; `HELPOVI_MIGRATIONS_DIR`, so it applies the committed migrations before it answers ([data](../data.md)); `HELPOVI_TEMPLATES_DIR`, the ready-made templates it was packaged with; `HELPOVI_PLUGIN_DIR`, the Hermes plugin, for outside assistants' skills; and `HELPOVI_PHONE_DIR`, the phone app's signed code when the package has it ([ADR-033](../../decisions/033-the-phone-app-takes-its-code-from-the-server.md)).
- **Package.** `pnpm helpovi:pack` builds the `helpovi` package into `apps/cli/dist` ([bundle.mjs](../../../../../apps/cli/scripts/bundle.mjs)): `bin/helpovi.mjs` (the command, every dependency bundled), `server/` with its `.env.schema`, `web/`, `hermes-plugin/` without its tests, `migrations/`, `templates/`, in a release `phone/`, the license and notices. Its dependencies are the server's own, at the versions the workspace resolved; the build refuses a server import the server does not declare.
- **Pinned dependencies.** `npm-shrinkwrap.json` pins every package the server loads to the version and content hash of `pnpm-lock.yaml` ([shrinkwrap.ts](../../../../../packages/installer/src/shrinkwrap.ts)). `npm ci`, run inside the package, follows it and brings the database's native binding for the machine; `npm install` of a tarball ignores it. npm 12 neither packs nor reads that name, so the installer and the Docker image also put the list beside it as `package-lock.json`, and the build packs with the repository's pnpm, whatever npm the computer has, and refuses a package without the list.
- **Phone app.** It builds with Expo (`pnpm native:ios`, `pnpm native:android`); no store or TestFlight build exists.
- **Finding Hermes.** The server finds Hermes on `PATH` or through `HERMES_BIN` and reads its version from `hermes --version` ([hermes architecture](../hermes/architecture.md)).
- **Moving a company.** Settings, Move and hand over makes two kinds of file: the company's settings (`transfer.exportSettings`, brought in with `transfer.importSettings`) and each Bot's own file (`botAdmin.export`, Hermes's profile export without keys or sign-ins). A whole installation, keys and sign-ins included, moves as a [backup](#backups).
- **Working folder.** Git is recommended for its change history.

## The installer (`packages/installer`)

The flows are `onboard`, `companion`, `doctor`, `repair`, `status`, `start|stop|restart`, `logs`, `update`, `rollback`, `backup`, `restore`, `connect`, `tunnel --quick` and `uninstall`.

- **Front-ends.** A flow talks to the person only through the package's `Ui`: messages, questions, a task in progress, an address to open, and `attach`, which runs a program the person follows (Hermes's installer and update, the Cloudflare sign-in, a log). `apps/cli` implements it with prompts and prints the owner link's QR code; the desktop app implements it as a page of steps and questions ([desktop architecture](../desktop/architecture.md)).
- **Package to install.** The caller gives it as `source`: the command's own folder for `apps/cli`, the copy in its resources for the desktop app.
- **Words.** Each front-end translates with `createTranslate(language, front)` from the `installer` group of `packages/i18n`. A string that names a `helpovi` command has an `_app` variant naming the app's menu item, which the `app` front-end picks through i18next's context, since a person in the app has no terminal.
- **State.** `readInstallation` is the installation while a version is installed; `readState` alone also finds the state an uninstall keeps for the next onboard. The installation folder is `HELPOVI_HOME` (`~/.helpovi`, `%LOCALAPPDATA%\Helpovi` on Windows); another folder gives a second installation with its own service names.

### Onboarding

`helpovi onboard` asks in Turkish or English, takes every answer from options with `--yes`, and can run again over an installation, keeping its data:

1. **Machine.** Checks the system, memory, disk, the service manager and linger, containers, and the tools it may use. `helpovi doctor` prints the same report and changes nothing.
2. **Hermes.** Finds every Hermes on the machine and settles one ([below](#settling-hermes)).
3. **Node.** Uses Hermes's own Node from its package manager (`hermes pm env node`), else a Node of `MIN_NODE` or newer already on the machine, else the one `hermes pm install node` installs; Helpovi downloads no Node of its own. The services start it through the launcher `bin/node`, which asks Hermes where its Node is at every start (about 0.25 s), so a Hermes update that moves Node moves the server too. The server's `PATH` starts with that folder and leaves out a running AppImage's folders.
4. **Hermes home.** Chooses where the Bots live and who runs the gateway ([below](#the-hermes-home-and-its-gateway)).
5. **Version.** Installs the package as a version of its own (`versions/<version>-<build>`, with `npm ci --ignore-scripts` inside the package) and points `current` at it.
6. **Plugin.** Links Helpovi's Hermes plugin (`plugins/helpovi` to `current/hermes-plugin`) and turns it on with `hermes plugins enable helpovi`. `helpovi serve` repeats this once per Hermes home, so a container image needs no installer.
7. **Access and service.** Sets up the chosen [access](#remote-access), writes `helpovi.env` and `install.json` (owner-only; `helpovi serve` fills a Hermes setting `helpovi.env` lacks from `install.json`, never from the person's default Hermes home), and installs the [user service](#the-service).
8. **First answer.** Waits until the server's own process proves itself with the key in `<home>/listening.json` and `/api/health` answers. Then it checks that the server reaches Hermes the way it attaches (`hermes -p default gateway attach --json --start`; the ticket a ready gateway grants is dropped unread) and shows Hermes's verdict and the way to repair it when it does not.
9. **Owner link.** Prints the sign-in link with the owner code after `#owner=`, its QR code and the code itself, and opens the page in the browser without the code, which the person types or brings with the link. The first account created there owns the company, and only a sign-up carrying the owner code may create it ([ADR-023](../../decisions/023-invite-only-accounts-with-a-first-superadmin.md)). `helpovi serve` makes the code once (`owner-code`, owner-only) and `helpovi status` repeats the link until the first account exists. The web app's onboarding asks for the model account; the installer enters no credential.
10. **Memory.** On Linux and macOS with Docker and Compose, offers to prepare [memory's Honcho](#memorys-honcho) (`--memory`, `--no-memory`).

A person who already runs Hermes installs through their own agent: the Hermes skill [install-helpovi](../../../../../deploy/hermes-skill/install-helpovi/SKILL.md) (`hermes skills install helpovi/helpovi/deploy/hermes-skill/install-helpovi`) has the agent build the package from source, run `onboard --yes --hermes existing` with `HERMES_HOME` at the Hermes root from its own terminal, and send the owner link and QR code back in its chat. Its build step changes once the package is on npm.

### Settling Hermes

- **Where it looks.** `HERMES_BIN`, the one an earlier run saved, `PATH`, the launcher, the source checkout under `HERMES_HOME` and under `~/.hermes`, the Windows install, a desktop app and a running container. It reads `hermes --version` and requires `HERMES_MIN_VERSION` and the Node gateway client. A Hermes whose checkout is `<home>/hermes-agent` is asked under that home, since its launcher finds its tools only there.
- **An old Hermes** is updated with `hermes update` under its own home.
- **A missing Hermes** is installed with Hermes's own installer (`--non-interactive`) at the tested release: Helpovi downloads the install script of the commit `HERMES_TESTED_INSTALL` names ([install.ts](../../../../../packages/hermes/src/install.ts)), compares its SHA-256, runs nothing when it differs, and passes `--commit`. A folder that already holds a Hermes gets no commit, so a newer one is never moved back; there Hermes's installer follows its stable channel, forward only.
- **A named Hermes** (`--hermes-bin`, or the one `repair` saved) is the only one changed. When it does not run, the step stops with nothing changed. When it is gone, updating or installing over another Hermes is never the default answer, because an update restarts the gateway of every agent on that Hermes.
- **None usable.** The person can also answer "It is in another folder" and name it; a folder without a Hermes, or one a Helpovi installation holds, is refused.
- **Windows.** Without a Hermes there, one inside a running Linux system (WSL) is named with the way to bring its agents over by `hermes backup` and `hermes import`; a stopped system is never started to look.

### The Hermes home and its gateway

The home is one of three: a separate one under the installation (`hermes/`, with its own `HERMES_GATEWAY_LOCK_DIR`), offered first when the person's own Hermes is in use; the person's own home, whose agents become Bots; or a home in another folder the person names, whose own Hermes then runs it. Running onboard again stays in the home the installation has.

- **The person's own home** gets Hermes's gateway service; a separate home does not, because the service's unit does not carry the lock folder. `hermes gateway install --if-missing` keeps a service the home already has, so the step then runs `hermes gateway start` when `hermes gateway service-status --json` reports one installed. Hermes rewrites a service definition an older Hermes left (its attach refuses one that differs, `service_identity_unverified`) and starts it.
- **A separate home's** gateway is started by the server's Hermes client. Hermes detaches it, so it outlives its client and ends itself once idle (`--idle-exit`). It runs inside the server's service, which therefore must stop only the server.

### The service

It is a user service: systemd with `KillMode=process` and linger turned on where the policy allows, launchd, or a Task Scheduler task. `helpovi start|stop|restart|status|logs` drive it.

- **A restart, an update or a rollback stops only the server,** so the gateway keeps its turns. `KillMode=process` keeps systemd from killing the gateway with the server's process group, and Hermes itself starts the gateway as its own launchd job on macOS and outside the task's job on Windows.
- **On SIGTERM** the server takes no new connection, detaches from the gateway, stops its own API host (`hermes serve`, killed after 10 seconds) and refuses a new attach. It then ends the streams the apps hold open and waits at most 5 seconds for sockets it does not own, so a stop ends inside the service manager's limit.
- **`helpovi stop`** then stops the gateway of a separate home through Hermes (`hermes gateway stop --yes`, live turns included); the person's own home keeps its gateway.
- **Log.** The owner reads the server's log on Settings, Logs through `serverLog` ([server-log.ts](../../../../../packages/installer/src/server-log.ts)): each service manager's `recent` reads the last 500 lines where it keeps them (the user journal under systemd, the installation's `logs/server.log` under launchd and Task Scheduler). An installation without a service (development, a container) has none to show.
- **Sleep.** The server keeps its computer from sleeping on its idle timer as the owner chooses on Settings, Server (`server_setting.keep_awake`: `off`, `working` by default, `always`). Hermes has no such capability for a server, so [keep-awake.ts](../../../../../packages/installer/src/keep-awake.ts) holds the operating system's own tool as a child process that ends with the server: `caffeinate -i -w <server pid>` on macOS, `systemd-inhibit --what=idle:sleep` on Linux (polkit may refuse it, and the refusal is logged) and a PowerShell that holds `SetThreadExecutionState` on Windows. For `working`, the server's desk ([keep-awake.ts](../../../../../packages/api/src/keep-awake.ts)) asks Hermes's gateway every 15 seconds whether a Bot works (`isWorking`: turns, routines and helpers). A container holds nothing and the page says so. Closing a laptop's lid still sleeps it.

### Update and rollback

[update.ts](../../../../../packages/installer/src/update.ts) installs the next version and goes back to the one before. [Signed updates](updates.md) own how an installation learns of a release and gets it ready without a person.

- **What it takes.** Only a newer build: the same build is "already runs", an older one points to rollback. It holds the service lock and every workspace's backup mark (`backups/.running`), so no backup or restore runs beside it.
- **Room.** Before anything else it checks the disk for three copies of each database (the saved one and the two the new version's first start makes), 512 MB for the version, and the size of each running Honcho's database with the 1 GB a dump leaves free. A disk that fills during that dump stops the update.
- **Trial.** It installs the version while the server still runs, then stops the server and saves each database as it is (SQLite's online backup, under `updates/<version folder>/`) and memory's Honcho database when it runs (`pg_dump`). It runs the new version's migrations on a copy with the version's own code (`server/check-migrations.mjs`, `trialMigrations` in `@helpovi/db/migrate`), which then has SQLite check `integrity_check` and that no foreign key points nowhere that pointed somewhere before. A trial that fails or finds a problem removes the new version and starts the old one, with nothing changed.
- **Switch.** A clean trial switches `current` once for all workspaces. The new server must answer with its version on each port and still answer five seconds later. One that does not has its output shown and is put back: the saved databases in place of the migrated ones, the previous version, its record and service, started and checked. Honcho is brought to the new version's compose file and images after the server answers, and only when its database was saved first or it never ran.
- **What the undo point holds.** For each workspace the database, the files the server keeps in the Hermes home's `helpovi/` folder, and Honcho's dump with the compose file it ran under ([saved-data.ts](../../../../../packages/installer/src/saved-data.ts)), beside each kept version and removed with it. A start that fails puts the database and the files back. What Bots write themselves (their profiles, the working folder) and what a device keeps is not in it, so a new version must read those as an earlier one left them.
- **Rollback.** `helpovi rollback` ([rollback.ts](../../../../../packages/installer/src/rollback.ts)) points back only within the same Bot identity model. Where the older version does not ship a migration the database has, or the update moved memory to other Honcho images, it asks first, or needs `--data` where nobody can answer, because what was recorded since the update goes missing. It then puts the undo point back for every workspace and keeps each replaced database under `data/` and the replaced Honcho project, stopped. A database that cannot go back leaves all of them, and the newer version, as they were. Memory that cannot go back is named and stops nothing.
- **Single-home transfer.** For the [transfer](../data/architecture.md) of a store from before the Bot registry, the updater imports records into the new database while the server is stopped and moves the Bot folders with the switch. It keeps the old database and version together.
- **Service definition.** Update and rollback both rewrite it before they restart the server, so a change to the definition reaches an installation through its next update.
- **Plugin.** After either switch, once the server answers, the flow points every Bot's plugin link at the main profile's `plugins/helpovi` (`relinkPlugins` in `@helpovi/hermes/plugin-links`; a link to a version folder would keep that version). It then asks the running gateway to load the plugin again for every Bot whose profile has it (`reloadHelpoviPlugin`, Hermes's `reload-plugins` through `@helpovi/hermes/control`), because a gateway keeps the modules it loaded until its next restart. Hooks serve at once; new tools and prompt sections serve from the Bot's next session. A Bot whose gateway refuses the reload is named with the restart that applies it; with no gateway running, the next start loads the new plugin.
- **`helpovi update --check`** runs from the new package while the installed version keeps running. It installs the package, tries every database's changes and a single-home transfer on copies, says what the update would do and removes what it made. It does not try Hermes's own update or the new version's start.

### Repair

`helpovi repair` ([repair.ts](../../../../../packages/installer/src/repair.ts)) puts back what the server needs to reach Hermes, without asking and without touching the company's data, address or Hermes home:

1. It finds Hermes again from the saved one, updating or installing it as onboard does, and the Node it runs on.
2. It prepares the home, links and enables the plugin, and brings an existing gateway service of the person's own home up to date with `hermes gateway start`.
3. It writes the found Hermes and `PATH` into `install.json` and `helpovi.env`, and checks the attach as onboarding does.
4. It starts memory's own Honcho when memory is on with it and its containers are down (`startHoncho`, without a download), and says so when Docker does not run.
5. It restarts the server when its settings changed, when Hermes answers (a server that attached while Hermes was out keeps its failed connection) or when it does not run.

The desktop app runs it from "This computer's Helpovi" and from its offline page. The server runs the same steps for its owner from Settings, Server (`settings.hermesReach`, `settings.repairHermes`, `@helpovi/installer/repair`): every message streams to the page, a question takes its default, and the server restarts itself afterwards through `restartLater`. A container has no `install.json`, so it offers no repair.

### Memory's Honcho

The Honcho step ([steps/honcho.ts](../../../../../packages/installer/src/steps/honcho.ts)) writes `honcho/compose.yaml` (the file [deploy/honcho](../../../../../deploy/honcho/compose.yaml) ships, a test refuses drift) and `honcho/honcho.env` (owner-only: a database password, a JWT secret, the ports beside the server's, 5836 and 5837 for 5831) and pulls the images. A step that fails never stops the installation; Docker missing, stopped or refusing the user is told in words.

Settings, Memory runs the same step from the server (`memory.setUpHere`, `@helpovi/installer/honcho`). It starts the Compose project `helpovi-honcho` (a suffix for another home) with the model route's address and key, waits until its own api container holds the port and answers `/health`, and turns memory on with a key for each of its two workspaces, signed with the secret. Where memory is on with this Honcho already, `memory.setUpHere` starts the stopped containers again; the server does so itself when memory went silent because they are down. `helpovi status` reports whether it runs.

### Uninstall

`helpovi uninstall` removes the services, stops the gateway of a separate home as `helpovi stop` does, and removes Honcho's containers, the versions and Tailscale's serve setting. `--purge` deletes the data too, Honcho's database volume included.

### Workspaces on one installation

The first startup registers the existing company in place, with its database, secret, owner code, files, service address and Hermes paths kept. A store from before the Bot registry still needs the installer's verified single-home transfer. Never construct identity mappings from a profile name.

[workspaces.ts](../../../../../packages/installer/src/workspaces.ts) records additional workspaces in `workspaces.json`. Each private `workspaces/ws-<id>/` contains its own install record, secrets, database, working folder, Hermes home, gateway registry and backups. All resolve `current` to the same installed package.

- **Ports.** The public listener routes registered local names. Each extra workspace has a dedicated port for callbacks, remote access and health, with its own ports for webhooks and Honcho. Give each remote workspace a different hostname.
- **One service.** A restart interrupts the whole installation. An update covers every workspace, and a failed start restores all saved databases. Restore uses the selected workspace's settings and restarts the one service.
- **One Hermes.** A shared Hermes binary is updated at installation scope. The workspace repair checks its home and plugin without changing the shared executable.

### A companion for an existing company

[companion.ts](../../../../../packages/installer/src/companion.ts) runs from the desktop installer or `helpovi companion` and pairs a separate Hermes with a company that exists. It takes the company's origin and a local name, which selects a folder under `companions/` with its own Hermes root, workspace, locks, package and user service. It never creates a company database, opens a port or changes the company's remote access.

- **Service.** It runs the [companion entry](../../../../../apps/server/src/companion.ts) from that package. Its definition contains the launch path and the local name.
- **Credential.** The short-lived code comes through a masked prompt or `--stdin`. A replacement code for the same home changes the credential, which lives in the companion folder outside the Hermes root and workspace. An existing home refuses a different company or installation identity.
- **Maintenance.** `update`, `repair`, `rollback` and `uninstall` take `--name <name>` for a companion.
- **Admission.** Pairing establishes contact only. Each connection must show that its plugin serves files, authority and budget controls, that each profile enables it and that its workspace is readable. The server verifies spend, applies existing pauses and limits, and waits for the current policy and directory receipt before showing the Bots. A pending installation cannot take work or contribute profiles. The owner checks the result in Settings, Server.

See [the security boundaries](../security/architecture.md).

### Open and unverified

- Not verified: a rollback and `helpovi uninstall` on macOS, the Windows service, and a Hermes install through the installer on a clean machine. On macOS the launchd services of the server and of a Cloudflare Tunnel run, and `helpovi update` has updated an installed company.
- Not built: the installer's own Hermes update restarting the gateway only after running turns finish, and automatic installer tests on all three systems.

## Backups

[packages/installer/src/backup](../../../../../packages/installer/src/backup) backs an installation up into one file and puts one back, for the server (Settings, Backups, through the `backups` router and the schedule in `packages/api/src/backups`) and for `helpovi backup` and `helpovi restore` alike.

### Making a backup

- **What it holds.** Format 3 stores the company SQLite snapshot, server secret, owner code, tunnel files, primary working folder and each home's own `hermes backup`. A companion encrypts its archive and workspace to the recovery key before sending acknowledged chunks. The encrypted manifest records one generation, the installation ledger, active Bot IDs and directory proofs, versions, original paths, plugin links and part digests. A managed Honcho contributes its settings and a database dump.
- **What it leaves out.** The owner of an external memory service backs that service up; when the company's memory is on one, the manifest's `missing` names it as `memoryElsewhere`, which leaves the backup complete. Hermes leaves out the Bots' browser sign-ins and what its tools download again, and the page says so.
- **Complete or partial.** A capture is refused when the roster, the connections or durable writes changed across it. A missing companion, skipped Hermes files or unavailable managed memory marks a partial backup, which a full restore refuses.
- **Encryption.** The file is a gzipped tar encrypted with age (`age-encryption`, a post-quantum hybrid key) to the owner's recovery key. Settings makes the key and shows it once; the installation keeps only its public half in `backup.json`, so its own copies stay closed to whoever takes the disk. The `age` tool (1.3 or newer) opens a backup without Helpovi.
- **Where it goes.** `backups/helpovi-backup-<time>.age` in the installation, with a summary beside each for the list in Settings; then a copy into an existing folder the owner names (another disk, a synced folder; an unmounted disk fails the copy instead of filling the one under it) and an upload to S3-compatible storage (`aws4fetch`, path-style addresses, in 64 MB parts above that). The superadmin downloads one from `GET /api/backups/<name>`.
- **What is kept.** Each place keeps complete and partial backups separately, as many as the owner sets (7 to start, at most 10000), and within the room the owner may set for each place (`maxBytes`, no limit to start). Past it a new backup deletes partial backups, then the oldest; the newest of each kind stays. The S3 listing is read page by page, so a place may keep more than one listing returns.
- **When.** Once backups are on, on a cron pattern the owner sets in Settings (`schedule` in `backup.json`, five fields or a nickname such as `@daily`, read on the server's clock; every night at 04:00 until the owner sets another). `packages/installer/src/backup/schedule.ts` is the one module that imports `croner`: it refuses seconds and a pattern that never fires, and gives the next runs Settings shows while the owner writes one. The server checks every minute and backs up when the schedule fired since the last backup, so a run missed while it was off happens as soon as it is back, as does the first one after turning backups on. Settings and `helpovi backup` back up on demand.
- **One at a time.** One backup or restore runs at a time per installation (`backups/.running`). `backup.json` holds the settings and the last result for the server and the command alike, so no database migration carries them. The command asks the installed server through its private folder, so the same authenticated companion connections handle scheduled and manual runs. An offline command has no companion connections and reports absent homes.
- **Where the paths come from.** `recoveryState` in `make.ts` is the one owner: the installer's record, else the environment `helpovi serve` runs with, when `HELPOVI_HOME` names that very folder and `HERMES_HOME` is set. No caller asks which it was, except where a service manager matters. A server the environment does not describe (development) makes no backups.

### Restoring

- **Checks first.** A restore opens the company's encrypted part, checks every machine's part by its digest alone (only the restore of that machine opens it), and checks the ledger, versions, space, integrity and current access before it stops services. It refuses a backup of a later Helpovi or Hermes version, or with a migration this one does not ship (`otherVersion`), and one whose accounts and access differ from the live company's (`otherAccess`), before it changes anything. A new, empty Helpovi therefore restores before its first account exists.
- **An earlier version's backup.** The restore runs this version's migrations on a copy of the backup's database (`carryDatabase`, with the package's own `server/check-migrations.mjs`) before it reads the ledger, so a migration that fails changes nothing. Hermes brings its own imported home up at its next start, as after its update.
- **The switch.** It keeps a complete undo point under the supplied recovery key, imports into isolated folders with a private temporary home and verifies the roster. A rename journal and the managed memory project selection coordinate rollback or completion before startup. The old data stays beside the new generation.
- **What it closes.** It rebases only the primary directory proofs and closes sessions, pairing credentials, invitations and shared links. It closes the messaging apps' approved senders, allowlists and webhooks too, which an owner lets in again one by one; the change log names each ([restored-senders.ts](../../../../../packages/installer/src/backup/restored-senders.ts)). Access to Bots that ended after the backup stays ended, and on a new computer an owner gives the rest back in one step ([restored-access.ts](../../../../../packages/installer/src/backup/restored-access.ts), [ADR-029](../../decisions/029-access-to-each-bot-per-person.md)).
- **Who runs it.** `runRestore` in `restore-run.ts` holds these steps for the command and the app alike. Settings, Backups and a Bot restore through `backups.restore` (owner only; the recovery key is a `secret()` field the Bot asks for with `request_secret`). The server starts `helpovi restore --stdin` apart from itself, hands it the backup and key on its input alone, and follows the 0600 record `backups/.restore.json` that process writes at every stage, before its own restart and after it. An installation without a service gets `noService` and runs the command on its computer.
- **Which backup.** One the installation lists (here, the copy folder, S3) or a file uploaded in chunks (`backups.upload.*`, refused when the disk would keep less than 1 GB free).
- **Another computer.** Run `helpovi onboard` there, then `helpovi restore` before the first account exists; remote access stays as that computer set it up.
- **Replacing one machine.** It takes an empty companion address, the same Hermes version, a fresh code for that machine from Settings, Server, the encrypted company archive, its recovery key and the installation ID. Its receipt must cover the exact previous Bot IDs, profiles and proofs, and only the owner rotation admits the new proofs. A full restore leaves companions paused until each is paired again. Never run two copies of a recovered installation.

### In a container

- **One volume.** Everything lies in it, so the page and readiness (`backupsSameVolume`) lead to S3 or a download. Hermes's own backup then holds Helpovi's folder and the working folder a second time (`hermes.nested`), and a restore drops both from its import. Nothing here opens `server.lock`.
- **Restore at the next start.** `restoreWay` answers `restart`. The restore opens, checks and undo-backs-up while the server runs, leaves the opened backup with a request (`restore-next.json`, no key in it) and ends the server. `recoverInstalledRestore` ([next-start.ts](../../../../../packages/installer/src/backup/next-start.ts)) runs before `requireCompanyData` and the migrations: it settles a switch cut short, stops the gateways, and switches the parts with the same journal, the request among them. The Hermes home is the mount point, so its entries move one by one, into `state-snapshots/` in Helpovi's folder, which Hermes's backup skips. Memory's service is left as it is.
- **Failure.** A start that dies goes back to the old data and the next tries again, three times at most; a failure keeps the old data and writes why. It depends on the container starting again: the compose file's `unless-stopped`, Coolify's own policy, or a person when there is none. A mark names its process by id and start time, because a container gives the same ids out again.

Not verified: a restore in a real container or under Coolify, a restore started from the app through a service's stop and start, and backups on macOS and Windows.

## Starting on the company's data

`helpovi serve` checks the data before it makes a secret or opens the database, in [company-data.ts](../../../../../packages/installer/src/company-data.ts), on every kind of installation:

- **One server for each installation.** It holds an open transaction on `server.lock` for the life of the process, which the operating system frees when the process dies. It waits 60 seconds for a server that is stopping, then refuses. Nothing else may open that file. Other `helpovi` commands do not take it.
- **A company never restarts empty.** The server writes `company-started` once an account exists. With that mark, an account in a database kept before an update, or another workspace in `workspaces.json`, a database that is missing or has no account stops the start. Weaker traces only reach the log. `HELPOVI_START_NEW=yes` lets the owner start anew. Each workspace passes the same check and only that workspace stays offline.
- **A container without its volume.** An empty volume cannot be told from a first install. `access.status` therefore carries `dataFolder` in a container until the first account exists, and the page that creates it asks whether there was a company. `/proc/self/mountinfo` tells a folder that a new container would not have (`lost`), which the log warns of too.

These refusals are a `StartRefused`, whose message the command prints without a stack.

## Containers (`deploy/`)

- **Image.** [deploy/docker/Dockerfile](../../../../../deploy/docker/Dockerfile) builds the package from source in a Node stage and installs it into Hermes's official image (`HERMES_IMAGE`, the `-desktop` tag by default for the Bot's screen) under `/opt/helpovi`, with Debian's LibreOffice for slides and PDF files.
- **Processes.** Hermes's entrypoint runs `helpovi serve` as its unprivileged user after its own start-up scripts, and Hermes's s6 supervisor runs the gateway the server asks for. The image sets `S6_CMD_RECEIVE_SIGNALS`, so a stop reaches the server before the supervisor ends Hermes, and both compose files give it 60 seconds.
- **Volume.** The one volume, `/opt/data`, is Hermes's home and holds `.helpovi/` (`HELPOVI_HOME`: database, secret, owner code) and `workspace/`. `helpovi serve` refuses an installation folder inside the Hermes home's `helpovi/`, the company folder the plugin shares with the Bots.
- **Compose.** The server listens on `0.0.0.0:5831` inside the container; [compose.yaml](../../../../../deploy/docker/compose.yaml) publishes it on loopback by default and runs `cloudflared` with a dashboard token under the `tunnel` profile. Without `HELPOVI_OWNER_CODE`, `helpovi serve` makes the code in the volume and logs only where it is.
- **Coolify.** [deploy/coolify/compose.yaml](../../../../../deploy/coolify/compose.yaml) is the same service for a Coolify Docker Compose resource: `SERVICE_URL_HELPOVI_5831` gives it a domain and `HELPOVI_URL`, and `SERVICE_PASSWORD_OWNER` its owner code.
- **Honcho.** [deploy/honcho](../../../../../deploy/honcho/compose.yaml) names no project, because a `name:` would give an existing Honcho an empty volume.
- **Evidence.** The Docker image is verified on Linux; a deploy on a real Coolify server is not.

Outside a container, an owner's set-up brings LibreOffice ([steps/documents.ts](../../../../../packages/installer/src/steps/documents.ts)): a pinned build, checked by its SHA-256 and unpacked without an administrator into `office/` of the installation, unless the computer has LibreOffice already.

## License and names

- [LICENSE.md](../../../../../LICENSE.md) holds the PolyForm Noncommercial License 1.0.0 with the licensor's `Required Notice:` line, licensor Helpovi; commercial use needs a separate commercial license ([ADR-021](../../decisions/021-noncommercial-license.md)). The root [package.json](../../../../../package.json) declares `PolyForm-Noncommercial-1.0.0`, and `apps/cli/scripts/bundle.mjs` copies it into the published package; the [README](../../../../../README.md) summarizes the terms.
- Workspace packages use private `@helpovi/*` names; none is published. The npm package `helpovi` and the `@helpovi` scope are not reserved yet; that comes with the first npm release, before any public text names the install command, which needs the maintainer's authorization ([ADR-022](../../decisions/022-distribution-through-the-installer.md)).
- No release bundles dependency license texts yet.

## Remote access

The person chooses at install, and later in the app's Settings, Remote access (the owner only) or with `helpovi connect` ([ADR-013](../../decisions/013-remote-access-through-the-apps.md)):

- **Only this computer** (the default): the server listens on 127.0.0.1.
- **Local network:** the server listens on every interface and trusts the machine's private addresses. Browsers allow passkeys and notifications only over HTTPS or localhost there.
- **Cloudflare Tunnel:** the installer downloads `cloudflared` when it is missing, the person signs in to Cloudflare in the browser (`tunnel login`), and the installer creates or reuses a named tunnel, routes the hostname and runs the connector as a second service. A tunnel made in Cloudflare's dashboard works with its token instead, with no browser on the machine.
- **Tailscale:** `tailscale serve` gives the tailnet an HTTPS address.
- **An own domain behind a reverse proxy:** the installer writes Caddy and nginx settings and listens beyond loopback only when the proxy runs on another machine, whose IP address it then asks for and writes to `TRUSTED_PROXIES`.
- **For a first try,** `helpovi tunnel --quick` opens Cloudflare's account-free temporary address until Ctrl+C.

How a change is made and kept safe:

- **One code path.** `planAccess` sets a way up from its answers and `commitAccess` writes it into `helpovi.env` (only `HOST`, `HELPOVI_URL`, `TRUSTED_ORIGINS` and `TRUSTED_PROXIES`) and `install.json`, installs or removes the tunnel's service and releases what the previous way set up outside the installation (Tailscale's serve setting).
- **From the app.** The server finds its installation through `HELPOVI_HOME`, which `helpovi serve` sets, and `remoteAccess.change` streams the steps. Cloudflare's browser sign-in runs `cloudflared tunnel login` without a terminal and hands its link to the page, which the person opens on any device. Once saved, the server has `helpovi restart` run apart from itself, since the service manager stops the server that asks. Without a service the change applies at the next start, and a server without an installation (a container, development) shows its addresses read only.
- **The port while the server is down.** The installer's own connector reaches the server through `<home>/server.sock`, which only the installation's owner opens. Tailscale, a dashboard tunnel and Windows need the TCP port, so they are open only while the server holds it ([listening.ts](../../../../../packages/installer/src/listening.ts)): the server opens them once it listens (`announceServer`), and a stop closes them first (`closeWays`). Restart an installed server through `restartServer`, because a service manager's own restart leaves them open.

Open: whether Cloudflare's current terms allow this use. The phone app picks between a workspace's home and https addresses ([native architecture](../mobile/architecture.md#sign-in)).

## Hermes versions

Each Helpovi version carries the oldest Hermes it works with (`HERMES_MIN_VERSION`) and the newest one the contract check passed against (`HERMES_TESTED_VERSION`), both in [install.ts](../../../../../packages/hermes/src/install.ts). Hermes's updater installs only the newest release of its channel, never a chosen version, so Helpovi works with that range this way:

- **A computer without Hermes** gets exactly the tested version ([settling Hermes](#settling-hermes)). `hermes update` later moves it to a release as it does any other installation.
- **`helpovi update`** runs Hermes's own update when the installed Hermes is older than the new version's minimum, or with `--hermes`. It does so once the trial of the database has passed, because Hermes cannot be taken back; the server is stopped meanwhile. A Hermes that stays too old, or that another local installation shares, stops the update before Helpovi changes, and the installed version keeps running. A Hermes that does not run at all does not stop it; `helpovi repair` finds it again.
- **A Hermes newer than the tested one on offer** stands apart from an ordinary update in Settings, Server: the page says that this Helpovi was not tested with it and that Helpovi cannot take Hermes back. `settings.updateHermes` asks Hermes for its newest release again at the start and refuses an untested one unless the call accepts it (`untested`), and `setup.readiness` tells the main Bot not to propose it.
- **An installed Hermes newer than the tested one** is checked when the server connects and when the owner opens Settings, Server ([hermes-compatibility.ts](../../../../../packages/api/src/hermes-compatibility.ts) over [compatibility.ts](../../../../../packages/hermes/src/compatibility.ts)): the gateway methods from the contract file in Hermes's checkout, the HTTP routes from its API host's `/openapi.json`, its gateway client and Helpovi's plugin. The page names the parts of Helpovi that miss a call, and the server log holds the calls. The check reads only what Hermes serves, so a call that changed its meaning passes it, and it covers the Hermes installations on the server's machine, not those paired from another computer.

### Hermes's update from Settings

For a dedicated Hermes runtime, the owner updates Hermes from Settings, Server through Hermes's own update routes (`settings.hermesUpdate`, `settings.updateHermes`, `settings.stopWorkForHermesUpdate`, `settings.cancelHermesUpdate`; [hermes-update.ts](../../../../../packages/api/src/hermes-update.ts) over `hermesUpdater` in [packages/hermes](../../../../../packages/hermes/src/update.ts)).

- **Running work.** Hermes runs `hermes update` apart from the API host that started it and waits for the Bots' running turns before it changes anything. It stops them only when the owner asks, and cancels the update while it has changed nothing.
- **Restarts.** Hermes restarts its gateways itself and stops the server's API host, which the server starts again on the next call. The server follows the run by its action id through that restart and reads its outcome from Hermes's update receipt. It then runs the repair's steps, because Hermes's Node may have moved and its gateway service and `install.json` follow it, and restarts itself, so it loads the new Hermes's gateway client.
- **Where it is not offered.** Hermes's check decides whether it updates in place; a container image or a package manager updates it elsewhere, and the page says so in Hermes's words. A server without `install.json` (development, a container) starts no update.

## Release

Publishing needs the maintainer's authorization each time. The release channel is the public GitHub repository `build.publish` names in `apps/desktop/package.json` (`helpovi/helpovi`). Steps, in order:

1. **Version and notes.** Raise `HELPOVI_VERSION` in `packages/api/src/version.ts` and the desktop app's `version` in `apps/desktop/package.json` with it (a desktop test refuses the two apart). Put the release's notes first in `RELEASES` (`packages/core/src/settings/whats-new.ts`) with their text under `settings.whatsNew.notes` in both languages; a core test refuses a version without notes. Each person reads them once in "What's new" after the update, and About opens them again. Then `pnpm forms:write` records the version's API and stored forms in `apps/cli/released/forms.jsonl`; commit it. The signed package refuses a record that is not this version's, and the next version is compared with the one this release's tag holds.
2. **Signed package.** `pnpm release:package --key <file> --phone-key <file> --notes <json> --out <dir>` builds the `helpovi` package from `git archive` of a commit with a green `pnpm run ci`, signs its manifest and prints the command that puts both files into a draft release. `--security` and `--urgent` mark it.
3. **Installers.** `.github/workflows/desktop-release.yml`, started by `workflow_dispatch` on `main`, takes the package from that draft, and every job checks it with `pnpm release:verify`, so the desktop installers carry the same signed build. It runs `pnpm run ci` and builds the Windows and Linux installers. A Mac builds and notarizes the macOS ones from that package and publishes all with `--publish-dir`. With the input `macos` the workflow does both. Its `dry_run` input lists what it would publish and publishes nothing.

### Signing keys

- **Who signs.** Each release is signed on the maintainer's machine, by an agent there too once its publication is authorized. The key is named by its path and never printed or copied, and never reaches GitHub.
- **Release key.** `pnpm release:key <path>` makes the Ed25519 key pair once, outside the repository, and prints the public half for `RELEASE_KEYS`. To replace a key, ship a release signed with the old key whose `RELEASE_KEYS` lists both, then sign with the new one.
- **Phone key.** `pnpm release:phone-key <new folder>` makes the RSA key that signs the phone app's code, and `apps/native/certificate.pem`, which the app is built with. Until that certificate exists, releases hold no code for the phone and `--phone-key` is not needed.
- **Marks.** `pnpm release:package` keeps the last manifest it signed beside the key, so an old release served by the channel cannot drop the `--security` and `--urgent` marks.
- **Age.** The signed manifest says when it was signed. Installations tell their owners when the newest one is older than 120 days, so run `pnpm release:package --again` and publish the file before then when no release is due.

### Desktop installers

- **Contents.** The desktop package carries the `helpovi` package (`pnpm --filter desktop package` and `dist` build it first with `pnpm helpovi:pack`), so the app installs and updates the Helpovi on its own computer at its own version.
- **Workflow jobs.** Windows x64, Linux x64 and, with `macos`, macOS arm64 and Intel x64 build in independent jobs (`fail-fast: false`). With `macos` a publish job publishes them with the workflow's `GITHUB_TOKEN`. The macOS builds use the `latest-arm64-mac.yml` and `latest-x64-mac.yml` update channels, so their metadata do not overwrite each other.
- **`pnpm desktop:release`** `--signed <dir> [--dry-run] [--publish-dir <dir>]` ([release.ts](../../../../../apps/desktop/scripts/release.ts)) builds the installers of the system it runs on from `git archive` of a commit with a green `pnpm run ci`, or publishes release files already built in `--publish-dir`. It refuses a release without a valid signature or while `RELEASE_KEYS` is empty, a commit with a text a translated language lacks (`pnpm i18n check`), a version not above the channel's latest and a release that already holds this system's files. It publishes with `gh` as a draft it then makes the latest release.
- **macOS signing.** The workflow's macOS jobs take their secrets from the environment `macos-signing`, which only `main` may use, and fail without them or Apple's approval. A local build is notarized through the `notarytool` keychain profile that `APPLE_KEYCHAIN_PROFILE` names; without it the build skips notarization with only a line in its log, so check with `xcrun stapler validate` before publishing. A local build without a certificate is signed ad hoc ([scripts/builder.ts](../../../../../apps/desktop/scripts/builder.ts)), so it needs Open Anyway.
- **Windows signing.** The Windows job signs with Azure Artifact Signing and checks the publisher's signature once the environment `windows-signing` names an account (the workflow lists its variables). Without one it builds an unsigned installer with a warning.

### Not built yet

- The server through npm (`npx helpovi onboard`); publishing it and reserving the name need the maintainer's authorization.
- iOS and Android through the stores, with TestFlight and signed APKs during development. Store requirements include organization developer accounts (D-U-N-S for Apple), privacy declarations and in-app account deletion.
- Brand research for the name, a documentation site, and an independent security audit and penetration test, which need explicit authorization.
- Telemetry off by default or with explicit consent; crash reports only with permission.
