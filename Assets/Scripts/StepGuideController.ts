// StepGuideController.ts
// Stepwise: the hands-free step companion for SPECS.
// Flow: Home (pick a guide) -> Prep (check off what you need) ->
// Steps (one glanceable step at a time, pinch Next/Back, hands-free
// timers on timed steps) -> Done.
//
// All interaction goes through Interaction Kit Interactables, which the
// Lens Studio Preview drives with the mouse (MouseInteractor in the
// InteractionKit prefab) and SPECS drives with a pinch, so the exact
// flow in the demo video is the flow on the glasses.
//
// API usage is doc-derived from docs.lensstudio.com:
//   Interactable.onTriggerEnd.add(callback)   (Interaction Kit)
//   createEvent("UpdateEvent") + getDeltaTime() (Lens Scripting API)
//   createEvent("DelayedCallbackEvent"), .bind(), .reset(seconds)
//   Text.text, SceneObject.enabled

import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { GUIDES, Guide } from "./GuideData";
import { PanelAnchor } from "./PanelAnchor";

type ScreenName = "home" | "prep" | "step" | "done";

@component
export class StepGuideController extends BaseScriptComponent {
  // ---- Screen groups (only one is enabled at a time) ----
  @input
  homeGroup: SceneObject;
  @input
  prepGroup: SceneObject;
  @input
  stepGroup: SceneObject;
  @input
  doneGroup: SceneObject;

  // ---- Home screen ----
  @input
  guideATitleText: Text;
  @input
  guideADescText: Text;
  @input
  guideBTitleText: Text;
  @input
  guideBDescText: Text;
  @input
  cardAInteractable: Interactable;
  @input
  cardBInteractable: Interactable;

  // ---- Prep screen ----
  @input
  prepTitleText: Text;
  @input
  prepListText: Text;
  @input
  prepCountText: Text;
  /** Pinching the list itself checks off the next item, top to bottom:
   *  the order you naturally lay things out on the counter. */
  @input
  prepCardInteractable: Interactable;
  @input
  prepStartInteractable: Interactable;
  @input
  prepBackInteractable: Interactable;

  // ---- Step screen ----
  @input
  stepCounterText: Text;
  @input
  stepTitleText: Text;
  @input
  stepBodyText: Text;
  @input
  nextUpText: Text;
  @input
  progressText: Text;
  @input
  timerGroup: SceneObject;
  @input
  timerValueText: Text;
  @input
  timerValueObject: SceneObject;
  @input
  timerButtonText: Text;
  @input
  nextInteractable: Interactable;
  @input
  backInteractable: Interactable;
  @input
  timerInteractable: Interactable;
  @input
  recenterInteractable: Interactable;
  @input
  stepHomeInteractable: Interactable;

  // ---- Done screen ----
  @input
  doneTitleText: Text;
  @input
  doneBodyText: Text;
  @input
  doneHomeInteractable: Interactable;

  // ---- Panel placement ----
  @input
  panelAnchor: PanelAnchor;

  // ---- State ----
  private screen: ScreenName = "home";
  private guide: Guide = GUIDES[0];
  private checkedCount: number = 0;
  private stepIndex: number = 0;

  private timerTotal: number = 0;
  private timerRemaining: number = 0;
  private timerRunning: boolean = false;
  private timerFinished: boolean = false;
  private lastShownSecond: number = -1;
  private blinkEvent: DelayedCallbackEvent | null = null;
  private blinkCount: number = 0;

  onAwake() {
    this.createEvent("UpdateEvent").bind(() => this.onUpdate());
    this.createEvent("OnStartEvent").bind(() => this.onStart());
  }

  private onStart() {
    this.wire(this.cardAInteractable, () => this.selectGuide(0));
    this.wire(this.cardBInteractable, () => this.selectGuide(1));
    this.wire(this.prepCardInteractable, () => this.checkNextPrepItem());
    this.wire(this.prepStartInteractable, () => this.startSteps());
    this.wire(this.prepBackInteractable, () => this.showHome());
    this.wire(this.nextInteractable, () => this.nextStep());
    this.wire(this.backInteractable, () => this.prevStep());
    this.wire(this.timerInteractable, () => this.toggleTimer());
    this.wire(this.recenterInteractable, () => {
      if (this.panelAnchor) this.panelAnchor.placeInFront();
    });
    this.wire(this.stepHomeInteractable, () => this.showHome());
    this.wire(this.doneHomeInteractable, () => this.showHome());
    this.showHome();
  }

  /** Subscribe to an Interactable pinch-release. Interactables on child
   *  objects finish constructing after this parent onAwake, so wiring
   *  happens on OnStartEvent. */
  private wire(interactable: Interactable, handler: () => void) {
    const resolved = this.resolveInteractable(interactable);
    if (!resolved) return;
    const end = resolved.onTriggerEnd;
    if (end && typeof end.add === "function") {
      end.add(handler);
    }
  }

  private resolveInteractable(input: Interactable): Interactable | null {
    if (!input) return null;
    const direct = input as unknown as { onTriggerEnd?: { add?: Function } };
    if (direct.onTriggerEnd && typeof direct.onTriggerEnd.add === "function") {
      return input;
    }
    const host = input as unknown as {
      getSceneObject?: () => SceneObject;
      sceneObject?: SceneObject;
    };
    const so = host.getSceneObject ? host.getSceneObject() : host.sceneObject;
    if (!so) return null;
    const comps = so.getComponents("Component.ScriptComponent");
    for (let i = 0; i < comps.length; i++) {
      const c = comps[i] as unknown as Interactable;
      if (c && c.onTriggerEnd && typeof c.onTriggerEnd.add === "function") {
        return c;
      }
    }
    return null;
  }

  // ================= Screens =================

  private showOnly(screen: ScreenName) {
    this.screen = screen;
    if (this.homeGroup) this.homeGroup.enabled = screen === "home";
    if (this.prepGroup) this.prepGroup.enabled = screen === "prep";
    if (this.stepGroup) this.stepGroup.enabled = screen === "step";
    if (this.doneGroup) this.doneGroup.enabled = screen === "done";
  }

  private showHome() {
    this.stopTimer();
    this.showOnly("home");
    this.setText(this.guideATitleText, GUIDES[0].name);
    this.setText(this.guideADescText, GUIDES[0].tagline);
    this.setText(this.guideBTitleText, GUIDES[1].name);
    this.setText(this.guideBDescText, GUIDES[1].tagline);
    print("[Stepwise] home");
  }

  private selectGuide(index: number) {
    this.guide = GUIDES[index];
    this.checkedCount = 0;
    this.showPrep();
    print("[Stepwise] guide selected: " + this.guide.id);
  }

  private showPrep() {
    this.stopTimer();
    this.showOnly("prep");
    this.setText(this.prepTitleText, "Before you start: " + this.guide.name);
    this.renderPrepList();
  }

  private renderPrepList() {
    const lines: string[] = [];
    for (let i = 0; i < this.guide.prepItems.length; i++) {
      lines.push((i < this.checkedCount ? "☑ " : "☐ ") + this.guide.prepItems[i]);
    }
    this.setText(this.prepListText, lines.join("\n"));
    if (this.checkedCount >= this.guide.prepItems.length) {
      this.setText(this.prepCountText, "Everything is out. Pinch Start and cook.");
    } else {
      this.setText(
        this.prepCountText,
        this.checkedCount +
          " of " +
          this.guide.prepItems.length +
          " ready. Pinch the list to check the next item off"
      );
    }
  }

  private checkNextPrepItem() {
    if (this.screen !== "prep") return;
    if (this.checkedCount < this.guide.prepItems.length) {
      this.checkedCount++;
      this.renderPrepList();
    }
  }

  private startSteps() {
    this.stepIndex = 0;
    this.showStep();
    print("[Stepwise] steps started: " + this.guide.id);
  }

  private showStep() {
    this.showOnly("step");
    const step = this.guide.steps[this.stepIndex];
    const total = this.guide.steps.length;

    this.setText(
      this.stepCounterText,
      "STEP " + (this.stepIndex + 1) + " OF " + total + "  ·  " + this.guide.name.toUpperCase()
    );
    this.setText(this.stepTitleText, step.title);
    this.setText(this.stepBodyText, step.body);

    if (this.stepIndex + 1 < total) {
      this.setText(this.nextUpText, "Next: " + this.guide.steps[this.stepIndex + 1].title);
    } else {
      this.setText(this.nextUpText, "Last step. Pinch Next to finish");
    }

    // Progress as a row of dots in a single Text: filled = done or current.
    let dots = "";
    for (let i = 0; i < total; i++) {
      dots += i <= this.stepIndex ? "●" : "○";
      if (i < total - 1) dots += " ";
    }
    this.setText(this.progressText, dots);

    this.resetTimerForCurrentStep();
  }

  private showDone() {
    this.stopTimer();
    this.showOnly("done");
    this.setText(this.doneTitleText, "Done: " + this.guide.name);
    this.setText(this.doneBodyText, this.guide.doneLine);
    print("[Stepwise] guide finished: " + this.guide.id);
  }

  // ================= Navigation =================

  private nextStep() {
    if (this.screen !== "step") return;
    if (this.stepIndex + 1 < this.guide.steps.length) {
      this.stepIndex++;
      this.showStep();
    } else {
      this.showDone();
    }
  }

  private prevStep() {
    if (this.screen !== "step") return;
    if (this.stepIndex > 0) {
      this.stepIndex--;
      this.showStep();
    } else {
      this.showPrep();
    }
  }

  // ================= Timer =================

  private resetTimerForCurrentStep() {
    this.stopTimer();
    const step = this.guide.steps[this.stepIndex];
    const hasTimer = typeof step.timerSeconds === "number" && step.timerSeconds > 0;
    if (this.timerGroup) this.timerGroup.enabled = hasTimer;
    if (!hasTimer) return;

    this.timerTotal = step.timerSeconds as number;
    this.timerRemaining = this.timerTotal;
    this.timerFinished = false;
    this.lastShownSecond = -1;
    this.setText(
      this.timerButtonText,
      "Start " + this.formatTime(this.timerTotal) + (step.timerLabel ? " " + step.timerLabel : "") + " timer"
    );
    this.renderTimerValue();
  }

  private toggleTimer() {
    if (this.screen !== "step" || this.timerTotal <= 0) return;
    if (this.timerFinished) {
      // Pinching a finished timer restarts it for this step.
      this.resetTimerForCurrentStep();
      this.timerRunning = true;
      this.setText(this.timerButtonText, "Pause");
      return;
    }
    this.timerRunning = !this.timerRunning;
    this.setText(this.timerButtonText, this.timerRunning ? "Pause" : "Resume");
  }

  private stopTimer() {
    this.timerRunning = false;
    if (this.blinkEvent) {
      this.blinkEvent.enabled = false;
      this.blinkEvent = null;
    }
    if (this.timerValueObject) this.timerValueObject.enabled = true;
  }

  private onUpdate() {
    if (!this.timerRunning) return;
    this.timerRemaining -= getDeltaTime();
    if (this.timerRemaining <= 0) {
      this.timerRemaining = 0;
      this.timerRunning = false;
      this.timerFinished = true;
      this.renderTimerValue();
      this.setText(this.timerButtonText, "Restart timer");
      this.startTimesUpBlink();
      print("[Stepwise] timer finished on step " + (this.stepIndex + 1));
      return;
    }
    this.renderTimerValue();
  }

  private renderTimerValue() {
    const wholeSeconds = Math.ceil(this.timerRemaining);
    if (wholeSeconds === this.lastShownSecond) return;
    this.lastShownSecond = wholeSeconds;
    if (this.timerFinished) {
      this.setText(this.timerValueText, "TIME'S UP");
    } else {
      this.setText(this.timerValueText, this.formatTime(wholeSeconds));
    }
  }

  /** Blink the TIME'S UP readout a few times so it catches the eye of
   *  someone looking at a stove, not at the panel. */
  private startTimesUpBlink() {
    this.blinkCount = 0;
    if (!this.blinkEvent) {
      this.blinkEvent = this.createEvent("DelayedCallbackEvent");
      this.blinkEvent.bind(() => this.onBlinkTick());
    }
    this.blinkEvent.enabled = true;
    this.blinkEvent.reset(0.4);
  }

  private onBlinkTick() {
    if (!this.timerFinished || !this.timerValueObject) return;
    this.blinkCount++;
    this.timerValueObject.enabled = this.blinkCount % 2 === 0;
    if (this.blinkCount < 6 && this.blinkEvent) {
      this.blinkEvent.reset(0.4);
    } else {
      this.timerValueObject.enabled = true;
    }
  }

  // ================= Helpers =================

  private formatTime(totalSeconds: number): string {
    const s = Math.max(0, Math.round(totalSeconds));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  private setText(target: Text, value: string) {
    if (target) target.text = value;
  }
}
