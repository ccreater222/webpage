/**
 * Application layer: bootstraps the world, wires UI, audio, and interaction.
 */

import * as THREE from 'three';
import { createWorld } from './lib/world.js';
import { AudioEngine } from './lib/audioEngine.js';

const $ = id => document.getElementById(id);

function boot() {
  const container = $('stage');
  const loader = $('loader');
  const status = $('status');
  const audio = new AudioEngine();

  let world;
  try {
    world = createWorld(container, {
      onRideClick: () => startShow(),
      onFrame: state => audio.update(state.energy),
    });
  } catch (err) {
    console.error('[qinxi] failed to create world', err);
    loader.innerHTML = `<div class="err">渲染初始化失败<br><small>${String(err.message || err)}</small></div>`;
    return;
  }

  // Fade loader out once the first frame is drawn.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 900);
    });
  });

  // ---------------- UI ----------------
  const startBtn = $('start');
  const muteBtn = $('mute');
  const orbitBtn = $('orbit');
  const qualityBtn = $('quality');
  const patternBtn = $('pattern');
  const hud = $('hud');
  const toast = $('toast');
  let toastTimer = 0;

  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };

  async function startShow() {
    const ok = await audio.start();
    if (!ok) {
      showToast('浏览器阻止了音频，请再次点击');
      return;
    }
    world.setPlaying(true);
    startBtn.classList.add('active');
    startBtn.querySelector('.label').textContent = '运转中';
    hud.classList.add('live');
    showToast('投币成功 · 摇摇车启动');
    // animate start button glow
    document.body.classList.add('riding');
  }

  startBtn.addEventListener('click', startShow);

  muteBtn.addEventListener('click', () => {
    const muted = !audio.ctx?.master.gain.value;
    audio.setMuted(muted);
    muteBtn.classList.toggle('active', muted);
    muteBtn.querySelector('.label').textContent = muted ? '声音：关' : '声音：开';
  });

  orbitBtn.addEventListener('click', () => {
    const next = !world.state.autoOrbit;
    world.setAutoOrbit(next);
    orbitBtn.classList.toggle('active', next);
    orbitBtn.querySelector('.label').textContent = next ? '自动环绕：开' : '自动环绕：关';
  });

  qualityBtn.addEventListener('click', () => {
    const el = qualityBtn;
    const next = el.dataset.q === 'high' ? 'low' : 'high';
    el.dataset.q = next;
    const dpr = next === 'high' ? Math.min(window.devicePixelRatio, 2) : 1;
    world.renderer.setPixelRatio(dpr);
    world.post.composer.setPixelRatio(dpr);
    world.resize();
    el.classList.toggle('active', next === 'low');
    el.querySelector('.label').textContent = next === 'high' ? '画质：高' : '画质：省';
  });

  patternBtn.addEventListener('click', () => {
    const names = ['chase', 'sparkle', 'rainbow', 'strobe'];
    const idx = names.indexOf(world.state.pattern);
    const next = names[(idx + 1) % names.length];
    world.setPattern(next);
    patternBtn.querySelector('.label').textContent = `灯效：${{ ch: '追光', sp: '碎星', ra: '彩虹', st: '爆闪' }[next[0] + next[1]] || next}`;
  });

  // keyboard
  window.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (world.state.playing) return;
      startShow();
    }
    if (e.key === 'm' || e.key === 'M') muteBtn.click();
    if (e.key === 'o' || e.key === 'O') orbitBtn.click();
  });

  // ---------------- loop ----------------
  let frames = 0;
  let fpsTime = 0;
  let fps = 0;
  const fpsEl = $('fps');
  let last = performance.now();

  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    world.render(dt);
    frames++;
    fpsTime += dt;
    if (fpsTime >= 0.75) {
      fps = Math.round(frames / fpsTime);
      if (fpsEl) fpsEl.textContent = `${fps} fps`;
      frames = 0;
      fpsTime = 0;
    }
    if (status && !status.dataset.done && world.state.elapsed > 0.1) {
      status.dataset.done = '1';
      status.textContent = '';
    }
  }
  requestAnimationFrame(loop);

  // expose for verification
  window.__QINXI__ = { world, audio, startShow, THREE };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
