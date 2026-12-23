# roundapp

Personal super app: one lobby for **Penny** (money), **Shell** (meals, calories & protein), **Tasks** (to-dos) and **Rep** (4-week home workout).

- Live: https://fathurhmnism.github.io/roundapp/
- Stage 1 reads Penny's data (`localStorage` key `arus.v2`, same origin) **read-only**. roundapp never writes to Penny's data; its own settings live in `roundapp.v1`.
- Open roundapp in the same Safari you use for Penny so both see the same data.


## 0.7.1 (23 Dec 2026)
- Inbox: transfers show both accounts in the right direction, no made-up time, Sync button no longer squashed.

## 0.7.0 (22 Dec 2026)
- **Sync** (Profile → Sync, off by default): keeps Penny, Shell, Tasks and Rep the same across the owner's devices through Firebase. Every entry is encrypted on the device (AES-GCM, key from a 12-word phrase) before upload; entries are merged one by one, newest change wins. `sync/core.js` = encryption and merge, `sync/sync.js` = flow and screens, `sync/firebase.js` = bundled Firebase SDK, loaded only when sync is used. The Firebase web config in it is public by design; access is limited by security rules.

## 0.6.0 (22 Dec 2026)
- Wide-screen layout (Mac, iPad): sidebar for pages and modules, two-column lobby, tabs at the top of each module, centred dialogs. The phone layout is unchanged.

## 0.5.1 (22 Dec 2026)
- No personal data in the code. Rep ships with a **sample program** (`rep/program.js`); your own program is imported from a file (Profile → Restore) and stays in this device's storage.

## 0.5.0 (21 Dec 2026)
- New module **Rep** (`rep/`, data `rep.v1`): Today (tick sets), Timer (work/rest, keeps the screen awake), Plan (weeks 1–4) and Progress (weight & waist check-ins, gym-ready checklist). Green accent.
- Rep → Plan → *Add to Tasks* puts the daily schedule in Tasks (list **Routine**, no Shortcut reminders; alarms are set once on the iPhone). Workout tasks have an **Open Rep** button.
- Shell: protein quick estimate per meal and a daily protein target.
