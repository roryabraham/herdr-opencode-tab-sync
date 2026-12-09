# OpenCode Tab Sync for Herdr

Keep Herdr desktop tab names in sync with your OpenCode session titles. When
OpenCode generates a title or you change it with `/rename`, the tab takes the
new name without waiting for another prompt. The mod uses Herdr's built-in tab
bar for rendering and controls.

## Install

Open Herdr desktop at least once and make sure `herdr-app` and Node.js 20+
are available on your `PATH`. The mod relies on OpenCode's terminal title
being enabled. It was developed with Herdr desktop 0.1.x and OpenCode 2.x.

```sh
git clone https://github.com/roryabraham/herdr-opencode-tab-sync.git
cd herdr-opencode-tab-sync
node install.mjs
```

The installer copies the built-in tab bar from your Herdr installation, adds
the sync logic, and runs `herdr-app check` before installing it as
`mods/opencode-tabs`. It honors `HERDR_APP_HOME` and won't overwrite an
existing mod.

## Enable

Duplicate the default **Herdr** layout, or use an existing custom layout that
uses Herdr's built-in `sheet-tabs` or `tabs` mod:

```sh
herdr-app do layout.clone '{"name":"main","as":"main-opencode"}'
```

In `~/.config/herdr-app/layouts/main-opencode.json` (or your custom layout),
replace the tab bar's `"mod": "sheet-tabs"` with `"mod": "opencode-tabs"`. If
your layout uses `"mod": "tabs"`, run `node install.mjs tabs` instead of the
default install command and replace that mod reference. Use the corresponding
layout folder if you set `HERDR_APP_HOME`. Herdr reloads the layout when you
save. To disable sync, switch back to the original layout or restore the
original mod reference.

## How it works

The mod reads Herdr's pane metadata and strips the `OC | ` prefix from OpenCode
terminal titles. It renames the actual Herdr tab, so it replaces manual tab names
while a matching OpenCode title is present. Split tabs follow the first OpenCode
pane, regardless of focus. Shells, empty titles, and the OpenCode home screen
leave tab names alone.

Run the existing tests with `node --test src/session-names.test.mjs`.
