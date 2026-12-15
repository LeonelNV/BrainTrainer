# Design exploration (Phase 1)

Before building the real UI, four visual directions were prototyped side by side in a temporary
**design lab** (`/design-lab`). Every option shows the same three key screens with the same mock
data, in light and dark mode, on mobile and desktop:

1. **Home / dashboard**: streak, today's session and access to every module.
2. **Arithmetic in progress**: big problem, timer and a working on-screen number pad.
3. **Coding challenge**: statement, editor, run button and test results.

The screenshots below were taken from the lab at 390 px wide (mobile) and 1280 px wide (desktop).

## A · Enfoque (focus)

Minimal and dark first. Near-monochrome with a single accent, thin oversized numbers, nothing that
distracts. Typeface: Inter Tight.

![Option A, mobile, dark](option-a-mobile-dark.png)
![Option A, mobile, light](option-a-mobile-light.png)
![Option A, desktop](option-a-desktop.png)

## B · Arcade

Playful and colorful, with visible gamification: XP and levels, badges, a daily mission and chunky
3D buttons. Typeface: Nunito.

![Option B, mobile, light](option-b-mobile-light.png)
![Option B, mobile, dark](option-b-mobile-dark.png)
![Option B, desktop](option-b-desktop.png)

## C · Consola (terminal / IDE)

For people who code: monospace everywhere, shell prompts, ASCII progress bars, IDE panes and a
tmux-style status bar. The light theme is a warm "paper" palette. Typeface: JetBrains Mono.

![Option C, mobile, dark](option-c-mobile-dark.png)
![Option C, mobile, light](option-c-mobile-light.png)
![Option C, desktop](option-c-desktop.png)

## D · Aula (classroom)

Clean educational app: cards, soft color tiles and plenty of white space. Mistakes come with an
explanation (e.g. _47 × 8 = 40 × 8 + 7 × 8_). Typeface: Plus Jakarta Sans.

![Option D, mobile, light](option-d-mobile-light.png)
![Option D, mobile, dark](option-d-mobile-dark.png)
![Option D, desktop](option-d-desktop.png)

## Decision

_Pending._ The chosen direction (or a mix) becomes the app's design tokens in Phase 1b, and the
design lab is removed.
