# Prime Time Dungeon

A [Herdr](https://herdr.dev) layout where your coding agents are contestants on a dungeon game show. Each agent sits on
a throne on the studio floor, works when it works, waves when it needs you, celebrates when it finishes and naps by the
campfire when idle. MC Static, a one-eyed TV, hosts.

![The cast](images/cast.svg)

## A real screenshot

![Prime Time Dungeon running in Herdr, with four demo agents on the studio floor](images/screenshot.png)

The layout running in Herdr: Claude Code questing, Codex needing you, and OpenCode and Antigravity in their own tabs.
The agents and their work are made-up demo data.

## The cast

| Agent | Character | Role |
|---|---|---|
| Claude Code | Duchess Waffles, a pug princess | Loot Appraiser |
| Codex | Professor Clover, a goat | Quality Inspector |
| OpenCode | Pickle, an axolotl | Potion Brewer |
| Antigravity | Drift, a jellyfish | Aether Architect |
| Hermes | Postmaster Hoot, an owl calling in by hologram | Quest Courier |
| Oh My Pi | Gloop, a slime | Cleanup Crew |
| Anything else | Juniper, in pajamas and ear defenders | Intern |

## What you get

- A studio floor in the sidebar: velvet curtains, spotlights, video walls, an ON AIR lamp, a camera drone and an audience.
- Spaces as floors of the dungeon, grouped by machine.
- Pane headers with each character, its role and a status chip (questing, needs you, cleared, at camp).
- Its own tab bar, status bar, Files and Changes panels, menus, floor switcher, hotkeys sheet and Jukebox.
- A `prime-time-dungeon` terminal theme.

## Install

Ask your agent:

> Read ~/.config/herdr-app/AGENTS.md, then add this layout: https://github.com/fboucher/prime-time-dungeon

Or by hand, from a clone of this repository:

```bash
cp -r layouts themes mods ~/.config/herdr-app/
```

On Windows the folder is `%USERPROFILE%\.config\herdr-app`. Then press `ctrl-shift-l` until Prime Time Dungeon shows.

## Before you install

Mods are trusted code and Herdr does not sandbox them. Read them first.

- They run `git` and other local programs, and the Recruit form creates git worktrees.
- They add `ctrl-shift-m` (open the Jukebox) to `keys.json` if that key is free.
- They keep names and figure choices in `primetime-names.json` and `primetime-figures.json` in your Herdr folder.
- The Jukebox runs a Python player that needs `ffplay` or `mpv`, streams from the sites you pick (YouTube,
  SoundCloud, radio), and can download those tools if you use its installer.
- **Agent vitals hooks** (Settings > Look, off by default) adds status plugins and status lines to Claude Code,
  OpenCode, Codex, Antigravity and Hermes for the HP and SP bars. It uses the same files as Pixel HQ. It also reads
  and refreshes Antigravity's saved login to ask Google for your remaining quota.
- There is no self-updater and no usage reporting.

It has been tried on Linux. Windows and macOS are untested.

## Changing the cast

The characters are plain rectangles in `mods/primetime-agents/sprites.js`. `mods/primetime-pane/` holds a copy of
`sprites.js` and `cast.js`, so copy your changes there too. `node tools/render_cast.mjs` redraws `images/` and the
layout preview.

## Credits

Built on [Pixel HQ](https://github.com/bnhan2710/pixel-hq) by bnhan2710. See [NOTICE.md](NOTICE.md). MIT license,
with parts under Apache-2.0.
