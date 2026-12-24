# SUBMISSION_PACKAGE.md — Stepwise (Devpost submission, ready to paste)

## Project name

**Stepwise**

## Tagline

The hands-free step companion for SPECS: your current step, in your glasses,
advanced by a pinch — so your hands never leave the work.

## Description (paste into Devpost)

**The problem.** Recipes and repairs are steps — short, ordered, glanceable
instructions. But the screens that hold them demand a clean hand, a tap, a
wake, a scroll. So the home cook unlocks her phone with a tomato-covered
thumb, watches it time out mid-step, and burns the onions while she finds
her place again. The DIYer under the sink holds a faucet stem together with
one hand and simply cannot pause the video with the other. The step they
need is never on screen when they look.

**What Stepwise is.** Stepwise is a Lens for SPECS that puts exactly one
step at a time on a calm, world-anchored panel floating where the work is —
over the stove, under the sink. It opens with a choice of guides, walks you
through getting everything out first, then shows one glanceable step per
screen: a big headline, one or two sentences (never more — a step you have
to scroll is a step that fails), a progress row, and a preview of what's
next so you can pre-read while your hands finish. Pinch **Next**. That's
the whole interface.

**Two real guides, fully written.** *Shakshuka for Two* — 9 mise en place
items and 8 steps, for the cook whose hands are never clean. *Fix a Leaky
Faucet* — 7 tools and 7 steps, for the DIYer whose hands are never free.
Two guides, deliberately: the second one proves Stepwise is a format for
any stepwise task, not a recipe app.

**Hands-free timers that respect the work.** Steps that need time carry
their own countdown — bloom the spices for 1:00, simmer for 7:00, watch the
repaired faucet for leaks for 2:00. Pinch to start, pause, or restart; the
remaining time is always on the panel; at zero the readout blinks TIME'S UP
until it catches the eye of someone who is looking at a pan, not a panel.

**Designed for glasses, not ported to them.** The panel is anchored in the
room, level even when your head tilts, and only moves when you pinch
Recenter — like a recipe card taped to the cabinet, except it follows you
to the next room when you ask. Interaction is pinch-only through
Interaction Kit, so the flow in the demo video is the flow on the glasses.
No network, no accounts, no phone. It just works.

**What I learned.** The hard part of AR isn't rendering — it's restraint.
Every feature I wanted to add (search, voice, photos of your ingredients)
made the step screen worse. Stepwise got better every time I removed
something, until what was left was the least interface that can possibly
work: one step, one pinch, one timer. That's the design lesson I'm taking
to every project after this one.

## Built with

- Lens Studio 5.25 (SPECS Base Template)
- CLAD + Lens Studio MCP (agent-built in the editor)
- Devpost Learn skill pack (`plan-lens`) for the design brief
- Spectacles Interaction Kit (Interactables, MouseInteractor in preview)
- TypeScript (Lens Scripting API)
- Snap OS / SPECS (Lens Studio preview, SPECS 27 — no hardware required)

## Demo video — shot-by-shot script (target 1:45, hard cap 2:00)

Record the Lens Studio preview (SPECS 27) full-screen. Mouse clicks stand
in for pinches — say so once, on screen, in the first caption. Voiceover is
optional; captions carry the story on mute. No copyrighted music (use
YouTube's audio library or silence).

| # | Time | On screen | Action | Caption / VO |
|---|---|---|---|---|
| 1 | 0:00–0:08 | A phone on a kitchen counter, screen asleep, next to a pan. Cut to: the Lens preview, panel anchored over a stove view. | — | "Your recipe is on your phone. Your hands are covered in tomato. Stepwise puts the steps in your glasses instead." |
| 2 | 0:08–0:16 | Preview: Home screen, both guide cards. | Click the Shakshuka card. | "Pick a guide. Pinch — or click in the preview — to choose." |
| 3 | 0:16–0:30 | Prep screen, 9 items unchecked. | Click the list 4 times; counter goes 0→4 of 9. Click Start. | "First, mise en place. Pinch the list to check things off as they hit the counter. No gate — Start works whenever you do." |
| 4 | 0:30–0:48 | Step 1, then 2, then 3 ("Bloom the spices"). Counter, dots, Next-up line visible. | Click Next twice. | "One step per screen. Big enough to read at a glance, short enough to never scroll. You can always see what's next." |
| 5 | 0:48–1:12 | Step 3 timer: shows 1:00. | Click the timer button. Countdown runs (let it run in real time, or speed-ramp this segment 4× with a "sped up" note — the blink at zero must be real). At zero: TIME'S UP blinks. | "Timed steps carry their own countdown. It runs itself, and when time is up, it makes sure you notice — even looking at the pan." |
| 6 | 1:12–1:24 | Steps advance to 8, then the Done screen. | Click Next through the remaining steps (quick cuts), then Next on the last step. | "'Shakshuka done. Eight steps, zero screen touches.'" |
| 7 | 1:24–1:38 | Home again; click the Faucet card; flash through Prep and two steps, landing on the final step's 2:00 leak-watch timer. | Clicks as in shots 2–4, faster. | "Same format, different world: a faucet repair, ending in the two-minute leak watch every plumber actually does." |
| 8 | 1:38–1:45 | Move the preview camera; panel stays behind. Click Recenter; panel re-anchors in front. End card: Stepwise name + "Built for SPECS with Lens Studio, CLAD, and the Devpost Learn skill pack." | Click Recenter. | "The panel stays where you put it — and follows when you ask. Stepwise: one step, one pinch, hands free." |

## Submission form checklist

- [ ] YouTube video: public, link pasted, under 2:00, shows the preview
- [ ] Repo URL: public GitHub repo, project files + `devpost/` at root
- [ ] Description: pasted from above
- [ ] Built-with: pasted from above
- [ ] Submitted before Jan 25, 2027, 5:00 pm ET (2:00 am Jan 26 Dubai)
