# Design Brief — Stepwise

*Project: Stepwise — the hands-free step companion for SPECS.
Prepared for Learn AR with SPECS (Round 3) as the planning document for the
`devpost/` folder. On the build PC, run the plan-lens skill with this brief as
the interview input; it should confirm and write the official copy of this
file into the project repo.*

## The idea in one line

Stepwise puts the current step of a hands-busy task — a recipe at the stove, a
repair under the sink — on a calm panel in your glasses, advanced by a pinch,
with hands-free timers on the steps that need them. Your hands never leave
the work. Your eyes never leave for a phone.

## The user and the moment

Two people, same problem:

1. **The home cook**, mid-recipe, hands covered in tomato and flour. Her
   phone is face-down because the last three times she unlocked it with
   cooking hands, the screen timed out mid-step and the onions burned while
   she re-found her place.
2. **The DIYer** under a sink, one hand holding a stem assembly together,
   the other on a wrench, watching a YouTube repair video he cannot pause
   without putting everything down.

Both are following **steps** — short, ordered, glanceable instructions — and
both are failed by screens: phones demand a clean hand, a tap, a wake, a
scroll. The step they need is never the thing on screen when they look.

## Why glasses (the three tests)

- **It shares your view.** The panel sits where the work is — over the stove,
  under the sink — because it is anchored in the room, not on a counter.
- **It draws in the world.** One step at a time, at reading size, in the
  wearer's peripheral glance zone: current step, what's next, how long is
  left. Nothing else competes for attention.
- **It leaves your body free.** A pinch advances. Timers run themselves and
  announce themselves. Hands stay messy, occupied, or on the wrench.

A phone app that does this is a website floating in front of your face.
Stepwise is the opposite: the least interface that can possibly work, placed
in the world.

## The experience

Four screens, one panel, no menus deeper than one pinch:

1. **Home.** "What are we making / fixing?" Two guide cards with cover art:
   *Shakshuka for Two* (cooking) and *Fix a Leaky Faucet* (repair). Pinch a
   card to choose. Two guides, deliberately: one proves the kitchen case, the
   second proves Stepwise is a format, not a recipe app.
2. **Prep.** "Before you start." The mise en place / toolbox list for the
   guide. Pinching the list checks off the next item, top to bottom — the
   order you naturally lay things out. A live counter ("3 of 9 ready") and a
   Start button that works whenever you do: no hard gate, because real
   kitchens substitute ingredients.
3. **Steps.** The heart. One step per screen:
   - A counter line: `STEP 3 OF 8 · SHAKSHUKA FOR TWO`
   - The step headline, big: *Bloom the spices*
   - One or two sentences, never more than ~180 characters — a 2-second
     glance, never a scroll.
   - A progress row of dots, filled up to the current step.
   - `Next: Tomatoes in` — so the wearer can pre-read while their hands
     finish the current step.
   - Pinch **Next** / **Back** buttons, a **Home** button, and a **Recenter**
     button that re-anchors the panel in front of wherever they are now
     standing (stove → sink → table).
   - **Timed steps** carry their own countdown: a pinch starts it, the
     remaining time is always visible, pause/resume by pinch, and at zero
     the readout blinks `TIME'S UP` so it catches the eye of someone looking
     at a pan, not at the panel. Restarting is one pinch.
4. **Done.** One line that closes the loop in the guide's own voice
   ("Shakshuka done. Eight steps, zero screen touches, yolks still runny.")
   and a Home button.

## Interaction model

- **Pinch only**, via Interaction Kit Interactables (`onTriggerEnd`). No
  gestures that fail in the preview, no voice dependency, no gaze dwell
  timers. Everything that works on SPECS works identically in the Lens
  Studio preview with the MouseInteractor — what the judges see in the video
  is the real interaction, not a simulation of it.
- **Forgiving by design.** Back always works. Prep is never a gate. A
  finished timer restarts instead of erroring. An unwired button degrades
  silently instead of crashing the Lens.
- **The panel is world-anchored and yaw-level.** It is placed 65 cm in front
  of the wearer, 8 cm below eye line, upright even if the head tilts, and it
  only moves when the wearer pinches Recenter. Content that swims with your
  head is a phone screen with extra steps; Stepwise stays where you put it,
  like a recipe card taped to the cabinet — except it follows you to the
  next room when you ask.

## Content

All content is real and complete, stored as data (`GuideData.ts`), written
to the glance rule (one action per step, ≤ ~180 characters per step body):

- **Shakshuka for Two** — 9 prep items, 8 steps, 4 timed steps (soften
  5:00, bloom 1:00, thicken 7:00, set the eggs 6:00). The 60-second spice
  bloom is the demo's timer moment: short enough to watch finish live.
- **Fix a Leaky Faucet** — 7 prep items, 7 steps, 1 timed step (the 2:00
  leak watch — a real step in real faucet repair, where you genuinely must
  stand and watch a dry paper towel for two minutes).

## Visual design

- One dark, warm panel (`panel_bg.png`, charcoal with a saffron hairline)
  that reads against both a bright kitchen and a dark sink cabinet.
- Type: cream on charcoal, headlines large, body never below comfortable
  reading size at 65 cm. Saffron is the single accent (actions, progress).
- Flat cover art per guide (`cover_shakshuka.png`, `cover_faucet.png`) and a
  consistent icon set (next/back/timer/check/home/recenter) drawn in the
  same two-color language.
- Nothing decorative moves. The only motion in the Lens is the timer
  counting and the TIME'S UP blink — motion is information here.

## Technical plan

- Lens Studio 5.25+, SPECS **Base Template** (ships the InteractionKit
  prefab, Device Tracking in World mode, SPECS target, SPECS 27 preview).
- TypeScript scripts in `Assets/Scripts`:
  - `GuideData.ts` — pure data module: both guides, fully written.
  - `StepGuideController.ts` — screen state machine, prep checklist,
    navigation, timer (UpdateEvent + getDeltaTime, DelayedCallbackEvent
    blink), progress dots.
  - `PanelAnchor.ts` — world placement + recenter (Transform world
    position/rotation, flattened camera forward, quat.lookAt).
- Textures in `Assets/Textures` (10 PNGs, generated for this project).
- No network, no accounts, no ML models, no external assets. The Lens is
  fully self-contained, which is why it *just works* in any preview.

## Done criteria (for LEAF tests in the build session)

1. Lens starts in the SPECS 27 preview with the panel anchored in front of
   the camera and the Home screen showing both guide cards with titles.
2. Pinching (clicking) the Shakshuka card opens Prep with 9 unchecked items;
   each pinch on the list checks exactly one more item and updates the
   counter; Back returns Home.
3. Pinching Start opens Step 1 of 8 with correct counter, dots, and
   Next-up line; Next/Back move through all 8 steps in order.
4. On "Bloom the spices," the timer shows 1:00; pinch starts the countdown;
   at zero the readout shows TIME'S UP and blinks; pinch restarts it.
5. Pinching Next on the last step opens Done with the guide's closing line;
   Home returns to the guide cards.
6. The Faucet guide runs the same flow with 7 prep items and 7 steps,
   including its 2:00 timer on the final step.
7. Recenter re-anchors the panel in front of the preview camera after the
   camera is moved (WASD/mouse in preview).
8. No errors in the Lens Studio Logger during a full run of either guide.

## Risks and preview notes

- **Panel facing:** if the panel renders mirrored in the first preview
  check, the fix is a 180° Y rotation on the Panel object (noted in
  ASSEMBLY.md) — a 30-second calibration, checked first.
- **Text fit:** step bodies are capped at ~180 characters by the content
  rule, so the fixed panel layout cannot overflow; the prep list is the
  tallest element (9 lines) and sizes the panel.
- **Timer drift:** the countdown uses per-frame delta accumulation, so it
  tracks preview time honestly; the demo uses the real 60-second timer.

## After the build

- Judge the Lens in the preview against the done criteria above; run one
  full pass of each guide without touching the keyboard.
- Iterate with design notes: anything you had to *read twice* in the panel
  gets rewritten shorter; anything you reached for that was not there gets
  considered for the step screen — and probably rejected, because the step
  screen's emptiness is the product.
- Record the demo video from the preview (under 2 minutes, shot list in
  SUBMISSION_PACKAGE.md), publish the project folder — with this `devpost/`
  folder inside it — as the public repo, and submit on Devpost before
  Jan 25, 2027, 5:00 pm ET.
