# ASSEMBLY.md — Stepwise: the on-PC Lens Studio session

Everything that can be built off-device is already built (scripts, textures,
content, brief, submission package — see README.md). What remains is exactly
one session on Mohamed's Windows PC: assemble the provided files into a Lens
Studio SPECS project, verify it in the preview, record the video, publish,
submit. **Estimated total: 3 to 3.5 hours.** Deadline: Jan 25, 2027,
5:00 pm ET.

The official flow builds the Lens with a coding agent through CLAD + the
Lens Studio MCP. Use the agent for the editor mechanics (creating objects,
adding components), and use this document as the exact spec it builds to and
the checklist you verify against. Every file below maps to one destination.

---

## Phase 0 — Tools (about 25 min)

1. **Lens Studio 5.25 or later** installed and signed in (free,
   ar.snap.com/download). If sign-in fails on 5.25, use 5.23.2. — *10 min*
2. **Node.js and Git** present (needed for the skill pack installer). — *2 min*
3. Create the project: Lens Studio Home → **I'm Building For: SPECS** →
   **Base Template** → **File > Save As** → name it `Stepwise`, save it in
   its own folder (this folder becomes the repo). The Base Template already
   contains the Camera with Device Tracking (World), the **InteractionKit**
   prefab (with the MouseInteractor the preview uses as a hand), and the
   SPECS target platform. Do not add a second InteractionKit. — *5 min*
4. Keep Lens Studio open. Open a terminal **in the project folder** (the one
   containing the `.esproj` and `.mcp.json`) and start the coding agent
   there — Lens Studio must be open first, because it hosts the MCP
   connection. — *3 min*
5. **Install CLAD** for your agent, following Snap's guide at
   developers.specs.com/docs/clad, and confirm the agent can see the Lens
   Studio tools. — *10 min* (If the agent can't see Lens Studio, see Snap's
   "Troubleshoot MCP" guide before continuing.)
6. **Install the skill pack** in the project folder:
   `npx skills add challengepost/learn-specs --all -y` — *3 min*

## Phase 1 — Planning docs (about 10 min)

7. Copy the prepared brief into the project: put
   `specs-lens/devpost/design-brief.md` at **`devpost/design-brief.md`**
   inside the project folder.
8. In the agent, run **`plan-lens`**. When it interviews, answer from the
   brief (it *is* the interview, already answered: user, moment, flow,
   content, done criteria). Confirm the skill's written
   `devpost/design-brief.md` matches the prepared one; keep whichever it
   writes, with the prepared content intact. — *10 min*

## Phase 2 — Import the built files (about 5 min)

9. Copy the three scripts into the project, keeping names exactly:
   - `lens/Assets/Scripts/GuideData.ts` → `Assets/Scripts/GuideData.ts`
   - `lens/Assets/Scripts/PanelAnchor.ts` → `Assets/Scripts/PanelAnchor.ts`
   - `lens/Assets/Scripts/StepGuideController.ts` → `Assets/Scripts/StepGuideController.ts`
10. Copy all ten textures into `Assets/Textures/`:
    `panel_bg.png`, `cover_shakshuka.png`, `cover_faucet.png`,
    `icon_next.png`, `icon_back.png`, `icon_timer.png`, `icon_check.png`,
    `icon_home.png`, `icon_recenter.png`, `app_icon.png`.
11. Wait for the **TypeScript Status** panel (Window > Utilities >
    TypeScript Status) to show compilation complete with no errors in the
    three scripts before wiring anything. — *5 min*

## Phase 3 — Build the scene (about 45–60 min with the agent driving)

Create this hierarchy under the scene root (next to the template's Camera
and InteractionKit prefab). Delete any demo/example objects the template
shipped, but keep the Camera, Device Tracking, and InteractionKit prefab
untouched.

```
StepwiseRoot                     <- StepGuideController.ts goes here
└─ Panel                         <- PanelAnchor.ts goes here
   ├─ PanelBackground            (Image: panel_bg.png)         44 x 27.5 cm
   ├─ HomeGroup
   │  ├─ HomeTitle               (Text)  "Stepwise"
   │  ├─ HomeSubtitle            (Text)  "What are we making — or fixing?"
   │  ├─ GuideCardA              (Image: cover_shakshuka.png)  15 x 15 cm
   │  │   ├─ CardATitle          (Text)  [set at runtime]
   │  │   └─ CardADesc           (Text)  [set at runtime]
   │  └─ GuideCardB              (Image: cover_faucet.png)     15 x 15 cm
   │      ├─ CardBTitle          (Text)  [set at runtime]
   │      └─ CardBDesc           (Text)  [set at runtime]
   ├─ PrepGroup
   │  ├─ PrepTitle               (Text)  [runtime]
   │  ├─ PrepList                (Text)  [runtime]
   │  ├─ PrepCount               (Text)  [runtime]
   │  ├─ PrepStartButton         (Image: icon_check.png + Text "Start")
   │  └─ PrepBackButton          (Image: icon_back.png + Text "Guides")
   ├─ StepGroup
   │  ├─ StepCounter             (Text)  [runtime]
   │  ├─ StepTitle               (Text)  [runtime]
   │  ├─ StepBody                (Text)  [runtime]
   │  ├─ ProgressDots            (Text)  [runtime]
   │  ├─ NextUp                  (Text)  [runtime]
   │  ├─ TimerGroup
   │  │   ├─ TimerValue          (Text)  [runtime]
   │  │   └─ TimerButton         (Image: icon_timer.png + Text [runtime])
   │  ├─ NextButton              (Image: icon_next.png + Text "Next")
   │  ├─ BackButton              (Image: icon_back.png + Text "Back")
   │  ├─ RecenterButton          (Image: icon_recenter.png, no label)
   │  └─ StepHomeButton          (Image: icon_home.png, no label)
   └─ DoneGroup
       ├─ DoneTitle              (Text)  [runtime]
       ├─ DoneBody               (Text)  [runtime]
       └─ DoneHomeButton         (Image: icon_home.png + Text "Guides")
```

Layout inside the panel (panel-local cm, origin at panel center, x right,
y up; every child z = +0.2 so nothing z-fights the background):

| Object | Position (x, y) | Notes |
|---|---|---|
| PanelBackground | (0, 0) | 44 × 27.5 cm |
| HomeTitle | (0, 9.5) | Text size 54, centered |
| HomeSubtitle | (0, 5.5) | size 30, centered |
| GuideCardA | (−10.5, −4) | 15 × 15 cm; title under it at y −13.5, desc y −16.5 |
| GuideCardB | (+10.5, −4) | same |
| PrepTitle | (0, 11) | size 34, centered |
| PrepList | (−19, 7) | size 29, **left-aligned**, line spacing 1.35 |
| PrepCount | (0, −9.5) | size 27, centered |
| PrepStartButton | (+13, −12) | icon 5 cm + label right of it |
| PrepBackButton | (−13, −12) | icon 5 cm + label |
| StepCounter | (0, 11.5) | size 27, centered, saffron if the editor allows color |
| StepTitle | (0, 7.5) | size 50, centered |
| StepBody | (0, 1.5) | size 36, centered, wrap on, width ~38 cm |
| ProgressDots | (0, −4.5) | size 30, centered |
| NextUp | (0, −7) | size 27, centered |
| TimerGroup | (0, −10.5) | TimerValue size 44 centered at x −6; TimerButton at x +9 |
| NextButton | (+14, −12) | icon 5.5 cm + label |
| BackButton | (−14, −12) | icon 5.5 cm + label |
| RecenterButton | (+19.5, +11.5) | icon 4 cm, corner |
| StepHomeButton | (−19.5, +11.5) | icon 4 cm, corner |
| DoneTitle | (0, 5) | size 46, centered |
| DoneBody | (0, −1) | size 34, centered, wrap on |
| DoneHomeButton | (0, −9) | icon 5 cm + label |

For Image objects: add an **Image** component, set its Texture, and set the
object's Scale so the quad measures the listed cm size in the preview
(measure PanelBackground first against the panel layout, then match the
rest proportionally). A UI Kit **Frame** may substitute for PanelBackground
if the agent prefers it — keep the same size and position.

**Buttons:** every object named *Button* and both GuideCards need, on the
same object: an **Interactable** component (Interaction Kit) and a
**Collider** component sized to cover the object (Box collider matching the
cm size above, depth ~2 cm). Targeting Mode: Direct/Indirect (default).
The GuideCards' Interactable goes on the card object itself; its title/desc
Texts are children and need no components.

**Groups:** HomeGroup, PrepGroup, StepGroup, DoneGroup start with only
HomeGroup enabled; the controller takes over from the first frame, but set
Prep/Step/Done groups **disabled** in the editor so the first rendered frame
is clean.

### Wire the scripts (Inspector drag-and-drop)

On **StepwiseRoot** → StepGuideController inputs:

| Input | Drag this |
|---|---|
| homeGroup / prepGroup / stepGroup / doneGroup | the four group objects |
| guideATitleText / guideADescText | CardATitle / CardADesc Texts |
| guideBTitleText / guideBDescText | CardBTitle / CardBDesc Texts |
| cardAInteractable / cardBInteractable | the Interactables on GuideCardA / GuideCardB |
| prepTitleText / prepListText / prepCountText | PrepTitle / PrepList / PrepCount |
| prepCardInteractable | the Interactable on **PrepList's parent card area** — put an Interactable + Collider on the PrepGroup background region covering the list (an invisible quad over the list area works) |
| prepStartInteractable / prepBackInteractable | PrepStartButton / PrepBackButton Interactables |
| stepCounterText / stepTitleText / stepBodyText / nextUpText / progressText | the matching Texts in StepGroup |
| timerGroup / timerValueText / timerValueObject / timerButtonText | TimerGroup / TimerValue / TimerValue object / the Text inside TimerButton |
| nextInteractable / backInteractable / timerInteractable / recenterInteractable / stepHomeInteractable | Next / Back / Timer / Recenter / StepHome button Interactables |
| doneTitleText / doneBodyText / doneHomeInteractable | Done screen objects |
| panelAnchor | the PanelAnchor component on **Panel** |

On **Panel** → PanelAnchor inputs: `panelObject` = Panel itself,
`cameraObject` = the template's Camera object, `distanceCm` = 65,
`dropCm` = 8.

## Phase 4 — First preview checks (about 20 min)

Set the Preview panel device to **SPECS 27**. Press play.

1. **Facing calibration (do this first).** If the panel text reads mirrored
   or the panel faces away, select Panel and add 180° to its local Y
   rotation offset — i.e., rotate the Panel object 180° around Y inside a
   wrapper: simplest is to create the rotation on the Panel's parent
   (StepwiseRoot) instead and re-check. This is a known one-time
   calibration for world-anchored panels; everything else in this document
   assumes the panel reads correctly after it.
2. **Readability.** At the default preview distance the StepBody text must
   be readable without zooming. If not, raise StepBody to 40–44 and
   re-check the layout spacing before changing anything else.
3. **Full run, both guides.** Click through with the mouse (the preview's
   MouseInteractor makes clicks act as pinches) and check every done
   criterion in `devpost/design-brief.md` § "Done criteria" — including the
   60-second timer on "Bloom the spices" reaching TIME'S UP and blinking,
   and Recenter re-anchoring after you move the preview camera.
4. **Logger clean.** No red errors in the Logger during a full run. The
   controller prints `[Stepwise] …` lines on each screen change; they
   should read like a table of contents of your run.

## Phase 5 — Video, repo, submission (about 50 min)

5. **Record the demo video** from the Lens Studio preview, following the
   shot list in `SUBMISSION_PACKAGE.md` (target 1:45, hard cap 2:00).
   Upload to YouTube as **public**. — *30 min*
6. **Publish the repo:** the Lens Studio project folder — with `devpost/`
   inside it — becomes a public GitHub repo (name: `stepwise-specs`).
   Include the project files; exclude nothing the project needs to open.
   Add the repo README from `specs-lens/README.md` adapted as the repo
   README. — *10 min*
7. **Submit on Devpost** (learn-specs.devpost.com): paste the description,
   built-with list, repo URL, and YouTube URL from `SUBMISSION_PACKAGE.md`.
   Submit before **Jan 25, 2027, 5:00 pm ET**. — *10 min*

## If something breaks

- **Agent can't see Lens Studio tools** → Lens Studio wasn't open before
  the agent started, or the MCP isn't configured: Snap's "Troubleshoot MCP".
- **CLAD not appearing** → Snap's "Troubleshoot Plugin".
- **Sign-in loop in Lens Studio** → update to 5.25; if it persists, 5.23.2.
- **A button doesn't respond in preview** → it is missing its Collider or
  its Interactable, or the Interactable input on the controller is wired to
  the wrong object. Check in that order.
- **Timer text never changes** → the TimerButton's Interactable is wired to
  `timerInteractable` but the click is landing on the label Text child;
  make sure the Collider is on the button object and sized to cover it.
