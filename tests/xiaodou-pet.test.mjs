import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

function installMockDom() {
  const createdStyles = [];
  const docListeners = new Map();
  const winListeners = new Map();
  const intervals = new Set();
  const timeouts = new Set();
  const bodyClassOps = [];

  function makeClassList(target, getNode) {
    const tokens = () => {
      const n = getNode();
      return String(n.className || '').trim().split(/\s+/).filter(Boolean);
    };
    const commit = (arr) => {
      getNode().className = arr.join(' ');
    };
    return {
      add(...cls) {
        const set = new Set(tokens());
        cls.forEach((c) => set.add(c));
        commit(Array.from(set));
        if (target === 'body') bodyClassOps.push(['add', ...cls]);
      },
      remove(...cls) {
        const set = new Set(tokens());
        cls.forEach((c) => set.delete(c));
        commit(Array.from(set));
        if (target === 'body') bodyClassOps.push(['remove', ...cls]);
      },
      toggle(c, force) {
        if (target === 'body') bodyClassOps.push(['toggle', c]);
        const set = new Set(tokens());
        let next;
        if (force === undefined) {
          if (set.has(c)) { set.delete(c); next = false; }
          else { set.add(c); next = true; }
        } else {
          if (force) set.add(c); else set.delete(c);
          next = !!force;
        }
        commit(Array.from(set));
        return next;
      },
      contains(c) { return tokens().includes(c); },
    };
  }

  function makeNode(tag, role) {
    const listeners = new Map();
    const attrs = new Map();
    const children = [];
    const node = {
      tagName: tag.toUpperCase(),
      style: {},
      dataset: {},
      children,
      parentNode: null,
      className: '',
      textContent: '',
      innerHTML: '',
      width: 0,
      height: 0,
      clientWidth: 1280,
      clientHeight: 800,
      classList: makeClassList(role, () => node),
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.get(k) ?? null; },
      appendChild(child) {
        child.parentNode = node;
        children.push(child);
        if (child.tagName === 'STYLE') createdStyles.push(child);
        return child;
      },
      removeChild(child) {
        const idx = children.indexOf(child);
        if (idx >= 0) children.splice(idx, 1);
        child.parentNode = null;
        return child;
      },
      addEventListener(t, fn) {
        if (!listeners.has(t)) listeners.set(t, new Set());
        listeners.get(t).add(fn);
      },
      removeEventListener(t, fn) {
        if (listeners.has(t)) listeners.get(t).delete(fn);
      },
      getContext() { return null; },
      getBoundingClientRect() { return { left: 200, top: 600, right: 800, bottom: 720, width: 600, height: 120 }; },
    };
    return node;
  }

  const body = makeNode('body', 'body');
  const head = makeNode('head', 'head');
  const document = {
    hidden: false,
    body,
    head,
    documentElement: body,
    createElement(tag) { return makeNode(tag); },
    querySelector(sel) {
      if (sel === 'style[data-xiaodou-pet-style="1"]') {
        return createdStyles.find((s) => s.getAttribute('data-xiaodou-pet-style') === '1') || null;
      }
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '[data-composer-card]') {
        return [makeNode('div', 'composer')];
      }
      return [];
    },
    addEventListener(t, fn) {
      if (!docListeners.has(t)) docListeners.set(t, new Set());
      docListeners.get(t).add(fn);
    },
    removeEventListener(t, fn) {
      if (docListeners.has(t)) docListeners.get(t).delete(fn);
    },
  };

  const window = {
    innerWidth: 1280,
    innerHeight: 800,
    devicePixelRatio: 2,
    addEventListener(t, fn) {
      if (!winListeners.has(t)) winListeners.set(t, new Set());
      winListeners.get(t).add(fn);
    },
    removeEventListener(t, fn) {
      if (winListeners.has(t)) winListeners.get(t).delete(fn);
    },
    getComputedStyle() { return { display: 'block', visibility: 'visible', opacity: '1' }; },
  };

  const prev = {
    window: globalThis.window,
    document: globalThis.document,
    navigator: globalThis.navigator,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
    setInterval: globalThis.setInterval,
    clearInterval: globalThis.clearInterval,
    setTimeout: globalThis.setTimeout,
    clearTimeout: globalThis.clearTimeout,
  };

  globalThis.window = window;
  globalThis.document = document;
  Object.defineProperty(globalThis, 'navigator', { value: { language: 'zh-CN' }, configurable: true });
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  globalThis.setInterval = (fn) => { const id = { fn }; intervals.add(id); return id; };
  globalThis.clearInterval = (id) => { intervals.delete(id); };
  globalThis.setTimeout = (fn) => { const id = { fn }; timeouts.add(id); return id; };
  globalThis.clearTimeout = (id) => { timeouts.delete(id); };

  return {
    body,
    docListeners,
    winListeners,
    intervals,
    bodyClassOps,
    restore() {
      globalThis.window = prev.window;
      globalThis.document = prev.document;
      if (prev.navigator !== undefined) Object.defineProperty(globalThis, 'navigator', { value: prev.navigator, configurable: true });
      globalThis.requestAnimationFrame = prev.requestAnimationFrame;
      globalThis.cancelAnimationFrame = prev.cancelAnimationFrame;
      globalThis.setInterval = prev.setInterval;
      globalThis.clearInterval = prev.clearInterval;
      globalThis.setTimeout = prev.setTimeout;
      globalThis.clearTimeout = prev.clearTimeout;
    },
  };
}

test('xiaodou-pet supports both ESM import and CJS require', async () => {
  const esm = await import(path.resolve(__dirname, '../dist/xiaodou-pet.mjs'));
  const cjs = require(path.resolve(__dirname, '../dist/xiaodou-pet.js'));

  assert.equal(esm.VERSION, '1.0.0');
  assert.equal(cjs.VERSION, '1.0.0');
  assert.equal(typeof esm.createXiaodouPet, 'function');
  assert.equal(typeof cjs.createXiaodouPet, 'function');
  assert.ok(esm.XIAODOU_CLIPS.includes('work'));
  assert.ok(esm.XIAODOU_CLIPS.includes('sleep'));
  assert.ok(esm.XIAODOU_ACTIONS.length >= 10);
});

test('xiaodou-pet mount, interaction methods, and clean teardown', async () => {
  const env = installMockDom();
  try {
    const { createXiaodouPet } = await import(path.resolve(__dirname, '../dist/xiaodou-pet.mjs'));
    const states = [];
    const pet = createXiaodouPet({
      scale: 0.6,
      showHoverBar: false,
      theme: 'light',
      dockTargetSelector: '[data-composer-card]',
      onStateChange: (st) => states.push(st),
    });

    assert.equal(env.body.children.length, 1);
    assert.equal(env.bodyClassOps.length, 0);
    assert.equal(pet.getState().mounted, true);
    assert.equal(pet.getState().agentState, 'idle');
    assert.equal(pet.getState().dragging, false);
    assert.equal(pet.getState().dockPreviewEdge, '');
    assert.equal(pet.getState().perchPreview, false);
    assert.ok(pet.dom.bar.className.includes('xdp-bar-hidden'));
    assert.ok(states.length >= 1);

    pet.play('wave');
    pet.say('你好小豆');
    pet.reactTyping(5);
    pet.reactSend();
    pet.preview();
    pet.perch(0.5);
    assert.equal(pet.getState().perched, true);
    pet.dock('left');
    assert.equal(pet.getState().docked, 'left');
    assert.equal(pet.getState().perched, false);
    pet.undock();
    assert.equal(pet.getState().docked, '');
    pet.setOptions({ lang: 'en', sound: false, scale: 0.7 });
    assert.equal(pet.getState().mounted, true);

    pet.destroy();
    assert.equal(pet.getState().mounted, false);
    assert.equal(env.body.children.length, 0);
    assert.equal(env.intervals.size, 0);
    for (const set of env.winListeners.values()) assert.equal(set.size, 0);
    for (const set of env.docListeners.values()) assert.equal(set.size, 0);
    assert.equal(env.bodyClassOps.length, 0);
  } finally {
    env.restore();
  }
});

test('xiaodou-pet walk non-teleport, side circular hover bar, and setAgentState', async () => {
  const env = installMockDom();
  try {
    const { createXiaodouPet } = await import(path.resolve(__dirname, '../dist/xiaodou-pet.mjs'));
    const pet = createXiaodouPet({
      scale: 0.6,
      showHoverBar: true,
      hoverBarLayout: 'sides',
      theme: 'light',
      dockTargetSelector: '[data-composer-card]',
    });

    assert.ok(pet.dom.bar.className.includes('xdp-bar-sides'));
    assert.equal(pet.dom.bar.children.length, 2);
    assert.equal(pet.dom.bar.children[0].className, 'xdp-side-col xdp-side-left');
    assert.equal(pet.dom.bar.children[0].children.length, 5);
    assert.equal(pet.dom.bar.children[1].className, 'xdp-side-col xdp-side-right');
    assert.equal(pet.dom.bar.children[1].children.length, 5);

    pet.perch(0.5);
    const startX = pet._rt.x;
    pet.play('walk');
    const targetDest = pet._rt.destination;
    assert.notEqual(targetDest, startX);
    // Simulate firing perchSyncTimer while turning/walking: x must NOT teleport to targetDest
    for (const item of env.intervals) item.fn();
    assert.equal(pet._rt.x, startX);

    // Mid-walk walkTo must not jump start position
    pet._rt.active = 'walk-right';
    pet._rt.side = 'right';
    pet._rt.x = startX + 20;
    pet._rt.walkStart = startX;
    pet._rt.walkPrevTravelled = 20;
    pet.walkTo(startX + 120);
    assert.equal(pet._rt.walkPrevTravelled, 20);
    assert.equal(pet._rt.walkStart, startX);

    // Agent state lifecycle & coalescing: explicit force / non-organic triggers update reliably
    pet.setOptions({ agentOrganic: false });
    pet.setAgentState('thinking', { message: 'Thinking...' });
    assert.equal(pet.getState().agentState, 'thinking');
    assert.equal(pet._rt.bubbleText, 'Thinking...');
    pet.setAgentState('working', { message: 'Reading files...', immediate: true });
    assert.equal(pet.getState().agentState, 'working');
    assert.equal(pet._rt.bubbleText, 'Reading files...');
    pet.setAgentState('streaming', { message: 'Streaming...', immediate: true });
    assert.equal(pet.getState().agentState, 'streaming');
    pet.setAgentState('waiting', { message: 'Confirm please', immediate: true });
    assert.equal(pet.getState().agentState, 'waiting');
    pet.setAgentState('success', { durationMs: 5200, message: 'Done!', immediate: true });
    assert.equal(pet.getState().agentState, 'success');
    pet.setAgentState('aborted', { message: 'Paused', immediate: true });
    assert.equal(pet.getState().agentState, 'aborted');
    pet.setAgentState('idle', { immediate: true });
    assert.equal(pet.getState().agentState, 'idle');

    // Verify work speed slowdown, deduplicated frames, proximity gaze option, sleep persistence, and strict hover-only CSS
    assert.equal(pet.CLIPS.work.baseFps, 23.0);
    assert.equal(pet.CLIPS.work.introFps, 44.0);
    assert.equal(pet.CLIPS['work-out'].baseFps, 40.0);
    assert.equal(pet.options.gazeRadius, 420);
    const workFrames = pet.CLIPS.work.frames;
    const dupCount = workFrames.filter((fid, idx) => idx > 0 && fid === workFrames[idx - 1]).length;
    assert.equal(dupCount, 0, 'Work clip must have zero consecutive duplicate frames for smooth slow playback');

    // Bug 1 regression: play('love') while working/sleeping preserves pending 'love' across work-out/wake settle and delays heart particles until love begins
    pet._rt.active = 'work';
    pet._rt.pendingAction = null;
    pet._rt.particles = [];
    pet.play('love');
    assert.equal(pet._rt.particles.length, 0, 'Heart particles must wait until love clip actually begins');
    pet._rt.active = 'work-out';
    pet._rt.pendingAction = null;
    pet._rt.nextAction();
    assert.equal(pet.getState().active, 'idle');
    assert.equal(pet._rt.pendingAction && pet._rt.pendingAction.key, 'love', 'work-out finish must preserve pending love clip');
    assert.equal(pet._rt.particles.length, 0, 'Heart particles still wait while love is pending decode');
    assert.equal(typeof pet._rt.pendingAction.onStart, 'function');
    pet._rt.pendingAction.onStart();
    assert.ok(pet._rt.particles.length >= 6, 'Heart particles spawn once love clip begins');

    pet._rt.active = 'sleep';
    pet._rt.manualSleep = true;
    pet._rt.pendingAction = null;
    pet._rt.particles = [];
    pet.play('love');
    pet._rt.active = 'wake';
    pet._rt.pendingAction = null;
    pet._rt.nextAction();
    assert.equal(pet.getState().active, 'idle');
    assert.equal(pet._rt.pendingAction && pet._rt.pendingAction.key, 'love', 'wake finish must preserve pending love clip');

    // Sleep persistence & explicit action wake
    pet.play('sleep');
    assert.equal(pet._rt.manualSleep, true);
    pet._rt.active = 'sleep';
    pet._rt.pendingAction = null;
    for (const fn of env.winListeners.get('pointermove') || []) {
      fn({ clientX: pet._rt.x, clientY: pet._rt.y - 80, pointerType: 'mouse' });
    }
    assert.equal(pet.getState().active, 'sleep', 'Moving mouse over Xiaodou must not wake manual sleep');
    assert.equal(pet._rt.pendingAction, null);
    pet.setAgentState('idle');
    assert.equal(pet.getState().active, 'sleep', 'Idle must not wake sleep');
    pet.play('wave');
    const afterWake = (pet._rt.pendingAction && pet._rt.pendingAction.key) || pet.getState().active;
    assert.equal(afterWake, 'wake', 'Explicit action wakes sleep smoothly');

    // Proximity-only quiet/lastMouse reset + autoRoam walk & auto-sleep triggers
    pet._rt.active = 'idle';
    pet._rt.manualSleep = false;
    pet._rt.agentActive = false;
    pet._rt.docked = '';
    pet._rt.pendingAction = null;
    pet._rt.rest = 14500;
    pet._rt.quiet = 50000;
    pet._rt.clock = 60000;
    pet._rt.lastMouse = 1000;
    pet._rt.restIndex = 1; // variant 1 -> moveTo (walk)
    // Far-away pointer move must NOT reset quiet or lastMouse
    for (const fn of env.winListeners.get('pointermove') || []) {
      fn({ clientX: pet._rt.x + 900, clientY: 10, pointerType: 'mouse' });
    }
    assert.equal(pet._rt.quiet, 50000, 'Far pointermove must not reset rt.quiet');
    assert.equal(pet._rt.lastMouse, 1000, 'Far pointermove must not update rt.lastMouse');
    pet._rt.stepFrame(100);
    const walkPending = (pet._rt.pendingAction && pet._rt.pendingAction.key) || pet.getState().active;
    assert.ok(walkPending.startsWith('turn-') || walkPending.startsWith('walk-'), 'autoRoam should trigger walk variant, got: ' + walkPending);

    // Step past 62s quiet -> triggers auto-sleep
    pet._rt.active = 'idle';
    pet._rt.pendingAction = null;
    pet._rt.quiet = 62500;
    pet._rt.stepFrame(100);
    const sleepPending = (pet._rt.pendingAction && pet._rt.pendingAction.key) || pet.getState().active;
    assert.equal(sleepPending, 'sleep', 'Idle quiet > 62s must trigger auto-sleep');

    // Dual-theme icon button styling avoids near-white --dsw-alias-brand-primary selected bug and hides bar without :focus-within
    const styleEl = globalThis.document.querySelector('style[data-xiaodou-pet-style="1"]');
    assert.ok(styleEl && styleEl.textContent.includes('#2563eb'));
    assert.ok(styleEl.textContent.includes('#1a73e8'));
    assert.ok(styleEl.textContent.includes('border-radius:50%!important'));
    assert.ok(styleEl.textContent.includes('.xdp-overlay{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:15;}'));
    assert.ok(!styleEl.textContent.includes('.xdp-pet:focus-within .xdp-bar'));
    assert.ok(!styleEl.textContent.includes('.xdp-icon-btn[aria-pressed=true]{background:var(--dsw-alias-brand-primary'));
    pet.destroy();
    assert.equal(env.intervals.size, 0);

    // Organic probabilistic, cooldown gating & thinking->working upgrade (no 1600ms lock swallow)
    const orgPet = createXiaodouPet({
      scale: 0.6,
      showHoverBar: false,
      theme: 'light',
      agentOrganic: true,
      agentRandom: () => 0.99,
    });
    orgPet.setAgentState('thinking', { message: 'Should skip' });
    assert.equal(orgPet._rt.bubbleText, '');
    assert.equal(orgPet._rt.pendingAction, null);
    orgPet.setAgentState('working', { message: 'Should skip work' });
    assert.equal(orgPet._rt.bubbleText, '');
    assert.equal(orgPet.getState().active, 'idle');
    assert.equal(orgPet._rt.pendingAction, null);
    orgPet.setAgentState('success', { durationMs: 6000, message: 'Should skip success' });
    assert.equal(orgPet._rt.bubbleText, '');
    assert.equal(orgPet.getState().active, 'idle');
    assert.equal(orgPet._rt.pendingAction, null);
    orgPet.setAgentState('waiting', { message: 'Confirm please' });
    assert.equal(orgPet._rt.bubbleText, 'Confirm please');
    assert.equal((orgPet._rt.pendingAction && orgPet._rt.pendingAction.key) || orgPet.getState().active, 'wave');
    orgPet.destroy();

    const triggerPet = createXiaodouPet({
      scale: 0.6,
      showHoverBar: false,
      theme: 'light',
      agentOrganic: true,
      agentRandom: () => 0.05,
    });
    // Rapid thinking -> working upgrades immediately without waiting 1600ms think lock
    triggerPet.setAgentState('thinking', { message: 'Thinking...' });
    triggerPet.setAgentState('working', { message: 'Working!' });
    assert.equal(triggerPet.getState().agentState, 'working');
    assert.equal((triggerPet._rt.pendingAction && triggerPet._rt.pendingAction.key) || triggerPet.getState().active, 'work');
    assert.equal(triggerPet._rt.bubbleText, 'Working!');

    triggerPet._rt.active = 'idle';
    triggerPet._rt.pendingAction = null;
    triggerPet._agentPoseLockedUntil = 0;
    triggerPet.setAgentState('success', { durationMs: 6000, message: 'Celebrate once' });
    assert.equal(triggerPet._rt.bubbleText, 'Celebrate once');
    assert.equal((triggerPet._rt.pendingAction && triggerPet._rt.pendingAction.key) || triggerPet.getState().active, 'success');
    triggerPet._rt.bubbleText = '';
    triggerPet._rt.active = 'idle';
    triggerPet._rt.pendingAction = null;
    triggerPet.setAgentState('success', { durationMs: 6000, message: 'Cooldown blocked' });
    assert.equal(triggerPet._rt.bubbleText, '');
    assert.equal(triggerPet.getState().active, 'idle');
    assert.equal(triggerPet._rt.pendingAction, null);
    triggerPet.destroy();
  } finally {
    env.restore();
  }
});
