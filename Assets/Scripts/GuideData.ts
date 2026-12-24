// GuideData.ts
// Stepwise: all guide content for the Lens, as pure data.
// No Lens components in this file: it is imported by StepGuideController.ts.
// Content rules: one action per step, written for a 2-second glance.
// A step body is never longer than ~180 characters so it fits the panel
// at a readable size and never needs scrolling.

export interface GuideStep {
  /** Short imperative headline, e.g. "Bloom the spices". */
  title: string;
  /** One or two sentences. The whole step, readable at a glance. */
  body: string;
  /** Optional hands-free countdown for this step, in seconds. Omit for untimed steps. */
  timerSeconds?: number;
  /** Optional label for what the timer is for, e.g. "simmer". Shown next to the countdown. */
  timerLabel?: string;
}

export interface Guide {
  id: string;
  /** Name shown on the home card and the prep screen. */
  name: string;
  /** One-line promise shown under the name. */
  tagline: string;
  /** Who this is for and where they are standing. Used on the home card. */
  scenario: string;
  /** Texture asset name for the home card cover (in Assets/Textures). */
  coverTexture: string;
  /** Everything to lay out before starting, checked off one pinch at a time. */
  prepItems: string[];
  steps: GuideStep[];
  /** Closing line on the done screen. */
  doneLine: string;
}

export const GUIDES: Guide[] = [
  {
    id: "shakshuka",
    name: "Shakshuka for Two",
    tagline: "One pan, 25 minutes, no touching a screen with tomato hands.",
    scenario: "For the home cook at the stove, hands messy, phone face-down.",
    coverTexture: "cover_shakshuka",
    prepItems: [
      "1 onion, sliced thin",
      "3 garlic cloves, minced",
      "1 red bell pepper, sliced",
      "1 tsp cumin + 1 tsp smoked paprika",
      "400 g crushed tomatoes",
      "4 eggs, at room temperature",
      "Feta and parsley, to finish",
      "Olive oil, salt, chili flakes",
      "One wide pan with a lid",
    ],
    steps: [
      {
        title: "Warm the pan",
        body: "Heat 2 tbsp olive oil in the pan over medium heat until it shimmers and moves like water.",
      },
      {
        title: "Soften the onion",
        body: "Add the onion and pepper with a pinch of salt. Stir now and then until soft and sweet at the edges.",
        timerSeconds: 300,
        timerLabel: "soften",
      },
      {
        title: "Bloom the spices",
        body: "Add garlic, cumin and smoked paprika. Stir for one minute, until the pan smells like a spice market.",
        timerSeconds: 60,
        timerLabel: "bloom",
      },
      {
        title: "Tomatoes in",
        body: "Pour in the tomatoes and season well. Let it bubble gently until a spoon dragged through leaves a trail.",
        timerSeconds: 420,
        timerLabel: "thicken",
      },
      {
        title: "Make the wells",
        body: "Drag a spoon through the sauce to open 4 wells. Crack an egg into each one. Season the eggs.",
      },
      {
        title: "Lid on, set the eggs",
        body: "Cover the pan. Cook until the whites are just set and the yolks still wobble when you nudge the pan.",
        timerSeconds: 360,
        timerLabel: "set the eggs",
      },
      {
        title: "Finish it",
        body: "Scatter feta and parsley over the top, a thread of olive oil, chili flakes if you like it loud.",
      },
      {
        title: "Serve in the pan",
        body: "Carry the pan straight to the table and eat from it. Warm bread is not optional.",
      },
    ],
    doneLine: "Shakshuka done. Eight steps, zero screen touches, yolks still runny.",
  },
  {
    id: "faucet",
    name: "Fix a Leaky Faucet",
    tagline: "A compression-faucet drip, fixed with the water off and both hands free.",
    scenario: "For the DIYer under the sink, one hand on a wrench, no free hand for a phone.",
    coverTexture: "cover_faucet",
    prepItems: [
      "Adjustable wrench",
      "Flathead + Phillips screwdrivers",
      "Washer and O-ring kit",
      "Plumber's tape",
      "One old towel",
      "A bucket for drips",
      "Paper towel, to dry-test at the end",
    ],
    steps: [
      {
        title: "Water off first",
        body: "Close both shut-off valves under the sink. Open the faucet and wait until the water stops completely.",
      },
      {
        title: "Plug the drain",
        body: "Lay the towel in the sink and close the drain. Loose screws roll toward drains. Do not feed them.",
      },
      {
        title: "Handle off",
        body: "Pop the cap, remove the handle screw, lift the handle straight up. Line parts up on the towel in order.",
      },
      {
        title: "Stem out",
        body: "Grip the stem nut with the wrench, turn counter-clockwise, and lift the whole stem assembly out.",
      },
      {
        title: "New washer, new O-ring",
        body: "Undo the brass screw at the stem's base. Swap in the matching washer, and roll a fresh O-ring onto the stem body.",
      },
      {
        title: "Tape it, rebuild it",
        body: "Wrap plumber's tape clockwise around the stem threads, 3 turns. Rebuild in reverse: stem, handle, cap. Snug, not heroic.",
      },
      {
        title: "Test it dry",
        body: "Open the valves slowly and run the water. Press the dry paper towel around the base and watch for a full two minutes.",
        timerSeconds: 120,
        timerLabel: "leak watch",
      },
    ],
    doneLine: "Faucet fixed. Dry stem, dry counter, and the drip is gone.",
  },
];
