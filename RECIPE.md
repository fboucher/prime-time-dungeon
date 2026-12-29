# Prime Time Dungeon

A Herdr window styled as a dungeon game show: coding agents are contestants on a studio floor in the sidebar.

![Prime Time Dungeon](preview.png)

## What you see

- **Left, 268px sidebar** (`#1a1428`): a 46px brand row (MC Static logo, "PRIME TIME / DUNGEON · LIVE"), a 104px list of
  spaces as floors grouped by machine, the studio floor filling the rest, and a 62px footer (Settings, Add machine).
- **Studio floor:** curtains, a lighting truss with four spotlights, two video walls with a building per space, a clock,
  a ticker board, an ON AIR lamp, a console rack, a cauldron, a crystal tree, footlights, an audience and a camera drone.
  Each agent sits on a throne behind a plank table with a name label and up to two vitals bars.
- **Right:** a 42px tab bar, the active tab's panes with 40px headers, a hidden 368px Files / Changes panel and a 28px
  status bar. Accent `#f5c451`, background `#100c1a`, panes `#1c1730`.

## How it behaves

- **working:** the character types on a scrying slate; the chip says "questing".
- **blocked:** it waves with a blinking "!", after a minute "!!" with brows; the chip says "needs you".
- **done:** it cheers beside a trophy, confetti falls; "cleared".
- **idle:** campfire break, snoozing after 2 minutes, a ringing alarm after 5; "at camp".
- Clicking a character focuses its agent. Clicking a video wall building goes to that space. The cauldron sends finished
  agents to camp. ON AIR lights while any space is working.

## Built from

`layouts/prime-time-dungeon.json` with mods `primetime-brand`, `-spaces`, `-agents`, `-tabs`, `-pane`, `-files`,
`-changes`, `-status` and `-toast` (notifications), plus `-menu`, `-new-menu`, `-worktree`, `-machine-add`, `-switcher`,
`-hotkeys` and `-music` opened from them. Theme: `themes/prime-time-dungeon.json`. The cast is `sprites.js` (data) drawn
by `cast.js`; the set is `scene.js`. All motion is native `.loop()`.

## Watch out

- Loop values are not scaled by zoom; keep them small and relative.
- `sprites.js` and `cast.js` exist in both `primetime-agents` and `primetime-pane`.
- Writing into other tools' config folders must stay behind the `agent_hooks` option.
- A tall stack of papers on a table (context use) can cover a face.

## Done when

- Each mod passes `herdr-app check`.
- Switching to the layout leaves `herdr-app status` with no errors.
- A running agent gets a throne, and its character follows its status.
