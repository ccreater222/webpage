import * as THREE from 'three';
import { clamp, damp } from '../anim/motion.js';

/**
 * Hand-picked camera compositions. Position/target are in world metres.
 * 全景 — the whole dream tableau under the moon gate
 * 御座 — three-quarter view of the ride and the emperor
 * 御颜 — close portrait of the sculpted face, crown and bead curtain
 * 月门 — side view that exposes palace depth and the giant moon
 */
export const CAMERA_PRESETS = {
  wide: {
    label: '全景',
    position: [0, 2.78, 6.35],
    target: [0, 2.24, 0.16],
    fov: 38,
  },
  throne: {
    label: '御座',
    position: [1.6, 3.05, 4.7],
    target: [0, 2.35, 0.05],
    fov: 36,
  },
  face: {
    label: '御颜',
    position: [0.78, 3.52, 2.15],
    target: [0, 3.36, -0.3],
    fov: 27,
  },
  gate: {
    label: '月门',
    position: [4.65, 2.3, 5.45],
    target: [0, 2.65, -1.3],
    fov: 40,
  },
  robe: {
    label: '侧影',
    position: [4.1, 3.12, 1.7],
    target: [0, 2.52, -0.12],
    fov: 35,
  },
};

export class CameraRig {
  constructor({
    camera,
    domElement,
    presets = CAMERA_PRESETS,
    initial = 'wide',
    reducedMotion = false,
    onChange = null,
  }) {
    this.camera = camera;
    this.dom = domElement;
    this.presets = presets;
    this.reducedMotion = reducedMotion;
    this.onChange = onChange;
    this.activePreset = initial;
    this.lastPreset = initial;
    this.enabled = true;

    this.target = new THREE.Vector3();
    this.theta = 0;
    this.elev = 0.08;
    this.radius = 8;
    this.fov = 37;
    this.goal = {
      target: new THREE.Vector3(),
      theta: 0,
      elev: 0.08,
      radius: 8,
      fov: 37,
    };

    this.pointers = new Map();
    this.pinchDistance = 0;
    this.dragging = false;
    this._userInteracted = false;

    this._bind();
    this.setPreset(initial, true);
  }

  _bind() {
    const dom = this.dom;
    this._onPointerDown = (e) => {
      if (!this.enabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try {
        dom.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      this.dragging = true;
      dom.classList.add('is-dragging');
      this._userInteracted = true;
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        this.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      }
    };
    this._onPointerMove = (e) => {
      if (!this.enabled) return;
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (this.pointers.size === 1) {
        this.orbit(dx, dy);
      } else if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.pinchDistance > 0) {
          const ratio = dist / this.pinchDistance;
          this.goal.radius = clamp(this.goal.radius / ratio, 1.8, 15);
          this._markUser();
        }
        this.pinchDistance = dist;
      }
    };
    this._onPointerUp = (e) => {
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.pinchDistance = 0;
      if (this.pointers.size === 0) {
        this.dragging = false;
        dom.classList.remove('is-dragging');
      }
    };
    this._onWheel = (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.zoom(e.deltaY);
    };
    this._onDblClick = () => {
      if (this.enabled) this.reset();
    };

    dom.addEventListener('pointerdown', this._onPointerDown);
    dom.addEventListener('pointermove', this._onPointerMove);
    dom.addEventListener('pointerup', this._onPointerUp);
    dom.addEventListener('pointercancel', this._onPointerUp);
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('dblclick', this._onDblClick);
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _markUser() {
    if (this.activePreset !== null) {
      this.activePreset = null;
      if (this.onChange) this.onChange(null);
    }
  }

  orbit(dx, dy) {
    this.goal.theta -= dx * 0.0046;
    this.goal.elev = clamp(this.goal.elev + dy * 0.0036, -0.12, 1.12);
    this._markUser();
  }

  zoom(delta) {
    this.goal.radius = clamp(this.goal.radius * Math.exp(delta * 0.00085), 1.8, 15);
    this._markUser();
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.dom.classList.toggle('is-locked', !enabled);
    if (!enabled) {
      this.pointers.clear();
      this.dragging = false;
      this.dom.classList.remove('is-dragging');
    }
  }

  setPreset(name, immediate = false) {
    const p = this.presets[name];
    if (!p) return;
    this.activePreset = name;
    this.lastPreset = name;
    this.goal.target.fromArray(p.target);
    const off = new THREE.Vector3().fromArray(p.position).sub(this.goal.target);
    this.goal.radius = off.length();
    this.goal.theta = Math.atan2(off.x, off.z);
    this.goal.elev = Math.asin(clamp(off.y / this.goal.radius, -1, 1));
    this.goal.fov = p.fov;
    if (immediate) {
      this.target.copy(this.goal.target);
      this.theta = this.goal.theta;
      this.elev = this.goal.elev;
      this.radius = this.goal.radius;
      this.fov = this.goal.fov;
      this._apply();
    }
    if (this.onChange) this.onChange(name, p.label);
  }

  reset() {
    this.setPreset(this.lastPreset || 'wide', false);
  }

  /** Snap the view to the current goals instantly (used after film mode). */
  snap() {
    this.target.copy(this.goal.target);
    this.theta = this.goal.theta;
    this.elev = this.goal.elev;
    this.radius = this.goal.radius;
    this.fov = this.goal.fov;
    this._apply();
  }

  _apply() {
    const { camera } = this;
    const cosE = Math.cos(this.elev);
    camera.position.set(
      this.target.x + Math.sin(this.theta) * cosE * this.radius,
      this.target.y + Math.sin(this.elev) * this.radius,
      this.target.z + Math.cos(this.theta) * cosE * this.radius,
    );
    camera.fov = this.fov;
    camera.updateProjectionMatrix();
    camera.lookAt(this.target);
    camera.updateMatrixWorld();
  }

  update(dt, time) {
    const smooth = 1 - Math.exp(-4.4 * Math.min(dt, 0.08));
    this.target.x = damp(this.target.x, this.goal.target.x, 4.4, dt);
    this.target.y = damp(this.target.y, this.goal.target.y, 4.4, dt);
    this.target.z = damp(this.target.z, this.goal.target.z, 4.4, dt);
    this.theta = damp(this.theta, this.goal.theta, 4.4, dt);
    this.elev = damp(this.elev, this.goal.elev, 4.4, dt);
    this.radius = damp(this.radius, this.goal.radius, 3.6, dt);
    this.fov = damp(this.fov, this.goal.fov, 3.6, dt);

    // A tiny bit of handheld / breathing drift, never enough to read as shake.
    let driftTheta = 0;
    let driftElev = 0;
    let driftRadius = 0;
    let driftTargetY = 0;
    if (!this.reducedMotion) {
      driftTheta = Math.sin(time * 0.07) * 0.004 + Math.sin(time * 0.23 + 1.3) * 0.0012;
      driftElev = Math.sin(time * 0.11 + 0.7) * 0.0022;
      driftRadius = Math.sin(time * 0.06 + 2.1) * 0.055;
      driftTargetY = Math.sin(time * 0.09 + 0.4) * 0.012;
    }
    const theta = this.theta + driftTheta;
    const elev = this.elev + driftElev;
    // Pull back a little on portrait / narrow screens so the whole ride fits.
    const aspect = this.camera.aspect || 16 / 9;
    const narrowing = clamp((1.2 - aspect) / 0.7, 0, 1);
    const radius = (this.radius + driftRadius) * (1 + 0.36 * narrowing);
    const fov = clamp(this.fov + 9.5 * narrowing, 22, 62);
    const cosE = Math.cos(elev);
    const tx = this.target.x;
    const ty = this.target.y + driftTargetY;
    const tz = this.target.z;
    this.camera.position.set(
      tx + Math.sin(theta) * cosE * radius,
      ty + Math.sin(elev) * radius,
      tz + Math.cos(theta) * cosE * radius,
    );
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(tx, ty, tz);
    this.camera.updateMatrixWorld();
    void smooth;
  }
}
