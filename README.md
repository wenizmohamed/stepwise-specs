# Stepwise

I built Stepwise as a Lens for Snap SPECS. It keeps the current step of a hands-busy task in my glasses so I do not have to unlock a phone with messy hands.

Recipes and repairs are ordered steps. Phones fail that job: they want a clean thumb, a wake, a scroll. I cook with tomato on my fingers. I hold a faucet stem under a sink with one hand and cannot pause a video with the other. I wanted the next instruction in my view, not on a counter.

Stepwise floats a calm panel about 65 cm in front of me, slightly below eye line, anchored in the room. I pinch to choose a guide, check prep, advance a step, start a timer, or recenter. My hands stay on the work.

## What I made

Four screens on one world-anchored panel:

1. **Home.** I pick a guide from two cards: Shakshuka for Two, or Fix a Leaky Faucet. Two guides on purpose. The second one proves this is a format, not a recipe app.
2. **Prep.** I pinch the list to check mise en place or tools, top to bottom. Start is never gated. Real kitchens substitute.
3. **Steps.** One step per screen: a counter, a headline, one or two sentences, a next-up line, optional timer. Pinch Next. Pinch Back. Pinch Recenter if I walk to another room.
4. **Done.** The guide is finished. Pinch home to start another.

Timed steps carry their own countdown. Pinch starts, pauses, or restarts it. At zero the readout blinks until I notice, even if I am looking at the pan.

## Why glasses

The panel shares my view. It sits over the stove or under the sink because it is world-anchored, not taped to a phone. Interaction Kit pinch is the only input. No menus deeper than one pinch. No network. No account.

I wrote the guides in full: 9 prep items and 8 steps for shakshuka, 7 tools and 7 steps for the faucet. Every line is meant to be read at a glance. A step I have to scroll is a step that fails.

## Open this project

This repo is a Lens Studio 5.25 Spectacles project.

1. Install [Lens Studio 5.25](https://ar.snap.com/lens-studio).
2. Open `Stepwise.esproj.esproj`.
3. Confirm the target platform is Spectacles.
4. Preview on SPECS 27. Mouse click in the Interactive preview stands in for a pinch.

The Interaction Kit prefab is already in the scene. Do not instantiate a second copy.

## Project layout

```
Assets/Scripts/GuideData.ts            two fully written guides
Assets/Scripts/PanelAnchor.ts          world place, 65 cm, yaw-only
Assets/Scripts/StepGuideController.ts  home, prep, steps, timers, done
Assets/Textures/                       covers, panel, icons
Packages/InteractionKit.lspkg          Spectacles Interaction Kit 4.0.1
devpost/                               submission copy and design brief
```

I assembled the scene in Lens Studio through the official editor MCP (ExecuteEditorCode, scene-graphql, Preview tools). I did not POST raw HTTP at the MCP port.

## License

MIT. See `LICENSE`.
