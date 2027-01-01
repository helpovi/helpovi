export const settings = {
  title: "Settings",
  loadError: "Can’t reach the server right now. Check that it’s running, then try again.",
  hermesOffline: "Can’t reach Hermes right now. Check that it’s running, then try again.",
  repair: {
    intro:
      "Repair finds Hermes again, updates its gateway service and checks the connection. Your workspace data stays as it is.",
    start: "Repair the connection",
    running: "Repairing…",
    reason: "What Hermes says",
    done: "Repaired. Helpovi reaches Hermes again.",
    restarting: "Repaired. Helpovi is restarting to use it…",
    notDone: "Helpovi still can’t reach Hermes. The last steps above say why.",
    failed: "The repair stopped before it finished. Try it again.",
    notInstalled: "This server doesn’t run from an installation Helpovi can repair.",
  },
  readOnly: "Only an owner can change this.",
  mainBot: {
    fallback: "Your main Bot",
  },
  sections: {
    label: "Settings sections",
    setup: "Setup",
    account: "Account",
    company: "Workspace",
    models: "Models",
    notifications: "Notifications",
    security: "Security",
    assistants: "AI assistants",
    remoteAccess: "Remote access",
    backups: "Backups",
    memory: "Memory",
    server: "Server",
    changes: "Change log",
    deleted: "Deleted",
    about: "About",
  },
  groups: {
    you: "You",
    workspace: "Workspace and Bots",
    server: "Server and access",
  },
  search: {
    label: "Search settings",
    results: "Settings found",
    found_one: "{{count}} setting found",
    found_other: "{{count}} settings found",
    none: "No setting matches. Try another word.",
    everywhere: "Search all of Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} service",
    services_other: "{{count}} services",
    quiet: "Quiet {{start}}–{{end}}",
    devices_one: "{{count}} device",
    devices_other: "{{count}} devices",
    version: "Version {{version}}",
    serverHealthy: "Running well",
    serverDegraded: "Needs attention",
    serverUnreachable: "Can’t reach Hermes",
  },
  account: {
    title: "Account",
    intro: "People in this workspace see your name and picture.",
  },
  company: {
    title: "Workspace",
    intro: "Everyone in this workspace sees the same name, colour and logo.",
    name: "Name",
    nameHint: "Appears beside the workspace icon, in menus and on the Workspace page.",
    nameFailed: "The name wasn’t saved. Try again.",
    saveName: "Save name",
    timeZone: "Time zone",
    timeZoneNote:
      "New routines and weekly reports follow this clock. Routines you already have keep theirs.",
    timeZoneFailed: "The time zone wasn’t saved. Try again.",
    contents: "In this workspace",
    teams: "Teams",
    budget: "Budget",
    monthlyLimit: "Monthly limit",
    noLimit: "None",
    spent: "Spent this month",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Models",
    modelsNone: "None yet",
    bots: "Bots",
    people: "People",
    transfer: "Move and hand over",
    backupsOn: "On",
    backupsOff: "Off",
  },
  chat: {
    title: "Chat",
    steps: "Show steps while a Bot works",
    stepsNote: "When off, only the latest step shows; tap it to see them all.",
    lookout: "Side notes while a Bot works",
    lookoutNote:
      "After a Bot's longer work for you, a short check of the chat may point out one thing you'd be sorry to miss. It runs on the Bot's own model.",
    suggest: "Suggest my next message",
    suggestNote:
      "After a reply, the empty message box shows what you might ask next. It is sent only when you send it. Each suggestion is one more short request to the Bot's own model, which costs a little.",
  },
  appearance: {
    title: "Appearance",
    theme: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
    sample: "A",
    textSize: "Text size",
    small: "Small text",
    default: "Default text size",
    large: "Large text",
    larger: "Larger text",
    largest: "Largest text",
    note: "Kept with your account, so every device you sign in on looks the same.",
    columnsNote: "Only the page stays on screen. Bring them back with {{keys}}",
    companyColour: "Workspace colour",
    companyColourNote:
      "The icon at the top of the menu uses this colour for everyone. Pick a colour that helps you tell your workspaces apart.",
    companyColourFailed: "The colour did not change. Try again.",
    companyLogo: "Workspace logo",
    companyLogoNote:
      "Everyone sees this logo on the left of a wide screen, in the browser tab and in the desktop app’s workspace list.",
    companyLogoFailed: "The logo did not change. Try again.",
  },
  picture: {
    choose: "Choose a picture",
    change: "Change",
    remove: "Remove",
    unreadable: "Helpovi can’t read that file as a picture. Choose a PNG, JPEG, WebP or SVG.",
  },
  profile: {
    title: "Profile",
    picture: "Your picture",
    pictureNote: "Everyone in this workspace sees it beside your name.",
    pictureFailed: "The picture did not change. Try again.",
    name: "Name",
    nameHint: "The name people see in this workspace.",
    nameEmpty: "Write a name.",
    nameFailed: "The name did not change. Try again.",
    save: "Save",
    email: "Email",
  },
  language: {
    title: "Language",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Time zone",
    note: "Times show, and are set, on this clock.",
    device: "Automatic ({{zone}})",
    server: "The server’s clock",
    company: "The workspace’s clock",
  },
  signOut: "Sign out",
  signingOut: "Signing out…",
  signOutFailed: "Couldn’t sign out. Check your connection and try again.",
  backups: {
    title: "Backups",
    intro:
      "On your schedule, Helpovi backs up the workspace’s records, accounts, working folder and memory. It also backs up the Bots, conversations and routines on each connected computer.",
    unavailable:
      "This server runs without an installation folder, so it makes no backups. Stop Helpovi and copy its data folder yourself.",
    unavailableRestore:
      "To go back to an earlier state, stop Helpovi, put the data folder back from your own copy, and start it again.",
    off: {
      title: "Back up the workspace on a schedule",
      body: "Each backup is encrypted with a recovery key that only you keep. Without the key nobody opens a backup, Helpovi included.",
      start: "Turn on backups",
      bodyKept:
        "Backups go on with the recovery key you saved before. If you no longer have it, make a new one.",
      resume: "Turn on with the saved key",
    },
    key: {
      title: "Your recovery key",
      body: "Keep it in a password manager, or print it and store it safely. It opens every backup made from now on. Helpovi doesn’t keep it and can’t show it again.",
      replacing:
        "Backups made before keep opening only with the old key. Keep the old one until they’re gone.",
      copy: "Copy",
      copied: "Copied",
      save: "Save as file",
      fileName: "helpovi-recovery-key.txt",
      fileText:
        "# Helpovi recovery key\n# It opens the backups made with it: helpovi restore --key-file <this file>, or age -d -i <this file>.\n{{key}}\n",
      saved: "I saved the recovery key",
      turnOn: "Turn on backups",
      useNew: "Use the new key",
      cancel: "Cancel",
      failed: "Couldn’t make a key. Try again.",
      gone: "Another recovery key was made after this one, so backups don’t use this one. Make a new key and save it.",
    },
    status: {
      title: "Status",
      last: "Last backup",
      never: "None yet",
      next: "Next backup",
      soon: "In a few minutes",
      running: "Backing up",
      now: "Back up now",
      failed: "The last backup failed",
    },
    steps: {
      hermes: "Backing up the Bots",
      database: "Backing up Helpovi’s records",
      memory: "Backing up memory",
      archive: "Encrypting the backup",
      folder: "Copying it to the folder",
      s3: "Uploading it to the storage",
    },
    problems: {
      off: "Backups have no recovery key yet.",
      notInstalled: "This server makes no backups.",
      busy: "Another backup or restore is running. Try again when it ends.",
      changed:
        "Bots were working while the backup was made, so no backup was kept. Try again when they’re done.",
      hermes: "Hermes couldn’t back itself up. Check that it’s running, then try again.",
      database: "Helpovi’s records couldn’t be read.",
      archive: "The backup couldn’t be written. Check the free disk space on the server.",
    },
    missingMachines:
      "The last backup is missing data from one or more paired computers. Reconnect them and back up again before restoring the workspace.",
    missingMemory:
      "Memory’s database isn’t in the last backup because memory’s service wasn’t running. Settings, Memory shows it.",
    missingHermesFiles: "Hermes left a few files out of the last backup; the rest is in it.",
    missingMemoryElsewhere:
      "Memory runs as a service of its own that Helpovi can’t back up from here, so its database isn’t in the backup. Back it up where it runs. A restore leaves it as it is.",
    sameVolume:
      "Helpovi runs in a container, and these backups are in the same volume as the workspace. If that volume is lost, so are they. Set up Copy to S3 storage below, or download a backup and keep it somewhere else.",
    leftOut: {
      title: "Not in a backup",
      signIns:
        "The sites Bots are signed in to in their browser. After a restore, sign them in again.",
      downloads:
        "What Bots’ tools can download again, such as local models, programs and caches. The first use after a restore takes longer.",
      memory: "The database of a memory service that Helpovi doesn’t run itself.",
    },
    folderFailed: "The last backup couldn’t be copied into the folder.",
    s3Failed: "The last backup couldn’t be uploaded to the storage.",
    kept: {
      title: "On the server",
      footer: "In {{location}} on the server. Each place keeps the newest {{count}}.",
      incomplete: "Incomplete backup",
      memory: "with memory",
      beforeRestore: "taken before a restore",
      download: "Download the backup of {{date}}",
      none: "The first backup appears here when it’s done.",
    },
    schedule: {
      title: "When",
      shortcuts: "Shortcuts",
      nightly: "Every night at 04:00",
      sixHours: "Every 6 hours",
      hourly: "Every hour",
      weekly: "Sundays at 04:00",
      custom: "Custom",
      clock: "On the server’s clock ({{zone}}).",
      label: "Cron expression",
      hint: "Minute, hour, day of the month, month and day of the week, on the server’s clock ({{zone}}).",
      next: "Next: {{runs}}.",
      invalid:
        "That isn’t a schedule that runs. Write five fields, as 0 4 * * * for every night at 04:00.",
      save: "Save",
      footer:
        "A backup the server missed while it was off runs as soon as it’s back. Back up now runs one at any time.",
    },
    keep: {
      title: "Keep",
      label: "Backups each place keeps",
      roomLabel: "Most room they take in each place, in GB",
      roomHint:
        "Leave it empty for no limit. The oldest go first, and the newest stays even when it is larger.",
      roomInvalid: "Enter a whole number of GB, or leave it empty.",
      hint: "The oldest one goes when a new one is made.",
      invalid: "Enter a whole number from 1 to {{max}}.",
      save: "Save",
    },
    folder: {
      title: "Copy to a folder",
      footer:
        "A folder on the server’s computer, such as another disk or a folder a sync app uploads. Each backup is copied there too.",
      label: "Folder",
      hint: "The full path of a folder that exists, as /mnt/backup/helpovi",
      none: "None",
      save: "Save",
      remove: "Stop copying",
      unwritable:
        "Helpovi can’t write to this folder. Check that it exists and that the server may write to it.",
    },
    s3: {
      title: "Copy to S3 storage",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 or any storage with the S3 API. Each backup is uploaded there too, encrypted.",
      endpoint: "Endpoint",
      endpointHint:
        "As https://<account>.r2.cloudflarestorage.com or https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto for Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folder in the bucket",
      prefixHint: "Optional, ending with /, as helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Leave empty to keep the saved one",
      save: "Check and save",
      remove: "Stop uploading",
      refused:
        "The storage refused the keys ({{code}}). Check the bucket and the key’s permissions.",
      unreachable: "Couldn’t reach the storage. Check the endpoint.",
      needsSecret: "Enter the secret access key.",
    },
    recovery: {
      title: "Recovery key",
      newKey: "Make a new recovery key",
      newKeyHint: "For a key that may have been seen by someone else",
    },
    turnOff: "Turn off backups",
    turnedOff: "Backups are off",
    undo: "Undo",
    saved: "Backup settings saved",
    row: {
      failed: "Last backup failed",
      copyFailed: "Last copy failed",
    },
    tell: {
      title: "Backups aren’t working",
      copyTitle: "Backups aren’t being copied",
      body: "{{why}} Helpovi tries again at the next scheduled time. See what it needs in [Settings, Backups](/settings/backups).",
    },
    restore: {
      title: "Restore",
      footer:
        "Helpovi backs up this server first so you can undo the restore. Restoring replaces workspace data and signs everyone out. A Bot taken from someone after the backup stays taken from them. On a new computer only owners keep their Bots at first. Undo under “Recent changes to the chart” in Organization gives everyone theirs back at once.",
      pairing:
        "On each paired computer, open the Helpovi desktop app. Use that computer’s own archive from the restored backup and a new pairing code from the workspace.",
      start: "Restore a backup",
      startHint: "From the server, the folder, the storage or a file on this device",
      container:
        "Helpovi runs in a container here. A restore stops the container and puts the backup in place when it starts again. Docker and Coolify start it by themselves, unless its restart policy is off. Then start it yourself.",
      noService: {
        title: "This server can’t restart itself",
        body: "Helpovi stops to put a backup in place, and here no service starts it again. Run helpovi restore with the backup’s file on the server’s computer.",
      },
      last: "Last restore",
      stages: {
        fetching: "Downloading the backup from the storage",
        opening: "Opening the backup",
        undoPoint: "Backing up what’s here now, so the restore can be undone",
        stopping: "Stopping Helpovi and its Bots",
        hermes: "Putting the Bots back",
        database: "Putting Helpovi’s records back",
        workspace: "Putting the working folder back",
        memory: "Putting memory back",
        starting: "Starting Helpovi again",
      },
      restarting:
        "Helpovi is stopped while the backup goes in. This page carries on by itself when it’s back.",
      done: "This server was restored from the backup of {{date}}.",
      undo: "To undo it, restore the backup taken before it ({{backup}}) with the same recovery key.",
      changedUndo:
        "Part of the backup is in place. To go back, restore the backup taken before it ({{backup}}) with the same recovery key.",
      hermesNote: "Hermes left some files out.",
      hermesSays: "What Hermes said",
      workspaceAside: "The working folder that was here is now {{folder}} on the server.",
      memoryFailed: "Memory couldn’t be put back. Settings, Memory shows what it needs.",
      signIn:
        "Helpovi is back with the accounts of the backup. Sign in with one as it was then to see how the restore ended.",
      signInAction: "Sign in",
      notBack:
        "Helpovi hasn’t come back yet. Reload this page in a few minutes. If it stays away, start Helpovi, or the container it runs in, on the server’s computer.",
      problems: {
        notInstalled: "This server has no installation to restore.",
        noService:
          "No service starts this server again after a restore. Run helpovi restore on the server’s computer.",
        busy: "A backup or another restore is running. Try again when it ends.",
        updating: "Hermes is being updated. Restore once the update ends.",
        noFile: "The backup isn’t where it was. Choose it again.",
        fetch:
          "The backup couldn’t be downloaded from the storage. Check Copy to S3 storage, then try again.",
        wrongKey: "This recovery key doesn’t open the backup.",
        notABackup: "Helpovi couldn’t verify this backup. Choose another complete backup.",
        otherVersion:
          "A newer version of Helpovi or Hermes made this backup, so nothing was changed. Update Helpovi here first, then restore it.",
        otherAccess:
          "The accounts or permissions here have changed since this backup, or it’s from another workspace, so nothing was changed. Restore it into a new, empty Helpovi before anyone creates an account there.",
        undoPoint: "What’s here now couldn’t be backed up first, so nothing was restored.",
        hermesRefused: "Hermes refused the backup and restored nothing. This Helpovi is unchanged.",
        failed: "The restore stopped before it finished.",
        lost: "The restore ended without saying how.",
      },
      sheet: {
        title: "Restore a backup",
        description: "The backup you choose replaces the workspace data on this server.",
        backup: "Backup",
        choose: "Choose a backup",
        loadFailed: "Can’t list the backups right now.",
        none: "There’s no backup here yet. Upload one from this device.",
        incomplete:
          "You need a complete backup to restore the workspace. Choose another backup or upload a file.",
        unverified: "Unverified",
        checkOnOpen:
          "This file hasn’t been verified. Helpovi checks it with your recovery key before replacing any data.",
        places: {
          here: "On the server",
          folder: "In the folder",
          s3: "In the storage",
        },
        unread: {
          folder:
            "The folder backups are copied to couldn’t be read, so its backups aren’t listed.",
          s3: "The storage couldn’t be reached, so its backups aren’t listed.",
        },
        upload: "Upload a backup file",
        uploading: "Uploading {{name}}: {{percent}}",
        uploaded: "From this device: {{name}}",
        uploadFailed: "The upload stopped. Try again.",
        uploadNoRoom:
          "The server’s disk has no room for this backup. Free some space and try again.",
        cancelUpload: "Cancel the upload",
        key: "Recovery key",
        keyHint:
          "The key you saved when backups were turned on. It starts with AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi backs up the current data, replaces it and signs everyone out. After the restart, sign in with an account from the backup.",
        run: "Restore",
      },
    },
    moving: {
      title: "Moving to another computer",
      steps:
        "Make a complete backup and turn off the old server so the Bots run in only one place. Install the same version of Helpovi on the new computer. Before anyone creates an account there, run helpovi restore with the backup’s file and your recovery key.",
    },
  },
  remoteAccess: {
    title: "Remote access",
    intro: "How phones and other computers reach this Helpovi, at home, in the office or anywhere.",
    now: "Now",
    alsoAt: "Also answers at {{addresses}}.",
    /** Whether the address answers, asked from the server the way a phone elsewhere asks. */
    reach: {
      checking: "Checking whether it opens",
      open: "It opens",
      silent: "It doesn’t open",
      silentWith: {
        cloudflare:
          "Helpovi tried to start the tunnel again. Check this computer’s internet connection and the domain in your Cloudflare account.",
        cloudflareToken:
          "Check in Cloudflare’s dashboard that the tunnel is connected and its public hostname points to this computer.",
        tailscale: "Check that Tailscale is connected on this computer.",
        proxy: "Check that the proxy is running and passes this address to Helpovi.",
        local: "Only this computer opens it.",
        lan: "Only devices on the same network open it.",
      },
      again: "Check again",
    },
    choose: "Change it to",
    kinds: {
      local: "Only this computer",
      lan: "Local network",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel with a token",
      tailscale: "Tailscale",
      proxy: "Own domain and reverse proxy",
    },
    hints: {
      local: "Opens on this computer only, at {{address}}.",
      lan: "Devices on the same network open {{address}}. Passkeys and notifications need HTTPS, so sign in there with your password.",
      lanNone: "This computer has no local network address.",
      cloudflare:
        "Recommended from anywhere: a fixed https address on your own domain, with no open port. Needs a Cloudflare account that holds the domain.",
      cloudflareToken: "For a tunnel you create in Cloudflare’s dashboard: paste its token here.",
      tailscaleReady: "Your devices on the tailnet open https://{{name}} while Tailscale is on.",
      tailscaleStopped: "Tailscale is installed on this computer but not connected.",
      tailscaleMissing: "Tailscale isn’t installed on this computer.",
      proxy: "Caddy, nginx or another reverse proxy you run in front of this computer.",
    },
    hostname: "Address on your domain",
    hostnameHint:
      "Such as helpovi.example.com, without https://. The domain must be in your Cloudflare account.",
    signedIn: "This computer is signed in to Cloudflare.",
    signInFirst:
      "Cloudflare asks you to sign in first: a link shows up here, and you choose the domain and approve.",
    tokenSteps:
      "In Cloudflare’s dashboard, open Zero Trust, Networks, Tunnels and create a tunnel (Cloudflared). Add a public hostname whose service is http://127.0.0.1:{{port}}, then copy the token from the install command shown there: the long text after --token.",
    tokenStepsSocket:
      "In Cloudflare’s dashboard, open Zero Trust, Networks, Tunnels and create a tunnel (Cloudflared). Add a public hostname whose service is unix:{{socket}}, then copy the token from the install command shown there: the long text after --token.",
    token: "Tunnel token",
    tokenHint: "It stays on this computer, readable only by Helpovi.",
    proxyUrl: "The address people open",
    proxyUrlHint: "Such as https://helpovi.example.com.",
    remoteProxy: "The proxy runs on another computer",
    remoteProxyHint: "Then Helpovi listens on the network, not only on this computer.",
    proxyAddress: "The proxy computer’s IP address",
    proxyAddressHint:
      "Such as 192.168.1.10. Helpovi limits sign-in attempts per visitor and learns who is visiting only from this address.",
    onlyThere:
      "Only the computer Helpovi runs on can change this, because a change could cut this device off.",
    onlyThereHow:
      "On that computer, open {{address}}. On a server without a screen, run helpovi connect.",
    leaving:
      "Phones and other computers can’t open {{address}} after the change. They open {{next}} instead.",
    leavingAll:
      "Phones and other computers can’t open {{address}} after the change. Helpovi then opens only on this computer.",
    passkeys:
      "A passkey works only at the address it was made at: at the new address, sign in with your password once and add a passkey there.",
    apply: "Apply",
    applying: "Applying…",
    stop: "Stop",
    stopped: "Stopped. Nothing changed.",
    steps: {
      download: "Downloading cloudflared",
      signIn: "Waiting for the Cloudflare sign-in",
      tunnel: "Setting up the tunnel",
      route: "Pointing the address at the tunnel",
      serve: "Turning on the tailnet address",
    },
    starting: "Starting",
    signInTitle: "Sign in to Cloudflare",
    signInBody:
      "Open the sign-in, choose the domain and approve. This page goes on by itself once you approve; the link works on any device.",
    signInOpen: "Open Cloudflare sign-in",
    restarting: "Saved. Helpovi is restarting with the new address…",
    back: "Remote access changed. Helpovi answers at {{address}}.",
    later: "Saved. It applies the next time Helpovi starts.",
    timeout: "Helpovi hasn’t come back yet. Wait a moment, then reload this page.",
    proxySettings: "Put these settings in your proxy. They’re also saved in {{folder}}.",
    done: "Done",
    tryAgain: "Try again",
    replaceRecord: "Point it here",
    notInstalled:
      "This Helpovi runs without the installer, in a container for example, so its address is set where it runs.",
    answersAt: "It answers at {{addresses}}.",
    problems: {
      busy: "Another change is under way. Try again when it ends.",
      notInstalled: "This Helpovi runs without the installer, so its address is set where it runs.",
      hostname: "Give an address such as helpovi.example.com, without https://.",
      token: "That doesn’t look like a tunnel token.",
      proxyUrl: "Give a full address, such as https://helpovi.example.com.",
      proxyAddress: "Give an IP address, such as 192.168.1.10.",
      noLanAddress: "This computer has no local network address.",
      download:
        "cloudflared couldn’t be downloaded. Check this computer’s internet connection and try again.",
      signIn: "The Cloudflare sign-in didn’t finish. Try again and approve in the page that opens.",
      tunnel: "Cloudflare didn’t set up the tunnel. Try again in a moment.",
      recordExists: "{{host}} already points somewhere else. Point it at this tunnel instead?",
      route:
        "Cloudflare didn’t create the address. Check that the domain is in the Cloudflare account you signed in with.",
      tailscaleMissing:
        "Tailscale isn’t installed on this computer. Install it from tailscale.com and connect it, then try again.",
      tailscaleStopped: "Tailscale is installed but not connected. Connect it, then try again.",
      addressUsed: "Another workspace uses this address. Choose a different hostname.",
      tailscaleServe:
        "Tailscale didn’t open the address. HTTPS may need turning on for the tailnet in Tailscale’s admin console.",
      failed: "Remote access couldn’t be changed. Try again.",
    },
  },
  keepAwake: {
    title: "Keep this computer awake",
    off: "Off",
    offHint: "The computer sleeps on its own schedule, even while Bots work.",
    working: "While Bots work",
    workingHint: "The computer stays awake while any Bot on it is working.",
    always: "Always",
    alwaysHint: "The computer stays awake as long as Helpovi runs.",
    holding: "Kept awake now.",
    resting: "Not kept awake now.",
    lid: "Closing a laptop’s lid still puts it to sleep.",
    notHere:
      "Helpovi runs in a container here, so it can’t keep the computer awake. Set sleep on the computer that runs the container.",
    failed: "Couldn’t change it. Try again.",
  },
  health: {
    title: "Health",
    logs: "Logs",
    logsLine: "What Hermes and this server wrote down as they worked",
    hermesLogs: "What Hermes recorded on this computer",
    issues: "Settings problems",
    issuesNone: "On this computer, Hermes finds nothing wrong in any Bot’s settings.",
    issuesCount_one: "{{count}} problem",
    issuesCount_other: "{{count}} problems",
    issuesFailed: "Couldn’t read the settings problems.",
    codex:
      "On OpenAI models, Codex answers for this Bot instead of Hermes. Helpovi doesn’t support that: the Bot can’t use its memory or Helpovi’s tools there.",
    codexLeave: "Use Hermes",
    codexLeaveFor: "Use Hermes for {{name}}",
    codexLeft: "Hermes answers for {{name}} from its next reply",
    codexFailed: "Couldn’t change it. Try again.",
    error: "Error",
    warning: "Warning",
    audit: "Security check",
    auditRun: "Check now",
    auditRunning: "Checking the packages Hermes runs on…",
    auditNever: "Not checked yet",
    auditClean_one: "No known vulnerabilities in {{count}} package",
    auditClean_other: "No known vulnerabilities in {{count}} packages",
    auditFound_one: "{{count}} known vulnerability, {{components}} packages checked",
    auditFound_other: "{{count}} known vulnerabilities, {{components}} packages checked",
    auditAt: "Checked {{day}}, {{time}}",
    auditFailed: "The check didn’t finish. Hermes said:",
    auditStartFailed: "Couldn’t start the check. Try again.",
    auditPrivacy:
      "Hermes checks the packages used by Hermes, its plugins and the default Bot’s connections on this computer. It sends only package names and versions to OSV.dev, a public vulnerability database.",
    fixedIn: "Fixed in {{versions}}",
    noFix: "No fixed version yet",
    severity: {
      critical: "Critical",
      high: "High",
      moderate: "Moderate",
      low: "Low",
      unknown: "Unrated",
    },
  },
  problems: {
    what: {
      value: "The setting “{{setting}}” has a value Hermes can’t use: {{now}}.",
      hidden: "The setting “{{setting}}” has a value Hermes can’t use.",
      timezone:
        "This Bot’s time zone, “{{now}}”, doesn’t exist, so its clock and routines use the server’s time.",
      list: "The setting “{{setting}}” holds a list as plain text, so Hermes ignores it: {{now}}",
      misplaced: "The setting “{{setting}}” stands where Hermes doesn’t read it.",
      twice: "The setting “{{setting}}” is there twice, and Hermes reads only one of them.",
      differs:
        "The setting “{{setting}}” has two different values: {{next}}, which this Bot’s model uses, and {{now}}, which Hermes doesn’t read.",
      servers: "The list of model servers this Bot can use has a mistake.",
      backup:
        "This Bot’s backup model isn’t set up right, so it may not step in when the main model fails.",
      unreadable: "This Bot’s settings can’t be read, so it may not answer.",
      other: "Something in this Bot’s settings isn’t right.",
    },
    repair: {
      usual: "Fix puts back Hermes’s own value: {{next}}.",
      cleared: "Fix takes this value out, and Hermes goes on without one.",
      timezone: "Fix takes it out, and the Bot keeps the server’s time zone.",
      list: "Fix turns the text into the list it holds, and it counts from then on: {{next}}",
      twice: "Fix removes the one Hermes doesn’t read. Nothing else changes.",
    },
    fix: "Fix",
    fixFor: "Fix this setting of {{name}}",
    fixed: "{{name}}’s setting is repaired",
    stays: "Hermes still finds this problem in {{name}}’s settings",
    fixFailed: "Couldn’t repair it. Try again.",
    undoFailed: "Couldn’t bring the old value back. Try again.",
    ask: "Let a Bot fix this",
    askFor: "Let a Bot fix this setting of {{name}}",
    mainOut:
      "Your main Bot {{bot}} can’t be asked right now. Repair the server’s connection to Hermes, then try again.",
    details: "Details",
    message:
      "Hermes finds a problem in the settings of {{name}}. Please fix it: look at the setting first, change it with the settings action so I can undo it, then check that the problem is gone. If you may not change it, or two values differ and you can’t tell which one is right, change nothing and tell me in plain words what to do. This is what Hermes says:",
  },
  logs: {
    title: "Logs",
    intro:
      "The newest lines, with the newest at the end. They can hold what a Bot read or wrote, so only you see them.",
    source: "Log",
    bot: "Bot",
    level: "Level",
    search: "Search",
    searchHint: "Shows only the lines that hold these words.",
    refresh: "Refresh",
    sources: {
      errors: "Errors",
      agent: "Bot work",
      gateway: "Gateway",
      mcp: "Connections",
      update: "Hermes updates",
      server: "Helpovi server",
    },
    levels: {
      all: "All",
      info: "Info",
      warning: "Warnings",
      error: "Errors",
    },
    lines: "Log lines",
    empty: "No lines match.",
    noServerLog:
      "This server isn’t installed as a service here, so its log is wherever Helpovi was started.",
    failed: "Couldn’t read the log.",
  },
  server: {
    title: "Server",
    intro: "How Hermes is running on this computer.",
    status: "Status",
    healthy: "Running well",
    degraded: "Needs attention",
    hermes: "Hermes",
    plugin: "Helpovi plugin",
    pluginOff: "Not turned on",
    pluginStopped:
      "Workspace features stay hidden until the plugin is on. In chat, ask {{name}} to turn on the helpovi plugin in Hermes.",
    background: "Messaging and Routines",
    running: "Running",
    stopped: "Stopped",
    backgroundStopped:
      "Routines and messaging apps wait until it runs again. Ask {{name}} in chat to start it.",
    storage: "Storage",
    storageOk: "Healthy",
    storageDegraded: "Needs attention",
    unknown: "Unknown",
    apps: "Messaging apps",
    appsCount: "{{connected}} of {{configured}} connected",
    memory: "Memory",
    disk: "Disk",
    free: "{{free}} free of {{total}}",
    memoryElevated: "Memory is running low. Bots may slow down.",
    memoryCritical: "Memory is almost full. Hermes may stop until some is freed.",
    diskElevated: "Disk space is running low.",
    diskCritical: "The disk is almost full. New work may not be saved until space is freed.",
    data: "Where Hermes stores data",
    dataLine: "Hermes keeps this computer’s chats, memory, Routines and task board here.",
    update: "Hermes updates",
    checking: "Checking…",
    upToDate: "Up to date",
    updateAvailable: "A newer Hermes is available",
    behind_one: "{{count}} change behind",
    behind_other: "{{count}} changes behind",
    updateUnknown: "Couldn’t check for updates right now.",
  },
  workspaces: {
    title: "Other workspaces on this server",
    refresh: "Refresh workspaces",
    loadFailed: "Couldn’t load the workspace list. Try refreshing it.",
    empty: "This is the only workspace on this server.",
    name: "New workspace name",
    hint: "Each workspace has its own accounts, Bots and files.",
    invalid: "Enter a name with 1 to 80 characters.",
    create: "Create workspace",
    making:
      "This can take about a minute, then it opens by itself. If you leave this page, setup goes on and you can open the workspace from Settings.",
    steps: {
      hermes: "Its own home in Hermes",
      plugin: "The connection between Hermes and Helpovi",
      start: "Its database and first start",
    },
    createFailed: "Couldn’t confirm the new workspace. Check the list before trying again.",
    open: "Open",
    openNamed: "Open {{name}}",
    openFailed: "Couldn’t open this workspace. Try again.",
    unavailable: "Unavailable. Refresh the list to check again.",
  },
  machines: {
    title: "Hermes computers",
    primary: "This server",
    unnamed: "Computer {{id}}",
    add: "Pair another computer",
    empty: "No computers are paired yet.",
    refresh: "Refresh computers",
    loadFailed: "Couldn’t load the computers linked to this workspace.",
    state: {
      online: "Online",
      pending: "Checks pending",
      offline: "Offline",
      paused: "Paused",
      unpaired: "Needs pairing",
    },
    pending:
      "Work is on hold until Helpovi checks the workspace rules, budgets, plugins and file access.",
    paused: "Reconnect to let this computer reach the workspace again.",
    unpaired: "Create a new pairing code to connect this computer again.",
    address: "Computer address",
    version: "Hermes version",
    identity: "Hermes installation ID",
    seen: "Last connected",
    never: "Never",
    capabilities: "Reported features",
    pluginFailed: "Couldn’t check the Helpovi plugin.",
    noModules: "No modules",
    roster: "Bot list",
    busyInput: "Messages while a Bot is working",
    none: "None reported",
    name: "Computer name",
    invalid:
      "Use 1 to 64 characters. Letters, numbers, spaces, periods, underscores, hyphens and parentheses are allowed.",
    create: "Get pairing code",
    pairHelp:
      "Open the companion installer on the other computer. Enter your workspace’s HTTPS address and this one-time code.",
    expires: "This code expires at {{time}} and disappears when you close this window.",
    expired: "The code expired. Close this window and request a new code.",
    pairFailed: "Couldn’t get a code. Check the computer list before trying again.",
    rename: "Rename",
    save: "Save name",
    test: "Test connection",
    testing: "Testing connection…",
    testOk: "The computer responded.",
    testFailed: "No response. Check that the companion is running and try again.",
    disconnect: "Pause connection",
    reconnect: "Reconnect",
    rotate: "Replace pairing key",
    recoveryId: "Computer ID for recovery from a backup",
    rotateWarning:
      "Creating a code immediately disables the current key. This computer must pair again before it can reconnect.",
    revoke: "Revoke access",
    revokeWarning:
      "This permanently removes the computer’s access to this workspace. You can’t undo it. Data on the other computer stays there.",
    saving: "Saving changes…",
    failed: "Couldn’t confirm the change. Refresh the computer list before trying again.",
  },
  maintenanceRisk:
    "Maintenance may also interrupt {{names}}. Reconnect any offline machines and coordinate the update or repair on machines that share Hermes.",
  unknownMachine: "unidentified machine",
  updates: {
    title: "Helpovi updates",
    notSetUp:
      "Automatic updates are not set up in this version. It does not look for new versions by itself.",
    neverChecked: "Not checked yet",
    checked: "Up to date. Last checked {{time}}.",
    checkedWaiting: "Last checked {{time}}",
    check: "Check now",
    checking: "Checking…",
    checkFailed: "Couldn’t check. Try again.",
    loadFailed: "Couldn’t load Helpovi’s updates.",
    problem: {
      unreachable: "The last check got no answer. Helpovi tries again within about an hour.",
      refused:
        "The last check found something Helpovi’s makers did not sign. It was not used, and this version keeps running.",
      tooNew:
        "There is a new version this one can’t read. Run helpovi update on the server, or install the newest desktop app.",
      older: "The last check found an older version than one already seen. It was not used.",
    },
    quiet: {
      unreached:
        "Helpovi has not reached its update address for two weeks, so it may be missing security updates. Check the server’s internet connection.",
      old: "Helpovi has seen nothing new for months. If you know of a newer version, this server may not be reaching it.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Urgent security update",
      security: "Security update",
      ordinary: "New version",
    },
    when: "Installs by itself after {{from}}, once your Bots finish what they are doing, and by {{latest}} at the latest.",
    whenQuiet:
      "Installs by itself after {{from}}, once nobody is using Helpovi and your Bots finish what they are doing, and by {{latest}} at the latest.",
    postponed:
      "Put off until {{from}}. It installs by itself after that, by {{latest}} at the latest.",
    hold: {
      hermes:
        "It needs Hermes {{hermes}} or newer. Update Hermes below first. A Hermes update can’t be undone, so Helpovi does not do it by itself.",
      shared:
        "Another Helpovi on this computer uses the same Hermes, so it does not install by itself. Pick a good time and install it here.",
      off: "Automatic installation is off, so it waits for you.",
      takenBack: "Someone went back to the version before it, so it does not install by itself.",
      failed: "It couldn’t be installed several times, so it does not try again by itself.",
    },
    way: {
      container:
        "This Helpovi runs from a Docker image. Before you update it, make a backup and download it or copy it to S3 storage. Then update the image where you host it.",
      noService:
        "This server has no background service, so it can’t restart itself. Run helpovi update on the server to get new versions.",
      development: "This is a development copy. It gets new versions with its code.",
      workspace:
        "The first workspace on this server takes care of updates for all of them. Open its settings to see them.",
    },
    backUpFirst: "Go to Backups",
    notes: "What changes",
    install: "Install now",
    postpone: "Put off a day",
    installHint: "Helpovi is away for a minute or two while it installs. Your Bots keep working.",
    failedAction: "That didn’t work. The page now shows where things stand.",
    running: {
      starting: "Installing Helpovi {{version}}. Getting ready…",
      downloading: "Installing Helpovi {{version}}. Downloading…",
      checking: "Installing Helpovi {{version}}. Checking the download…",
      installing: "Installing Helpovi {{version}}. Helpovi will be away for a minute or two…",
    },
    lastDone: "Helpovi {{version}} was installed on {{time}}.",
    lastFailed: "Helpovi {{version}} couldn’t be installed on {{time}}. {{why}}",
    why: {
      busy: "A backup or another change was running. Helpovi tries again.",
      download: "The download did not finish.",
      refused: "The download was not the signed version, so it was not used.",
      hermes: "Hermes is older than it needs.",
      update: "The earlier version still runs.",
      interrupted: "It was cut off, and the earlier version still runs.",
    },
    automatic: "Install updates automatically",
    automaticHint:
      "Helpovi gets new versions ready in the background and switches while nobody is using it. You get a message before and after a security update.",
    automaticFailed: "Couldn’t change this. Try again.",
    tell: {
      willTitle: "Helpovi {{version}} fixes a security problem",
      willBody:
        "It installs by itself after {{from}}, once your Bots finish what they are doing, and by {{latest}} at the latest. You can put it off in Settings, Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} is out",
      newBody: "Install it in Settings, Server when it suits you.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} fixes a security problem and needs you",
      needs: {
        hermes:
          "It needs Hermes {{hermes}} or newer. A Hermes update can’t be undone, so update Hermes in Settings, Server first, then install Helpovi there.",
        shared:
          "Another Helpovi on this computer uses the same Hermes, so it does not install by itself. Pick a good time and install it in Settings, Server.",
        off: "Automatic installation is off. Install it in Settings, Server.",
        container:
          "This Helpovi runs from a Docker image. Make a backup in Settings, Backups first and download it. Then update the image where you host it.",
        noService: "Run helpovi update on the server to install it.",
      },
      doneTitle: "Helpovi {{version}} is installed",
      doneBody: "It replaced version {{from}}. Everything runs again.",
      failedTitle: "Helpovi {{version}} couldn’t be installed",
      failedBody:
        "Version {{from}} still runs, and Helpovi does not try again by itself. Settings, Server shows what happened.",
      failedAgain:
        "Version {{from}} still runs. Helpovi tries again by itself. Settings, Server shows what happened.",
      quietTitle: "Helpovi may be missing updates",
      quietBody:
        "This server has not seen a fresh update notice for a long time. Settings, Server shows why.",
    },
  },
  /** What the server found when it tried an updated Hermes. */
  hermesCheck: {
    works: "Checked: a message and a routine work",
    chats: "Checked: a routine works, a message doesn’t",
    routines: "Checked: a message works, a routine doesn’t",
    chatsAndRoutines: "Checked: a message and a routine don’t work",
    waiting: "A message and a routine will be tried soon",
    running: "Trying a message and a routine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, checked {{when}}",
    messageSaid: "What Hermes said about the message: {{reason}}",
    routineSaid: "What Hermes said about the routine: {{reason}}",
    next: "The work this stops waits. In For you you can check again.",
    cost: "After each update of Hermes your main Bot gets one short message and runs one routine that sends nothing. Each costs one small turn.",
  },
  hermesUpdate: {
    start: "Update",
    startUntested: "Update anyway",
    untested: "Hermes {{version}} is out, not tested with this Helpovi yet",
    untestedAny: "A newer Hermes is out, not tested with this Helpovi yet",
    untestedHint:
      "A Helpovi update will bring the tested version. If you update Hermes now, parts of Helpovi may stop working, and Helpovi can’t take Hermes back.",
    ahead: "Hermes {{version}} is newer than this Helpovi was tested with",
    aheadFine:
      "Everything Helpovi calls is still there. A change in how Hermes behaves would not show here.",
    aheadUnknown: "Helpovi couldn’t check whether everything it calls is still there.",
    aheadAffected:
      "These parts may not work until Helpovi is updated: {{parts}}. Hermes no longer offers something they call.",
    part: {
      connection: "the connection to Hermes",
      plugin: "Helpovi’s plugin in Hermes",
      chat: "chat",
      bots: "Bots",
      groups: "groups",
      models: "models and accounts",
      connections: "connections",
      passwords: "passwords and keys",
      abilities: "abilities",
      tasks: "tasks",
      routines: "Routines",
      memory: "memory",
      files: "files",
      messaging: "messaging apps",
      computer: "the Bots’ computer",
      voice: "voice",
      apps: "apps",
      settings: "server settings",
    },
    starting: "Starting the update…",
    waiting: "Waiting for {{names}} to finish their work. Hermes changes nothing until then.",
    waitingAnyone: "Waiting for the running work to finish. Hermes changes nothing until then.",
    waitLeft_one:
      "If the work goes on for more than {{count}} minute, the update stops without changing anything.",
    waitLeft_other:
      "If the work goes on for more than {{count}} minutes, the update stops without changing anything.",
    stopWork: "Stop their work and update now",
    cancel: "Cancel the update",
    cancelling: "Cancelling the update…",
    updating: "Updating Hermes…",
    fitting: "Hermes is updated. Helpovi is getting ready to use it…",
    steps: "Hermes’s steps",
    passed: "That choice isn’t available anymore.",
    restarting: "The new Hermes is in. Helpovi is restarting to use it…",
    restartingVersion: "Hermes {{version}} is in. Helpovi is restarting to use it…",
    done: "The new Hermes is ready, and your Bots are reachable again.",
    doneVersion: "Hermes {{version}} is ready, and your Bots are reachable again.",
    note: "Hermes left one thing for you to do:",
    notReached:
      "Hermes was updated, but Helpovi can’t reach it yet. Repairing the connection brings it back.",
    failed: "The update didn’t finish. If a Bot doesn’t answer, repair the connection.",
    refused: "Hermes didn’t start the update.",
    lost: "Helpovi lost track of the update. Check again in a moment, and repair the connection if a Bot doesn’t answer.",
    cancelled: "The update was cancelled. Nothing changed.",
    notInstalled:
      "This server doesn’t run from an installation Helpovi can update, so Hermes is updated where it was installed.",
    elsewhere:
      "This Hermes is updated with what runs it, such as its container image, not from here.",
    hermesSays: "What Hermes says",
  },
  whatsNew: {
    title: "What’s new",
    heading: "New in Helpovi {{version}}",
    intro: "Helpovi was updated. Here is what it brought.",
    row: "What’s new",
    rowHint: "What this version of Helpovi brought",
    done: "Got it",
    open: "Open",
    notes: {
      restingFaces: {
        title: "Less work for your phone",
        body: "A Bot’s face now rests while nothing happens, so the phone app works less while a chat is open.",
      },
      appLockTime: {
        title: "Choose when the phone app locks",
        body: "With the app lock on, a short look at another app no longer asks who you are. You choose how long you can be away.",
      },
      accessAtHome: {
        title: "Remote access is safer to change",
        body: "It now changes only on the computer Helpovi runs on, so nobody cuts off their own phone by mistake.",
      },
      quietUpdates: {
        title: "Updates install themselves",
        body: "New versions now go in while nobody uses Helpovi and no Bot works, without steps to follow. An owner can turn this off.",
      },
      worksLocally: {
        title: "No interruption on Helpovi’s own computer",
        body: "The desktop app there no longer needs the outside connection. A browser there is offered the same page without it, in one press.",
      },
      everyDevice: {
        title: "Notifications reach all your devices",
        body: "Your phone, browsers and desktop app now hear the same news together, and one that could not be delivered is tried again.",
      },
      findSettings: {
        title: "Find any setting",
        body: "Settings are in three groups, and the search above them opens the one you mean, right at its place.",
      },
      keptForms: {
        title: "What you started writing stays",
        body: "Close a new task, a routine or a comment halfway, and it is there when you come back, as long as the app stays open.",
      },
      openSource: {
        title: "Helpovi is open source",
        body: "Its license is now Apache 2.0, so you may use, change and share it, for your business too.",
      },
      remoteBack: {
        title: "Remote access comes back by itself",
        body: "If the connection that opens Helpovi from elsewhere stops, it starts again by itself. Repair brings it back too.",
      },
      assistantsDoAll: {
        title: "Your own AI assistant can do all you can",
        body: "ChatGPT, Claude and others you connect now know how work is done here and can do what you can do, files and settings included.",
      },
      loginsFile: {
        title: "Add many logins at once",
        body: "Export your passwords from your browser and choose the file on a Bot’s Passwords page. You pick which logins the Bot gets.",
      },
      fasterChat: {
        title: "Quicker in the chat",
        body: "Answer a Bot’s question by its number, bring back your earlier messages with the up arrow, and write “stop” to end a reply.",
      },
      lastDay: {
        title: "Routines can end by themselves",
        body: "Give a routine a last day, and it stops after it.",
      },
      safeReturn: {
        title: "Older backups work, and going back is safer",
        body: "Helpovi now restores backups made by an earlier version, and going back to the version before can bring your saved data back too.",
      },
      updateReady: {
        title: "Updates get ready in the background",
        body: "From the next update on, Helpovi downloads and checks a new version before you install it, so you have less to wait for.",
      },
      ownModel: {
        title: "Your main Bot keeps its own model",
        body: "When you choose a model for your main Bot, it stays with that one, even if you change the default for the other Bots.",
      },
      saferConnections: {
        title: "A security fault is closed",
        body: "Someone on the internet could have made Helpovi stop working. This version closes that gap, and you have nothing to do.",
      },
      oneYes: {
        title: "One yes for all the work",
        body: "With full access for the workspace, Bots send messages, change records and buy within your limit without asking again. You give it once under Operating policy.",
      },
      findsAndSettles: {
        title: "Your main Bot takes care of what it finds",
        body: "With full access it looks through your connected accounts three times a day, settles what needs doing and tells you in your chat.",
      },
      untilDone: {
        title: "Bots go on until the work is done",
        body: "In work with several steps, a Bot goes on by itself until everything is finished. You no longer have to write “go on”.",
      },
      wholeLists: {
        title: "Long lists in one go",
        body: "A Bot can answer, change or write something for every row of a long list, and does no row twice.",
      },
      outsideAssistants: {
        title: "Use Helpovi from ChatGPT or Claude",
        body: "Connect an AI assistant you already use. It works here with your rights, and you can disconnect it at any time.",
      },
      freshChat: {
        title: "Start a chat afresh",
        body: "Write /new to leave the earlier messages behind. You can still read them, and the Bot keeps its memory, rules and skills.",
      },
      workspaceComputers: {
        title: "Bots work only on the workspace’s computers",
        body: "They have full use of the computers Helpovi runs on, and never work on your own phone or computer. You use those to write and to see results.",
      },
      mainBotEquips: {
        title: "Your main Bot equips the other Bots",
        body: "It gives them the tools and permissions their work needs without asking you, and tells you afterwards. To decide yourself, lower the main Bot’s level on its page.",
      },
      botPlugins: {
        title: "Find plugins for your Bots",
        body: "Browse new tools on one page and give them to every Bot or only to those you pick.",
      },
      routineSkill: {
        title: "Routines follow written steps",
        body: "A Bot can write down how repeated work is done and checked. Each run follows it, and the result is checked against it.",
      },
      workAsApp: {
        title: "An app for work that goes on",
        body: "For orders, products or customers it follows for weeks, a Bot can build an app that keeps the history. At first only you see it.",
      },
      betterWay: {
        title: "Bots notice when they go in circles",
        body: "In a long piece of work a Bot stops to ask itself whether there is a better way.",
      },
      shorterRules: {
        title: "Rules stay short",
        body: "When memory is on, the memory Bot puts shared rules in fewer words at night. The change log keeps every earlier text.",
      },
      newName: {
        title: "Novogent is now Helpovi",
        body: "Only the name changed. Your Bots, chats, files and settings are the same. On a phone, install the Helpovi app and sign in again.",
      },
      botsAfterRestart: {
        title: "Bots come back after a restart",
        body: "A restart or a system update of the computer could leave every Bot out of reach. Your Bots now stay connected.",
      },
      nextStep: {
        title: "A goal that falls behind gets its next step",
        body: "The Bot that answers for the goal looks for work that moves it, or asks you. You can take a goal over at any time.",
      },
      secondLook: {
        title: "Work that matters gets a second look",
        body: "Another Bot checks figures people act on and mail that leaves the company before the task is done. You can take the check off a task.",
      },
      leftToBot: {
        title: "Stop answering the same question",
        body: "After five plain yeses to one kind of question, For you offers to leave it to the Bot for 90 days.",
      },
      undoInChat: {
        title: "Undo a file change in the chat",
        body: "Undo is now beside the reply that changed a file or a page.",
      },
      asksLess: {
        title: "See whether Bots ask you less",
        body: "Week by week, see how many questions a Bot asked and how much of its work was sent back.",
      },
      phoneCatchesUp: {
        title: "The phone app does more",
        body: "Plan cards, start routines by events, manage people, mail and memory, and comment on files from your phone.",
      },
      ownersRead: {
        title: "Owners can read every chat",
        body: "An owner can open what people write with the Bots and in groups, and only read it. Members still see only their own chats and those shared with them.",
      },
      quietTopics: {
        title: "Quiet topics put themselves away",
        body: "A topic nobody has written in for 30 days moves to the archive. Pinned topics and those with open work stay. Write in an archived one and it is back.",
      },
      botMail: {
        title: "Forward mail to a Bot",
        body: "An owner connects a mailbox to a Bot on the Bot’s page. Then forward it what it should work on. Confirm once the addresses you write from.",
      },
      meetingNotes: {
        title: "Let a Bot take notes in a call",
        body: "Send a Bot to a Google Meet call from its page. Afterwards you read the summary and the decisions, and put tasks on the board.",
      },
      fileVersions: {
        title: "Go back to an earlier file",
        body: "When a Bot hands over a file again, the earlier versions stay. Open the file to compare them or put one back.",
      },
      mailStyle: {
        title: "Bots can write mail the way you do",
        body: "Choose mails you sent, and your Bots learn how you greet, answer and close. You decide which of it they keep.",
      },
      nameThings: {
        title: "Point to a topic, task or file with @",
        body: "Type @ in a Bot’s chat and pick what you mean. The Bot then reads exactly that one.",
      },
      decideAlone: {
        title: "Choose how far Bots decide alone",
        body: "Set Guided, Standard or Independent for the whole company, a team or one Bot. A Guided Bot’s messages to people outside wait for you as drafts.",
      },
      sendsOutside: {
        title: "Bots now send to people outside",
        body: "When someone in the company stands behind the work, a Bot’s message goes out and is recorded under Decisions. Work that a message from outside started still waits as a draft. An owner can hold every message under Operating policy.",
      },
      peopleRights: {
        title: "Give people exactly what they need",
        body: "Owners reach every Bot. A member can be allowed to make Bots, use the working folder, set budgets or invite people, each on its own.",
      },
      freshData: {
        title: "Old data no longer goes unnoticed",
        body: "List the data your company relies on, the Bot that keeps it and how old it may get. When it gets too old, that Bot is given a task to refresh it.",
      },
      routineChecked: {
        title: "A Bot can check a routine’s results",
        body: "Choose a Bot that reads every result of a routine and asks for corrections. After two corrections a person decides. A routine that fails is given to the Bot above.",
      },
      signInCode: {
        title: "A code after your password",
        body: "Add an authenticator app under Sign-in and security. Signing in with your password then also asks for its code.",
      },
      ownLayout: {
        title: "Arrange the chat your way",
        body: "Hide both sidebars, pin chats to the top of the list and choose how wide messages run. Your other devices follow.",
      },
      menuBarPanel: {
        title: "Your Bots in the Mac’s menu bar",
        body: "The desktop app’s menu bar icon opens a panel with your workspaces, their Bots and a quick chat.",
      },
      makingBot: {
        title: "Watch a new Bot get ready",
        body: "While Hermes sets a new Bot up, its page shows each step as it finishes. You can leave; the Bot is still made.",
      },
      languageLook: {
        title: "Your language and look from the start",
        body: "A new person picks the language and look of their device first. The language starts as the device’s own, else English.",
      },
      securityUpdates: {
        title: "Security updates install themselves",
        body: "Helpovi now installs its own security updates and tells the owner. Where it can’t, as in Docker, the owner sees a notice with what to do. The owner can switch this off under Settings, Server.",
      },
      botsCall: {
        title: "Bots can call you",
        body: "A Bot can ring you in Helpovi when you asked it to or when something is important. You choose which Bots may call, and when.",
      },
      setupInChat: {
        title: "Set up by talking to a Bot",
        body: "The main Bot leads the owner through the setup in the chat and does most of it itself after a yes.",
      },
      designedCards: {
        title: "Better-looking cards from your Bots",
        body: "What a Bot draws in a reply now sits on a card with room at its edges, with its own fonts and icons. Bots start from fifteen finished designs, and hear of it when text was hard to read or ran off the card.",
      },
      cardsEverywhere: {
        title: "Drawn cards wait for nothing outside",
        body: "A card a Bot draws no longer waits for fonts or styles from another site, and it also shows when you open Helpovi at an address without https.",
      },
      repliesStay: {
        title: "Replies stay where they are",
        body: "A reply, or a page you opened from it in full screen, no longer closes or disappears for a moment when the Bot’s next reply starts right after it.",
      },
      onAMac: {
        title: "Tested on a Mac",
        body: "Helpovi has now run on a Mac with Apple silicon: the desktop app, the server in the background, its updates and Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Pull to refresh on a phone",
        body: "In the app added to a phone’s home screen, pull down from the top of a page to load it again with the newest version.",
      },
      pagesAfterUpdate: {
        title: "Pages open after an update",
        body: "A page left open from before an update loads the new version by itself, instead of stopping on an error.",
      },
      memoryCap: {
        title: "Memory works with more models",
        body: "Memory now asks every model for its answer the way that model expects, so models such as DeepSeek can extract what conversations teach.",
      },
      notePlaces: {
        title: "Notifications open their own place",
        body: "A Bot’s reply opens its chat at that reply, in an app added to a phone’s home screen too, and a request to take over a computer opens that request.",
      },
      memoryFormat: {
        title: "Memory learns with more models",
        body: "A memory model that refuses the answer format memory asks for now answers without it, so memory keeps what conversations teach.",
      },
      liveChat: {
        title: "Replies you can follow",
        body: "A reply shows as the Bot writes it, on a phone too. An edited message shows at once, and the words of a Bot’s steps can be copied.",
      },
      pauseAll: {
        title: "Pause all",
        body: "One switch holds every Bot: routines and new turns wait until anyone resumes, and work already running finishes.",
      },
      forYou: {
        title: "For you as a list",
        body: "What waits for you stands in one list, newest first, and each item opens beside it, answered there with Undo.",
      },
      views: {
        title: "Views for a Bot’s data",
        body: "Bots can reuse a saved view to display results in replies. Open Views to see or remove the views in your workspace.",
      },
      calls: {
        title: "Calls that hear you live",
        body: "A call hears each turn as you speak, answers in your language and speaks while its audio is still being made.",
      },
      planBudget: {
        title: "What is left of a plan",
        body: "A Bot billed to a plan shows on the Budget page how much of that plan is left.",
      },
      restoreBackup: {
        title: "Restore a backup in the app",
        body: "You or a Bot can restore the workspace from a backup on the Backups page.",
      },
      usageHistory: {
        title: "Usage history",
        body: "What the Bots cost and the tokens they used, per service, model and Bot, over 7, 30 or 90 days.",
      },
      pageLinks: {
        title: "Links to the right page",
        body: "When a Bot points you to a setting, its link opens that page in the app, as a card when it stands alone.",
      },
      reviews: {
        title: "Review a Bot’s options one by one",
        body: "Approve, change with a note or skip each option a Bot asks you to review, then send them together.",
      },
      tasksLine: {
        title: "A Bot’s open tasks above its chat",
        body: "A line above the message field lists what the Bot still has to do, and each task opens from it.",
      },
      learning: {
        title: "Choose how a Bot learns",
        body: "On a Bot’s memory page, turn learning on its own on or off, or have it ask before it keeps something.",
      },
      filePanel: {
        title: "Files open beside the chat",
        body: "A file a Bot hands over opens in the side panel, so you read it without leaving the conversation.",
      },
    },
  },
  about: {
    title: "About",
    versionRow: "Version",
    hermes: "Hermes",
    connection: "Connection",
    connected: "Connected",
    notConnected: "Not connected",
    chats: "Where your chats live",
    chatsLine: "In Hermes on this server.",
    license: "License",
    licenseLine: "Apache License 2.0. Free and open source, for companies too.",
    diagnostics: "Download a diagnostics file",
    diagnosticsPreparing: "Preparing…",
    diagnosticsFooter:
      "Versions and settings for support. Keys show only as set or not set, and no messages, memory or files are in it. Nothing is sent anywhere.",
    diagnosticsFailed: "Couldn’t prepare the diagnostics file. Try again.",
  },
} as const;
