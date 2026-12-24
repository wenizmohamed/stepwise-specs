// PanelAnchor.ts
// Stepwise: places the guide panel in the world, in front of the wearer,
// slightly below eye line, facing them. Called once shortly after the Lens
// starts (after world tracking settles) and again whenever the wearer
// pinches the Recenter button.
//
// API usage is doc-derived from docs.lensstudio.com (Lens Scripting API):
//   Transform.getWorldPosition / setWorldPosition / setWorldRotation
//   Transform.forward (readonly vec3)
//   quat.lookAt(forward, up), vec3 math (add, uniformScale, normalize)
// Lens Studio world units are centimetres.

@component
export class PanelAnchor extends BaseScriptComponent {
  /** The panel root that gets moved. */
  @input
  panelObject: SceneObject;

  /** The SPECS camera object from the Base Template. */
  @input
  cameraObject: SceneObject;

  /** How far in front of the wearer the panel floats, in centimetres. */
  @input
  distanceCm: number = 65;

  /** How far below eye line the panel sits, in centimetres. Keeps the
   *  wearer's hands and work surface in the same glance as the panel. */
  @input
  dropCm: number = 8;

  onAwake() {
    this.createEvent("OnStartEvent").bind(() => {
      const settle = this.createEvent("DelayedCallbackEvent");
      settle.bind(() => this.placeInFront());
      settle.reset(0.25);
    });
  }

  /** Anchor the panel in front of the wearer's current view direction.
   *  Yaw only: the panel stays upright and level even if the wearer tilts
   *  their head, so text never leans. */
  placeInFront() {
    if (!this.cameraObject || !this.panelObject) return;
    const camTransform = this.cameraObject.getTransform();
    const camPos = camTransform.getWorldPosition();

    // Flatten the camera forward onto the ground plane for a level panel.
    let forward = camTransform.forward;
    forward.y = 0;
    if (forward.length < 0.001) {
      // Camera looking straight up or down: fall back to world -Z.
      forward = new vec3(0, 0, -1);
    } else {
      forward = forward.normalize();
    }

    const targetPos = camPos.add(forward.uniformScale(this.distanceCm));
    targetPos.y = camPos.y - this.dropCm;

    const panelTransform = this.panelObject.getTransform();
    panelTransform.setWorldPosition(targetPos);

    // Face the panel back at the wearer, horizontally.
    const toCamera = camPos.add(targetPos.uniformScale(-1));
    toCamera.y = 0;
    if (toCamera.length >= 0.001) {
      panelTransform.setWorldRotation(quat.lookAt(toCamera.normalize(), vec3.up()));
    }
  }
}
