'use strict';

const VERSION = '1.0.0';
const STAGE_W = 480;
const STAGE_H = 600;

const HEAD_RIG = {
  maxYaw: 18,
  maxPitch: 10,
  pivot: { x: 192, y: 252 },
  center: { x: 196, y: 184 },
  radius: { x: 84, y: 88 },
  depth: 74,
  eyePos: { x: 146, y: 177 },
};

const XIAODOU_ACTIONS = [
  { key: 'idle', zh: '待机', en: 'Idle', emoji: '✨' },
  { key: 'wave', zh: '挥手', en: 'Wave', emoji: '👋' },
  { key: 'walk', zh: '散步', en: 'Walk', emoji: '🚶' },
  { key: 'jump', zh: '跳跃', en: 'Jump', emoji: '🚀' },
  { key: 'think', zh: '思考', en: 'Think', emoji: '🤔' },
  { key: 'talk', zh: '说话', en: 'Talk', emoji: '💬' },
  { key: 'love', zh: '比心', en: 'Love', emoji: '💖' },
  { key: 'success', zh: '欢呼', en: 'Cheer', emoji: '🎉' },
  { key: 'work', zh: '办公', en: 'Work', emoji: '💻' },
  { key: 'sleep', zh: '睡觉', en: 'Sleep', emoji: '🌙' },
  { key: 'peek', zh: '贴边', en: 'Peek', emoji: '🫣' },
];

const BAR_ACTIONS = [
  { key: 'wave', zh: '挥手', en: 'Wave' },
  { key: 'walk', zh: '散步', en: 'Walk' },
  { key: 'jump', zh: '跳跃', en: 'Jump' },
  { key: 'think', zh: '思考', en: 'Think' },
  { key: 'talk', zh: '说话', en: 'Talk' },
  { key: 'love', zh: '比心', en: 'Love' },
  { key: 'success', zh: '欢呼', en: 'Cheer' },
  { key: 'work', zh: '办公', en: 'Work' },
  { key: 'sleep', zh: '睡觉', en: 'Sleep' },
  { key: 'peek', zh: '贴边', en: 'Peek' },
];

const MURMURS_ZH = [
  '今天也要元气满满 ✨',
  '打开紫色小电脑专注写代码中 💻',
  '有什么灵感随时和我聊聊 💬',
  '累了就一起休息打个盹吧 🌙',
  '给你比个大大的爱心 💖',
];

const MURMURS_EN = [
  'Keep shining today ✨',
  'Focused coding on my little purple laptop 💻',
  'Share any idea with me anytime 💬',
  'Take a cozy nap whenever you need 🌙',
  'Sending you a big heart 💖',
];

const SIDE_ACTION_ICONS = {
  wave: '<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  talk: '<path d="M21 14a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z"/>',
  love: '<path d="M12 20.5s-7-4.5-9-9.1A5.2 5.2 0 0 1 12 7a5.2 5.2 0 0 1 9 4.4c-2 4.6-9 9.1-9 9.1z"/>',
  success: '<path d="M12 3l2.3 4.8 5.2.8-3.8 3.7.9 5.2L12 15l-4.6 2.5.9-5.2L4.5 8.6l5.2-.8z"/>',
  think: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9.5a2.8 2.8 0 0 1 5.4.9c0 1.8-2.6 2.3-2.6 3.6"/><circle cx="12" cy="17.2" r=".7" fill="currentColor"/>',
  walk: '<circle cx="13" cy="4.5" r="2"/><path d="M13 8.5v5l-3 6"/><path d="M10.5 11.5 15 14l2.5 5.5"/><path d="M9 12.5 7 15"/>',
  jump: '<path d="M12 19V5"/><polyline points="6 11 12 5 18 11"/>',
  work: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  sleep: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>',
  peek: '<line x1="20" y1="5" x2="20" y2="19"/><polyline points="11 8 15 12 11 16"/><line x1="4" y1="12" x2="15" y2="12"/>',
};
const SIDE_LEFT_KEYS = ['wave', 'talk', 'love', 'success', 'think'];
const SIDE_RIGHT_KEYS = ['walk', 'jump', 'work', 'sleep', 'peek'];

const XIAODOU_CSS = [
  '.xdp-root{position:fixed;inset:0;pointer-events:none;overflow:hidden;user-select:none;-webkit-user-select:none;}',
  '.xdp-root.xdp-contained{position:absolute;}',
  '.xdp-overlay{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:15;}',
  '.xdp-stage{position:absolute;left:0;top:0;width:0;height:0;visibility:hidden;will-change:transform;z-index:12;pointer-events:none;}',
  '.xdp-shade{width:226px;height:35px;position:absolute;left:-113px;top:-16px;pointer-events:none;background:radial-gradient(ellipse closest-side,rgba(6,0,16,.55),rgba(8,1,19,.24) 50%,transparent 100%);transform-origin:center;}',
  '.xdp-pet{position:absolute;top:-462px;left:-192px;width:384px;height:480px;will-change:transform;transform-origin:50% 96.25%;pointer-events:none;}',
  '.xdp-pose{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;opacity:1;}',
  '.xdp-hit{position:absolute;left:22%;width:56%;top:18%;height:79%;border:0;border-radius:46% 46% 24% 24%/20% 20% 12% 12%;background:none;appearance:none;-webkit-appearance:none;cursor:grab;padding:0;pointer-events:auto;touch-action:none;}',
  '.xdp-hit:focus{outline:none;}',
  '.xdp-hit:focus-visible{outline:2px solid rgba(168,85,247,.7);outline-offset:6px;}',
  '.xdp-root.xdp-dragging,.xdp-root.xdp-dragging .xdp-hit{cursor:grabbing;}',
  '.xdp-pet.xdp-peek .xdp-hit{inset:0;width:100%;height:100%;cursor:pointer;}',
  '.xdp-bar{position:absolute;left:50%;bottom:8px;transform:translateX(-50%) translateY(6px);display:flex;flex-wrap:wrap;justify-content:center;gap:4px;width:248px;padding:6px;border-radius:12px;border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary,#f5f3ff) 16%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-overlay,rgba(24,18,36,0.88)) 90%,transparent);box-shadow:0 6px 20px rgba(0,0,0,.28);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .16s ease,transform .16s ease,visibility 0s linear .16s;z-index:20;}',
  '.xdp-pet:hover .xdp-bar{opacity:1;visibility:visible;pointer-events:auto;transform:translateX(-50%) translateY(0);transition:opacity .16s ease,transform .16s ease,visibility 0s linear 0s;}',
  '.xdp-bar.xdp-bar-sides{inset:0;left:0;top:0;bottom:auto;width:100%;height:100%;transform:none;display:block;padding:0;border:0;border-radius:0;background:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none;}',
  '.xdp-pet:hover .xdp-bar.xdp-bar-sides{transform:none;pointer-events:none;}',
  '.xdp-side-col{position:absolute;top:84px;display:flex;flex-direction:column;gap:10px;pointer-events:none;}',
  '.xdp-pet:hover .xdp-bar.xdp-bar-sides .xdp-side-col{pointer-events:auto;}',
  '.xdp-side-left{left:12px;padding-right:34px;align-items:flex-start;}',
  '.xdp-side-right{right:12px;padding-left:34px;align-items:flex-end;}',
  '.xdp-icon-btn{appearance:none;-webkit-appearance:none;box-sizing:border-box;min-width:0;min-height:0;position:relative;display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;padding:0;border-radius:50%!important;corner-shape:round!important;cursor:pointer;border:1px solid rgba(255,255,255,.16);background:rgba(32,34,40,.90);color:#e8eaed;box-shadow:0 4px 14px rgba(0,0,0,.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transform:translateX(var(--arc-x,0px));transition:transform .16s cubic-bezier(.2,0,0,1),background .14s ease,border-color .14s ease,color .14s ease,box-shadow .16s ease;}',
  '.xdp-icon-btn svg{width:24px;height:24px;pointer-events:none;flex-shrink:0;}',
  '.xdp-side-left .xdp-icon-btn:nth-child(1),.xdp-side-left .xdp-icon-btn:nth-child(5){--arc-x:12px;}',
  '.xdp-side-left .xdp-icon-btn:nth-child(2),.xdp-side-left .xdp-icon-btn:nth-child(4){--arc-x:3px;}',
  '.xdp-side-right .xdp-icon-btn:nth-child(1),.xdp-side-right .xdp-icon-btn:nth-child(5){--arc-x:-12px;}',
  '.xdp-side-right .xdp-icon-btn:nth-child(2),.xdp-side-right .xdp-icon-btn:nth-child(4){--arc-x:-3px;}',
  '.xdp-icon-btn:hover{transform:translateX(var(--arc-x,0px)) scale(1.1);border-color:rgba(255,255,255,.30);background:rgba(54,58,66,.96);color:#ffffff;}',
  '.xdp-icon-btn:focus-visible{outline:3px solid #60a5fa;outline-offset:3px;}',
  '.xdp-icon-btn[aria-pressed=true]{background:#2563eb;border-color:#60a5fa;color:#ffffff;}',
  '.xdp-icon-btn[aria-pressed=true]:hover{background:#1d4ed8;border-color:#93c5fd;color:#ffffff;}',
  '.xdp-icon-btn[data-tip]::after{content:attr(data-tip);position:absolute;top:50%;transform:translateY(-50%) scale(.96);padding:6px 12px;border-radius:999px;white-space:nowrap;pointer-events:none;opacity:0;font:500 18px/1.2 -apple-system,BlinkMacSystemFont,"Google Sans","PingFang SC","Microsoft YaHei",sans-serif;background:rgba(24,26,30,.96);color:#f1f3f4;border:1px solid rgba(255,255,255,.16);box-shadow:0 4px 14px rgba(0,0,0,.38);transition:opacity .12s ease,transform .12s ease;}',
  '.xdp-side-left .xdp-icon-btn[data-tip]::after{right:calc(100% + 12px);}',
  '.xdp-side-right .xdp-icon-btn[data-tip]::after{left:calc(100% + 12px);}',
  '.xdp-icon-btn:hover::after,.xdp-icon-btn:focus-visible::after{opacity:1;transform:translateY(-50%) scale(1);}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn{border-color:#dadce0;background:rgba(255,255,255,.96);color:#5f6368;box-shadow:0 2px 8px rgba(60,64,67,.16),0 6px 16px rgba(60,64,67,.08);}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn:hover{background:#f1f3f4;border-color:#bdc1c6;color:#202124;}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn:focus-visible{outline-color:#1a73e8;}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn[aria-pressed=true]{background:#1a73e8;border-color:#1a73e8;color:#ffffff;}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn[aria-pressed=true]:hover{background:#1765cc;border-color:#1765cc;color:#ffffff;}',
  '.xdp-root.xdp-theme-light .xdp-icon-btn[data-tip]::after{background:#ffffff;color:#202124;border-color:#dadce0;box-shadow:0 2px 10px rgba(60,64,67,.16);}',
  '.xdp-root.xdp-dragging .xdp-bar,.xdp-root.xdp-dragging .xdp-side-col,.xdp-pet.xdp-peek .xdp-bar,.xdp-pet.xdp-peek .xdp-side-col,.xdp-bar.xdp-bar-hidden,.xdp-bar.xdp-bar-hidden .xdp-side-col{opacity:0!important;visibility:hidden!important;pointer-events:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}',
  '.xdp-bar.xdp-bar-hidden{display:none!important;}',
  '.xdp-btn{appearance:none;-webkit-appearance:none;border:1px solid color-mix(in srgb,var(--dsw-alias-label-primary,#f5f3ff) 16%,transparent);border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2,rgba(43,31,64,0.85)) 92%,transparent);color:var(--dsw-alias-label-primary,#f5f3ff);font:500 11px/1.2 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC","Microsoft YaHei",sans-serif;padding:4px 8px;cursor:pointer;white-space:nowrap;transition:background .12s ease,border-color .12s ease,color .12s ease;}',
  '.xdp-btn:hover{border-color:rgba(192,132,252,.65);background:rgba(139,92,246,.32);color:#fff;}',
  '.xdp-btn[aria-pressed=true]{background:linear-gradient(135deg,#8b5cf6 0%,#db2777 100%);border-color:rgba(245,208,254,.78);color:#fff;}',
].join('\n');

const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
const ease = (x) => x * x * (3 - 2 * x);
const rad = Math.PI / 180;

function ensureStyleInjected() {
  if (typeof document === 'undefined') return null;
  const existing = document.querySelector('style[data-xiaodou-pet-style="1"]');
  if (existing) return existing;
  const style = document.createElement('style');
  style.setAttribute('data-xiaodou-pet-style', '1');
  style.textContent = XIAODOU_CSS;
  (document.head || document.documentElement || document.body).appendChild(style);
  return style;
}

function resolveLang(langOpt) {
  if (langOpt === 'zh' || langOpt === 'en') return langOpt;
  if (typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '')) return 'zh';
  return 'en';
}

function b64ToBytes(b64) {
  if (!b64) return new Uint8Array(0);
  if (typeof atob === 'function') {
    const bin = atob(b64);
    const len = bin.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }
  return new Uint8Array(0);
}

function findVisibleTargetRect(selector) {
  if (!selector || typeof document === 'undefined') return null;
  let nodes;
  try {
    nodes = document.querySelectorAll(selector);
  } catch (_) {
    return null;
  }
  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i];
    if (!el || typeof el.getBoundingClientRect !== 'function') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 80 || rect.height < 20) continue;
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const st = window.getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
    }
    return rect;
  }
  return null;
}

function drawRoundedRect(context, rx, ry, rw, rh, r) {
  const rr = Math.min(r, rw / 2, rh / 2);
  context.beginPath();
  context.moveTo(rx + rr, ry);
  context.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
  context.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
  context.arcTo(rx, ry + rh, rx, ry, rr);
  context.arcTo(rx, ry, rx + rw, ry, rr);
  context.closePath();
}

function makeSurface() {
  const c = document.createElement('canvas');
  c.width = STAGE_W;
  c.height = STAGE_H;
  return c;
}

function loseWebGLContext(gl, canvas) {
  if (gl) {
    try {
      const ext = gl.getExtension && gl.getExtension('WEBGL_lose_context');
      if (ext && typeof ext.loseContext === 'function') ext.loseContext();
    } catch (_) {}
  }
  if (canvas) {
    canvas.width = 0;
    canvas.height = 0;
  }
}

function seekAsync(vid, tSec) {
  return new Promise((resolve) => {
    let done = false;
    function fin() {
      if (done) return;
      done = true;
      vid.removeEventListener('seeked', fin);
      resolve();
    }
    vid.addEventListener('seeked', fin);
    try {
      vid.currentTime = tSec;
    } catch (_) {
      fin();
    }
    setTimeout(fin, 400);
  });
}

function makeGaze(rig) {
  const surface = document.createElement('canvas');
  surface.width = STAGE_W;
  surface.height = STAGE_H;
  const opts = { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false, depth: false };
  const gl = surface.getContext ? surface.getContext('webgl', opts) : null;
  if (!gl) return null;

  const program = gl.createProgram();
  const textures = [];
  const maps = new WeakMap();
  let vBuf = null;
  let iBuf = null;

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }

  compileShader(gl.VERTEX_SHADER, [
    'precision highp float;',
    'attribute vec2 pt;',
    'uniform vec2 face, radius, hinge, rotation;',
    'uniform float layer, depth;',
    'varying vec2 pixel;',
    'void main(){',
    '  vec2 delta = pt - hinge;',
    '  vec2 q = (pt - face) / radius;',
    '  float turn = rotation.x, nod = rotation.y;',
    '  float soft = 1.0 - smoothstep(hinge.y - 20.0, hinge.y + 21.0, pt.y);',
    '  float z = mix(-10.0, depth * (0.105 + 0.59 * (1.0 - smoothstep(0.03, 1.03, dot(q, q)))), layer);',
    '  float sx = sin(turn), sy = sin(nod);',
    '  vec2 tilt = vec2((342.0 - pt.y) * sin(turn * 0.135) + 20.0 * sx, delta.x * sin(turn * 0.115) + 23.0 * sy);',
    '  vec2 projection = vec2(delta.x * (cos(turn) - 1.0) + sx * z, delta.y * (cos(nod) - 1.0) + sy * z);',
    '  vec2 moved = pt + soft * projection + tilt * (1.0 - smoothstep(240.0, 348.0, pt.y));',
    '  gl_Position = vec4(moved / vec2(192.0, -240.0) + vec2(-1.0, 1.0), 0.0, 1.0);',
    '  pixel = pt;',
    '}',
  ].join('\n'));

  compileShader(gl.FRAGMENT_SHADER, [
    'precision highp float;',
    'varying vec2 pixel;',
    'uniform sampler2D art, eyes;',
    'uniform vec2 aim, eyePosition;',
    'uniform float isBody, eyeVisible, blink;',
    'vec4 eyePart(vec2 v, float row){',
    '  vec2 uv = v / vec2(104.0, 36.0);',
    '  if (min(uv.x, uv.y) < 0.0 || max(uv.x, uv.y) >= 1.0) return vec4(0.0);',
    '  return texture2D(eyes, vec2(uv.x, (row + uv.y) * 0.25));',
    '}',
    'void main(){',
    '  vec4 rgba = texture2D(art, pixel / vec2(384.0, 480.0));',
    '  if (isBody > 0.5 && abs(pixel.x - 198.0) < 60.0 && abs(pixel.y - 195.0) < 24.0) {',
    '    vec2 e = pixel - eyePosition;',
    '    if (eyeVisible > 0.001) {',
    '      vec4 whites = eyePart(e, 0.0);',
    '      vec4 iris = eyePart(e - aim, 1.0);',
    '      vec4 glint = eyePart(e - aim * vec2(0.65, 0.60), 2.0);',
    '      float apA = whites.a;',
    '      float iA = iris.a * apA;',
    '      float gA = glint.a * apA;',
    '      vec3 iPm = iris.rgb * apA;',
    '      vec3 gPm = glint.rgb * apA;',
    '      vec3 looking = gPm + (1.0 - gA) * (iPm + whites.rgb * (1.0 - iA));',
    '      float lookA = clamp(gA + (1.0 - gA) * (iA + apA * (1.0 - iA)), 0.0, 1.0);',
    '      float dynVis = eyeVisible * smoothstep(0.18, 1.85, length(aim));',
    '      rgba.rgb = rgba.rgb * (1.0 - lookA * dynVis) + looking * dynVis;',
    '    }',
    '    if (blink > 0.002) {',
    '      float shiftY = (1.0 - blink) * 8.0;',
    '      vec4 lid = eyePart(e + vec2(0.0, shiftY), 3.0);',
    '      float uvY = clamp(e.y / 36.0, 0.0, 1.0);',
    '      float cutY = 0.16 + 1.04 * blink;',
    '      float curtain = (1.0 - smoothstep(cutY - 0.10, cutY + 0.05, uvY)) * smoothstep(0.0, 0.12, blink);',
    '      rgba.rgb = rgba.rgb * (1.0 - lid.a * curtain) + lid.rgb * curtain;',
    '    }',
    '  }',
    '  gl_FragColor = rgba;',
    '}',
  ].join('\n'));

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);

  const vertex = [];
  const index = [];
  for (let j = 0; j <= 80; j++) {
    for (let i = 0; i <= 64; i++) {
      const a = 65 * j + i;
      vertex.push(6 * i, 6 * j);
      if (i < 64 && j < 80) index.push(a, a + 1, a + 65, a + 65, a + 1, a + 66);
    }
  }
  const attr = gl.getAttribLocation(program, 'pt');
  vBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertex), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

  iBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);

  const uNames = ['face', 'radius', 'hinge', 'rotation', 'depth', 'layer', 'art', 'eyes', 'aim', 'eyePosition', 'isBody', 'eyeVisible', 'blink'];
  const u = {};
  for (let ui = 0; ui < uNames.length; ui++) u[uNames[ui]] = gl.getUniformLocation(program, uNames[ui]);

  gl.uniform1i(u.art, 0);
  gl.uniform1i(u.eyes, 1);
  gl.uniform2f(u.face, rig.center.x, rig.center.y);
  gl.uniform2f(u.radius, rig.radius.x, rig.radius.y);
  gl.uniform2f(u.hinge, rig.pivot.x, rig.pivot.y);
  gl.uniform1f(u.depth, rig.depth);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  function bind(img, unit) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    if (!maps.has(img)) {
      const texture = gl.createTexture();
      maps.set(img, texture);
      textures.push(texture);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    } else {
      gl.bindTexture(gl.TEXTURE_2D, maps.get(img));
    }
  }

  function render(bodyImg, hairImg, eyesImg, rotX, rotY, eyeX, eyeY, eyeVis, blinkAmt) {
    if (gl.isContextLost()) return null;
    gl.viewport(0, 0, STAGE_W, STAGE_H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.rotation, rotX, rotY);
    bind(eyesImg, 1);

    bind(hairImg, 0);
    gl.uniform1f(u.layer, 0.0);
    gl.uniform1f(u.isBody, 0.0);
    gl.uniform1f(u.blink, 0.0);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);

    bind(bodyImg, 0);
    gl.uniform1f(u.layer, 1.0);
    gl.uniform1f(u.isBody, 1.0);
    gl.uniform2f(u.eyePosition, rig.eyePos.x, rig.eyePos.y);
    gl.uniform2f(u.aim, eyeX, eyeY);
    gl.uniform1f(u.eyeVisible, eyeVis);
    gl.uniform1f(u.blink, blinkAmt || 0.0);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    return surface;
  }

  render.dispose = function () {
    try {
      for (let i = 0; i < textures.length; i++) gl.deleteTexture(textures[i]);
      if (vBuf) gl.deleteBuffer(vBuf);
      if (iBuf) gl.deleteBuffer(iBuf);
      if (program) gl.deleteProgram(program);
    } catch (_) {}
    loseWebGLContext(gl, surface);
  };

  return render;
}

function makeSbsMerger(framesMeta, storeTrimmedFrameCanvas) {
  const cv = document.createElement('canvas');
  cv.width = STAGE_W;
  cv.height = STAGE_H;
  const gl = cv.getContext ? cv.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    preserveDrawingBuffer: false,
  }) : null;

  if (!gl) {
    const tmp = document.createElement('canvas');
    tmp.width = STAGE_W * 2;
    tmp.height = STAGE_H;
    const tctx = tmp.getContext ? tmp.getContext('2d', { willReadFrequently: true }) : null;
    const tmpCrop = document.createElement('canvas');
    const cctx = tmpCrop.getContext ? tmpCrop.getContext('2d') : null;
    const fn2d = function (source, fid) {
      const m = framesMeta[fid];
      if (!m || !tctx || !cctx) return;
      const origW = m[3], origH = m[4], dx = m[5], dy = m[6];
      tctx.drawImage(source, 0, 0, STAGE_W * 2, STAGE_H);
      const rgbD = tctx.getImageData(dx, dy, origW, origH);
      const alpD = tctx.getImageData(STAGE_W + dx, dy, origW, origH);
      const rd = rgbD.data, ad = alpD.data;
      for (let k = 0, n = rd.length; k < n; k += 4) {
        let a = ad[k + 1];
        if (a <= 2) {
          rd[k] = 0; rd[k + 1] = 0; rd[k + 2] = 0; rd[k + 3] = 0;
        } else {
          if (a >= 253) a = 255;
          const inv = 255 / a;
          rd[k] = Math.min(255, Math.round(rd[k] * inv));
          rd[k + 1] = Math.min(255, Math.round(rd[k + 1] * inv));
          rd[k + 2] = Math.min(255, Math.round(rd[k + 2] * inv));
          rd[k + 3] = a;
        }
      }
      tmpCrop.width = origW;
      tmpCrop.height = origH;
      cctx.putImageData(rgbD, 0, 0);
      storeTrimmedFrameCanvas(fid, tmpCrop, 0, 0);
    };
    fn2d.dispose = function () {
      tmp.width = 0; tmp.height = 0;
      tmpCrop.width = 0; tmpCrop.height = 0;
      cv.width = 0; cv.height = 0;
    };
    return fn2d;
  }

  const prog = gl.createProgram();
  function addSh(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
    gl.deleteShader(s);
  }
  addSh(gl.VERTEX_SHADER, [
    'attribute vec2 aPos;',
    'varying vec2 vUv;',
    'void main(){',
    '  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);',
    '  gl_Position = vec4(aPos, 0.0, 1.0);',
    '}',
  ].join('\n'));
  addSh(gl.FRAGMENT_SHADER, [
    'precision mediump float;',
    'varying vec2 vUv;',
    'uniform sampler2D uTex;',
    'void main(){',
    '  float a = texture2D(uTex, vec2(0.5 + vUv.x * 0.5, vUv.y)).g;',
    '  if (a < 0.01) { gl_FragColor = vec4(0.0); return; }',
    '  if (a > 0.992) a = 1.0;',
    '  vec3 rgb = texture2D(uTex, vec2(vUv.x * 0.5, vUv.y)).rgb;',
    '  gl_FragColor = vec4(min(rgb, vec3(a)), a);',
    '}',
  ].join('\n'));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const qBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  function merge(source, fid) {
    const m = framesMeta[fid];
    if (!m || gl.isContextLost()) return;
    gl.viewport(0, 0, STAGE_W, STAGE_H);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    storeTrimmedFrameCanvas(fid, cv, m[5], m[6]);
  }

  merge.dispose = function () {
    try {
      gl.deleteTexture(tex);
      gl.deleteBuffer(qBuf);
      gl.deleteProgram(prog);
    } catch (_) {}
    loseWebGLContext(gl, cv);
  };

  return merge;
}

function buildXiaodouClips(HD_MAPS) {
  const rawWork = Array.isArray(HD_MAPS.work) ? HD_MAPS.work : [];
  const workIntroRaw = rawWork.slice(0, 129);
  const workLoopRaw = rawWork.slice(129);
  const workIntro = workIntroRaw.filter((fid, i) => i === 0 || fid !== workIntroRaw[i - 1]);
  const workLoop = workLoopRaw.filter((fid, i) => i === 0 || fid !== workLoopRaw[i - 1]);
  const workFrames = workIntro.concat(workLoop);
  return {
    'idle':         { frames: HD_MAPS.idle,     baseFps: 24.0, loop: true,  mirror: false, gaze: true, zh: '待机', en: 'Idle' },
    'wave':         { frames: HD_MAPS.wave,     baseFps: 39.0, loop: false, mirror: false, zh: '挥手', en: 'Wave' },
    'turn-right':   { frames: HD_MAPS.turn,     baseFps: 48.0, loop: false, mirror: false, zh: '散步', en: 'Walk' },
    'turn-left':    { frames: HD_MAPS.turn,     baseFps: 48.0, loop: false, mirror: true,  zh: '散步', en: 'Walk' },
    'return-right': { frames: HD_MAPS['return'],baseFps: 48.0, loop: false, mirror: false, zh: '散步', en: 'Walk' },
    'return-left':  { frames: HD_MAPS['return'],baseFps: 48.0, loop: false, mirror: true,  zh: '散步', en: 'Walk' },
    'walk-right':   { frames: HD_MAPS.walk,     baseFps: 35.0, loop: true,  loopStart: 39, mirror: false, zh: '散步', en: 'Walk' },
    'walk-left':    { frames: HD_MAPS.walk,     baseFps: 35.0, loop: true,  loopStart: 39, mirror: true,  zh: '散步', en: 'Walk' },
    'jump':         { frames: HD_MAPS.jump,     baseFps: 64.0, loop: false, mirror: false, zh: '跳跃', en: 'Jump' },
    'lift':         { frames: HD_MAPS.lift,     baseFps: 45.0, loop: false, mirror: false, zh: '拎起', en: 'Lift' },
    'held':         { frames: HD_MAPS.held,     baseFps: 33.0, loop: true,  mirror: false, zh: '悬空', en: 'Held' },
    'fall':         { frames: HD_MAPS.fall,     baseFps: 26.0, loop: false, mirror: false, zh: '下落', en: 'Fall' },
    'land':         { frames: HD_MAPS.land,     baseFps: 28.0, loop: false, mirror: false, zh: '落地', en: 'Land' },
    'think':        { frames: HD_MAPS.think,    baseFps: 36.5, loop: false, mirror: false, zh: '思考', en: 'Think' },
    'talk':         { frames: HD_MAPS.talk,     baseFps: 37.5, loop: false, mirror: false, zh: '说话', en: 'Talk' },
    'love':         { frames: HD_MAPS.love,     baseFps: 35.5, loop: false, mirror: false, zh: '比心', en: 'Love' },
    'success':      { frames: HD_MAPS.success,  baseFps: 56.0, loop: false, mirror: false, zh: '欢呼', en: 'Cheer' },
    'peek-left':    { frames: HD_MAPS.peek,     baseFps: 18.0, loop: true,  mirror: false, zh: '贴边', en: 'Peek' },
    'peek-right':   { frames: HD_MAPS.peek,     baseFps: 18.0, loop: true,  mirror: true,  zh: '贴边', en: 'Peek' },
    'work':         { frames: workFrames,       introFps: 44.0, baseFps: 23.0, loop: true, loopStart: workIntro.length, mirror: false, zh: '办公', en: 'Work' },
    'work-out':     { frames: HD_MAPS.work_out, baseFps: 40.0, loop: false, mirror: false, zh: '收工', en: 'Finish' },
    'sleep':        { frames: HD_MAPS.sleep,    introFps: 32.0, baseFps: 24.0, loop: true, loopStart: 88, mirror: false, zh: '睡觉', en: 'Sleep' },
    'wake':         { frames: HD_MAPS.wake,     baseFps: 45.0, loop: false, mirror: false, zh: '苏醒', en: 'Wake' },
  };
}

function createXiaodouPetModule(EMBEDDED) {
  const FRAMES_META = EMBEDDED.framesMeta;
  const HD_MAPS = EMBEDDED.maps;
  const MP4_CODEC = EMBEDDED.codec;
  const MP4_AVCC_B64 = EMBEDDED.avccB64;
  const MP4_PACKETS = EMBEDDED.packets;
  const JUMP_TAKEOFF_IDX = 34;
  const JUMP_APEX_IDX = EMBEDDED.jumpApexIdx || 46;
  const JUMP_TOUCH_IDX = EMBEDDED.jumpTouchIdx || 62;
  const XIAODOU_CLIPS = Object.keys(buildXiaodouClips(HD_MAPS));

  const GOP_STARTS = [];
  const GOP_ENDS = [];
  const PACKET_GOP_ID = new Int16Array(MP4_PACKETS.length);
  for (let piG = 0; piG < MP4_PACKETS.length; piG++) {
    if (MP4_PACKETS[piG][2] === 1 || GOP_STARTS.length === 0) {
      if (GOP_STARTS.length > 0) GOP_ENDS.push(piG - 1);
      GOP_STARTS.push(piG);
    }
    PACKET_GOP_ID[piG] = GOP_STARTS.length - 1;
  }
  if (GOP_STARTS.length > 0) GOP_ENDS.push(MP4_PACKETS.length - 1);

  class XiaodouPet {
    constructor(options = {}) {
      this.options = Object.assign({
        container: null,
        scale: 0.62,
        groundMode: 'bottom',
        bottomOffset: 8,
        initialX: 'right',
        zIndex: 2147483000,
        sound: false,
        autoRoam: true,
        reducedMotion: false,
        showHoverBar: true,
        hoverBarLayout: 'bottom',
        lang: 'auto',
        keyboardControls: false,
        dockTargetSelector: null,
        edgeSnap: true,
        gazeRadius: 420,
        agentOrganic: true,
        agentRandom: null,
        theme: 'dark',
        onStateChange: null,
      }, options || {});

      this.mounted = false;
      this.destroyed = false;
      this.mp4Bytes = null;
      this.fallbackVidBlobUrl = null;
      this.fallbackVid = null;
      this.fallbackVidPromise = null;
      this.sharedDecoder = null;
      this.webCodecsSupported = null;
      this.audioCtx = null;
      this.animFrameId = 0;
      this.holdLovePrewarmTimer = 0;
      this.perchSyncTimer = 0;
      this.lastComboReactionAt = 0;
      this.lastAgentBubbleAt = 0;
      this.lastAgentBubbleText = '';
      this.lastAgentBubblePhase = '';
      this.agentState = 'idle';
      this._agentDebounceTimer = 0;
      this._agentHoldTimer = 0;
      this._agentPoseLockedUntil = 0;
      this._pendingAgentUpdate = null;
      this._agentCooldowns = { thinking: -1e9, working: -1e9, streaming: -1e9, success: -1e9, error: -1e9, retry: -1e9, workEnded: -1e9, anyPose: -1e9 };
      this._agentReactedThisTurn = false;
      this.previewIdx = 0;
      this.perched = false;
      this.perchOffsetX = null;
      this.CLIPS = buildXiaodouClips(HD_MAPS);
      this._bound = {};
      this._barButtons = new Map();
      this._barLayoutRendered = null;
    }

    _emitState() {
      if (typeof this.options.onStateChange === 'function') {
        try {
          this.options.onStateChange(this.getState());
        } catch (_) {}
      }
    }

    getState() {
      const s = this._rt;
      return {
        mounted: this.mounted,
        ready: !!(s && s.hasPaint),
        bootCoreReady: !!(s && s.bootCoreReady),
        active: s ? s.active : 'idle',
        docked: s ? s.docked : '',
        perched: this.perched,
        agentState: this.agentState || 'idle',
        dragging: !!(s && s.dragging),
        dockPreviewEdge: s ? (s.dockPreviewEdge || '') : '',
        perchPreview: !!(s && s.perchPreview),
        x: s ? Math.round(s.x) : 0,
        y: s ? Math.round(s.y) : 0,
        scale: s ? Number(s.scale.toFixed(3)) : Number(this.options.scale || 0.62),
        vramMb: s ? Number(s.currentTotalVramMb().toFixed(1)) : 0,
        webCodecsSupported: this.webCodecsSupported,
      };
    }

    mount() {
      if (this.destroyed || this.mounted) return this;
      if (typeof document === 'undefined' || typeof window === 'undefined') return this;

      ensureStyleInjected();
      const hostContainer = this.options.container || document.body;
      if (!hostContainer) return this;

      const isContained = hostContainer !== document.body && hostContainer !== document.documentElement;
      const root = document.createElement('div');
      root.className = 'xdp-root' + (isContained ? ' xdp-contained' : '') + (this.options.theme === 'light' ? ' xdp-theme-light' : '');
      root.style.zIndex = String(this.options.zIndex ?? 2147483000);
      root.setAttribute('aria-label', 'Xiaodou Desktop Pet');

      const overlayCanvas = document.createElement('canvas');
      overlayCanvas.className = 'xdp-overlay';

      const stage = document.createElement('div');
      stage.className = 'xdp-stage';

      const shade = document.createElement('div');
      shade.className = 'xdp-shade';

      const petEl = document.createElement('div');
      petEl.className = 'xdp-pet';
      petEl.dataset.pose = 'idle';

      const poseCanvas = document.createElement('canvas');
      poseCanvas.className = 'xdp-pose';
      poseCanvas.width = STAGE_W;
      poseCanvas.height = STAGE_H;

      const hit = document.createElement('button');
      hit.type = 'button';
      hit.className = 'xdp-hit';
      hit.setAttribute('aria-label', 'Xiaodou');

      const bar = document.createElement('div');
      bar.className = 'xdp-bar' + (this.options.showHoverBar ? '' : ' xdp-bar-hidden');
      bar.setAttribute('role', 'toolbar');

      petEl.appendChild(poseCanvas);
      petEl.appendChild(hit);
      petEl.appendChild(bar);
      stage.appendChild(shade);
      stage.appendChild(petEl);
      root.appendChild(overlayCanvas);
      root.appendChild(stage);
      hostContainer.appendChild(root);

      const loadImg = (uri) => {
        const img = typeof Image === 'function' ? new Image() : document.createElement('img');
        img.src = uri;
        return img;
      };
      const stillImg = loadImg(EMBEDDED.stillUri);
      const backHairImg = loadImg(EMBEDDED.backHairUri);
      const eyesImg = loadImg(EMBEDDED.eyesUri);

      this.dom = { root, overlayCanvas, stage, shade, petEl, poseCanvas, hit, bar, stillImg, backHairImg, eyesImg, hostContainer };
      this._initRuntime();
      this._buildActionBar();
      this._bindEvents();
      this.mounted = true;

      this._rt.layout(true);
      this._rt.decodeRetinaStream();
      this._rt.startLoop();
      this._emitState();
      return this;
    }

    _buildActionBar() {
      if (!this.dom) return;
      const bar = this.dom.bar;
      bar.innerHTML = '';
      this._barButtons.clear();
      const layoutMode = this.options.hoverBarLayout === 'sides' ? 'sides' : 'bottom';
      this._barLayoutRendered = layoutMode;
      bar.classList.toggle('xdp-bar-sides', layoutMode === 'sides');
      const lang = resolveLang(this.options.lang);

      const actionMetaMap = new Map();
      for (let ai = 0; ai < BAR_ACTIONS.length; ai++) actionMetaMap.set(BAR_ACTIONS[ai].key, BAR_ACTIONS[ai]);

      const makeBtn = (item, isSide) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isSide ? 'xdp-icon-btn' : 'xdp-btn';
        btn.dataset.action = item.key;
        btn.setAttribute('aria-pressed', 'false');
        const label = item[lang] || item.en;
        if (isSide) {
          btn.setAttribute('aria-label', label);
          btn.setAttribute('data-tip', label);
          const markup = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (SIDE_ACTION_ICONS[item.key] || '') + '</svg>';
          btn.innerHTML = markup;
        } else {
          btn.textContent = label;
        }
        btn.addEventListener('pointerenter', () => {
          if (this._rt) this._rt.prewarmClipHover(item.key);
        });
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof btn.blur === 'function') btn.blur();
          if (item.key === 'talk') this.say();
          else this.play(item.key);
        });
        this._barButtons.set(item.key, btn);
        return btn;
      };

      if (layoutMode === 'sides') {
        const leftCol = document.createElement('div');
        leftCol.className = 'xdp-side-col xdp-side-left';
        for (let li = 0; li < SIDE_LEFT_KEYS.length; li++) {
          const item = actionMetaMap.get(SIDE_LEFT_KEYS[li]);
          if (item) leftCol.appendChild(makeBtn(item, true));
        }
        const rightCol = document.createElement('div');
        rightCol.className = 'xdp-side-col xdp-side-right';
        for (let ri = 0; ri < SIDE_RIGHT_KEYS.length; ri++) {
          const item = actionMetaMap.get(SIDE_RIGHT_KEYS[ri]);
          if (item) rightCol.appendChild(makeBtn(item, true));
        }
        bar.appendChild(leftCol);
        bar.appendChild(rightCol);
      } else {
        for (let i = 0; i < BAR_ACTIONS.length; i++) {
          bar.appendChild(makeBtn(BAR_ACTIONS[i], false));
        }
      }
      this._syncBarLabels();
    }

    _syncBarLabels() {
      if (!this.dom || !this._rt) return;
      const layoutMode = this.options.hoverBarLayout === 'sides' ? 'sides' : 'bottom';
      if (this._barLayoutRendered !== layoutMode) {
        this._buildActionBar();
        return;
      }
      const lang = resolveLang(this.options.lang);
      this.dom.root.classList.toggle('xdp-theme-light', this.options.theme === 'light');
      this.dom.bar.classList.toggle('xdp-bar-hidden', !this.options.showHoverBar);
      let mapped = this._rt.pendingAction ? this._rt.pendingAction.key : this._rt.active;
      if (mapped.indexOf('walk-') === 0 || mapped.indexOf('turn-') === 0 || mapped.indexOf('return-') === 0) mapped = 'walk';
      if (mapped === 'wake') mapped = 'sleep';
      if (mapped === 'work-out') mapped = 'work';
      if (mapped.indexOf('peek-') === 0) mapped = 'peek';
      const isSide = layoutMode === 'sides';
      for (let i = 0; i < BAR_ACTIONS.length; i++) {
        const item = BAR_ACTIONS[i];
        const btn = this._barButtons.get(item.key);
        if (!btn) continue;
        const label = item[lang] || item.en;
        if (isSide) {
          btn.setAttribute('aria-label', label);
          btn.setAttribute('data-tip', label);
        } else {
          btn.textContent = label;
        }
        btn.setAttribute('aria-pressed', mapped === item.key ? 'true' : 'false');
      }
    }

    _ensureAudio() {
      if (!this.options.sound) return null;
      if (!this.audioCtx) {
        const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
        if (AC) {
          try { this.audioCtx = new AC(); } catch (_) { this.audioCtx = null; }
        }
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    }

    _playSfx(kind) {
      const ac = this._ensureAudio();
      if (!ac) return;
      const now = ac.currentTime;
      try {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.connect(g);
        g.connect(ac.destination);
        if (kind === 'pop') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(380, now);
          osc.frequency.exponentialRampToValueAtTime(760, now + 0.10);
          g.gain.setValueAtTime(0.10, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.start(now); osc.stop(now + 0.13);
        } else if (kind === 'bounce') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(185, now);
          osc.frequency.exponentialRampToValueAtTime(118, now + 0.11);
          g.gain.setValueAtTime(0.085, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.start(now); osc.stop(now + 0.13);
        } else if (kind === 'launch') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(250, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.20);
          g.gain.setValueAtTime(0.11, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          osc.start(now); osc.stop(now + 0.23);
        } else if (kind === 'heart') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.07);
          osc.frequency.setValueAtTime(783.99, now + 0.14);
          g.gain.setValueAtTime(0.10, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.start(now); osc.stop(now + 0.26);
        }
      } catch (_) {}
    }

    _initRuntime() {
      const self = this;
      const { root, overlayCanvas, stage, shade, petEl, poseCanvas, stillImg, backHairImg, eyesImg } = this.dom;
      const poseCtx = poseCanvas.getContext ? poseCanvas.getContext('2d', { alpha: true }) : null;
      const oCtx = overlayCanvas.getContext ? overlayCanvas.getContext('2d') : null;

      const SLAB_W = 2048, SLAB_H = 2048;
      const SLAB_CELL_W = 341, SLAB_CELL_H = 512;
      const SLAB_COLS = 6, SLAB_ROWS = 4, SLAB_SLOTS_PER_PAGE = 24;
      const MAX_SLAB_PAGES = 7;
      const IDLE_KEEP_PAGES = 3;
      const FIXED_OVERHEAD_MB = 16.00;
      const FALL_ACCEL = 1120;
      const EDGE_SNAP_PX = 64;

      const slabPages = new Array(MAX_SLAB_PAGES);
      const slabCtxs = new Array(MAX_SLAB_PAGES);
      const slabSlotOwner = new Int32Array(MAX_SLAB_PAGES * SLAB_SLOTS_PER_PAGE);
      for (let ssi = 0; ssi < slabSlotOwner.length; ssi++) slabSlotOwner[ssi] = -1;

      const frameSlot = new Int16Array(FRAMES_META.length);
      const frameSpan = new Uint8Array(FRAMES_META.length);
      for (let fsi = 0; fsi < FRAMES_META.length; fsi++) frameSlot[fsi] = -1;

      const frameReady = new Uint8Array(FRAMES_META.length);
      const framePinned = new Uint8Array(FRAMES_META.length);
      const frameLastTouch = new Float64Array(FRAMES_META.length);
      const frameProtectUntil = new Float64Array(FRAMES_META.length);
      const globalWantMask = new Uint8Array(FRAMES_META.length);

      let lruClock = 1;
      let allocatedSlabPages = 0;

      const softLayer = makeSurface();
      const nowImage = makeSurface();
      const previous = makeSurface();
      const frameScratch = makeSurface();
      const gazeCache = makeSurface();
      const lastValidFrame = makeSurface();

      const ink = nowImage.getContext ? nowImage.getContext('2d') : null;
      const fromCtx = previous.getContext ? previous.getContext('2d') : null;
      const scratchCtx = frameScratch.getContext ? frameScratch.getContext('2d') : null;
      const gazeCacheCtx = gazeCache.getContext ? gazeCache.getContext('2d') : null;
      const lastValidCtx = lastValidFrame.getContext ? lastValidFrame.getContext('2d') : null;
      const softCtx = softLayer.getContext ? softLayer.getContext('2d') : null;

      if (poseCtx) { poseCtx.imageSmoothingEnabled = true; poseCtx.imageSmoothingQuality = 'high'; }
      if (ink) { ink.imageSmoothingEnabled = true; ink.imageSmoothingQuality = 'high'; }

      const CLIPS = self.CLIPS;
      const rt = {
        bootCoreReady: false,
        pendingAction: null,
        active: 'idle',
        docked: '',
        hasPaint: false,
        x: 0,
        y: 0,
        vy: 0,
        scale: 1,
        baseScale: 1,
        width: 800,
        height: 600,
        ground: 580,
        clock: 0,
        time: 0,
        rate: 1,
        blend: 0,
        transition: 0,
        dirty: true,
        lastPaintKey: '',
        rest: 0,
        quiet: 0,
        restIndex: 0,
        wakeNext: null,
        deskNext: null,
        manualSleep: false,
        destination: 0,
        side: 'right',
        walkStart: 0,
        walkPrevTravelled: 0,
        walkingTo: 0,
        perchRectLeft: 0,
        agentActive: false,
        press: null,
        dragging: false,
        dockSlide: 1.0,
        dockPreviewEdge: '',
        dockDragSlide: false,
        perchPreview: false,
        tapTime: -500,
        gaze: null,
        aimX: 0,
        aimY: 0,
        headX: 0,
        headY: 0,
        pupilX: 0,
        pupilY: 0,
        lookOverride: null,
        lastMouse: -9999,
        mouseX: 400,
        mouseY: 240,
        pointerOverHud: false,
        workAutoExitAt: 0,
        bubbleText: '',
        bubbleTimer: 0,
        particles: [],
        lastLookaheadMs: -9999,
        lastIdleTrimMs: 0,
        hasLastValidFrame: false,
        lastGazeKey: '',
        breathPhase: 0.0,
        breathEnv: 0.0,
        fallActive: false,
        fallPos: 0.0,
        cushionActive: false,
        cushionPos: 0.0,
        landPhase: '',
        landTimer: 0,
        landDur: 240,
        landStartPos: 0.0,
        landPeakPos: 8.0,
        landPushupDur: 365,
        landSettleDur: 450,
        landRecoverDur: 815,
        overlayHadContent: true,
        lastFedPacketIdx: -999,
        gopQueue: [],
        gopBusy: false,
        gopListeners: [],
        bakeFrame: null,
        lastNow: 0,
      };
      this._rt = rt;

      // Pin instant starter frames
      const pinLists = [
        [0],
        HD_MAPS.wave.slice(0, 26),
        HD_MAPS.lift.slice(0, 18),
        HD_MAPS.jump.slice(0, 14),
        HD_MAPS.peek,
      ];
      for (let pl = 0; pl < pinLists.length; pl++) {
        const arr = pinLists[pl] || [];
        for (let k = 0; k < arr.length; k++) {
          const fid = arr[k];
          if (fid >= 0 && fid < FRAMES_META.length) framePinned[fid] = 1;
        }
      }

      rt.currentTotalVramMb = function () {
        return FIXED_OVERHEAD_MB + (allocatedSlabPages * SLAB_W * SLAB_H * 4) / (1024 * 1024);
      };

      function ensureSlabPage(pIdx) {
        let cv = slabPages[pIdx];
        if (!cv) {
          cv = document.createElement('canvas');
          cv.width = SLAB_W;
          cv.height = SLAB_H;
          slabPages[pIdx] = cv;
          slabCtxs[pIdx] = cv.getContext ? cv.getContext('2d', { alpha: true }) : null;
          allocatedSlabPages++;
        } else if (cv.width !== SLAB_W) {
          cv.width = SLAB_W;
          cv.height = SLAB_H;
          slabCtxs[pIdx] = cv.getContext ? cv.getContext('2d', { alpha: true }) : null;
          allocatedSlabPages++;
        }
        return slabCtxs[pIdx];
      }

      function releaseFrameFromSlab(fid) {
        const slot = frameSlot[fid];
        if (slot < 0) return;
        const span = frameSpan[fid] || 1;
        slabSlotOwner[slot] = -1;
        if (span === 2) slabSlotOwner[slot + 1] = -1;
        frameSlot[fid] = -1;
        frameSpan[fid] = 0;
        frameReady[fid] = 0;
      }

      function findFreeSlabSlot(span, maxPages) {
        const limPages = Math.min(MAX_SLAB_PAGES, maxPages);
        for (let p = 0; p < limPages; p++) {
          const pageBase = p * SLAB_SLOTS_PER_PAGE;
          for (let r = 0; r < SLAB_ROWS; r++) {
            const rowBase = pageBase + r * SLAB_COLS;
            const maxC = SLAB_COLS - span;
            for (let c = 0; c <= maxC; c++) {
              const s0 = rowBase + c;
              if (slabSlotOwner[s0] === -1 && (span === 1 || slabSlotOwner[s0 + 1] === -1)) return s0;
            }
          }
        }
        return -1;
      }

      function evictOneLruFrame(needSpan) {
        const activeC = CLIPS[rt.active];
        const activeProg = activeC ? getClipProgress(rt.active, rt.time) : null;
        const curFid0 = activeProg && activeC ? activeC.frames[activeProg.i0] : 0;
        const curFid1 = activeProg && activeC ? activeC.frames[activeProg.i1] : 0;

        for (let pass = 0; pass < 2; pass++) {
          let victim = -1;
          let oldest = Infinity;
          for (let i = 1; i < FRAMES_META.length; i++) {
            if (frameReady[i] && !framePinned[i] && i !== curFid0 && i !== curFid1) {
              if (pass === 0 && frameProtectUntil[i] > rt.clock) continue;
              const score = frameLastTouch[i] - ((needSpan === 2 && frameSpan[i] === 2) ? 500000 : 0);
              if (score < oldest) {
                oldest = score;
                victim = i;
              }
            }
          }
          if (victim >= 0) {
            const vSlot = frameSlot[victim];
            releaseFrameFromSlab(victim);
            if (needSpan === 2 && vSlot >= 0) {
              const col = vSlot % SLAB_COLS;
              const neighborSlot = (col + 1 < SLAB_COLS) ? (vSlot + 1) : (vSlot - 1);
              const nOwner = slabSlotOwner[neighborSlot];
              if (nOwner > 0 && !framePinned[nOwner] && nOwner !== curFid0 && nOwner !== curFid1) {
                releaseFrameFromSlab(nOwner);
              }
            }
            return true;
          }
        }
        return false;
      }

      function acquireSlabSlot(fid, span) {
        if (frameSlot[fid] >= 0 && frameSpan[fid] >= span) return frameSlot[fid];
        if (frameSlot[fid] >= 0) releaseFrameFromSlab(fid);
        let s = findFreeSlabSlot(span, Math.max(1, allocatedSlabPages));
        if (s >= 0) return s;
        if (allocatedSlabPages < MAX_SLAB_PAGES) {
          let nextP = -1;
          for (let pi = 0; pi < MAX_SLAB_PAGES; pi++) {
            if (!slabPages[pi] || slabPages[pi].width !== SLAB_W) { nextP = pi; break; }
          }
          if (nextP >= 0) {
            ensureSlabPage(nextP);
            s = findFreeSlabSlot(span, nextP + 1);
            if (s >= 0) return s;
          }
        }
        for (let tries = 0; tries < 4; tries++) {
          if (!evictOneLruFrame(span)) break;
          s = findFreeSlabSlot(span, MAX_SLAB_PAGES);
          if (s >= 0) return s;
        }
        return -1;
      }

      function storeTrimmedFrameCanvas(fid, srcCanvas, sx, sy) {
        const m = FRAMES_META[fid];
        if (!m) return;
        const tw = m[3], th = m[4];
        const span = tw > SLAB_CELL_W ? 2 : 1;
        const slot = acquireSlabSlot(fid, span);
        if (slot < 0) return;
        const pIdx = Math.floor(slot / SLAB_SLOTS_PER_PAGE);
        const rem = slot - pIdx * SLAB_SLOTS_PER_PAGE;
        const row = Math.floor(rem / SLAB_COLS);
        const col = rem - row * SLAB_COLS;
        const dstX = col * SLAB_CELL_W;
        const dstY = row * SLAB_CELL_H;

        const ctx = ensureSlabPage(pIdx);
        if (ctx) {
          ctx.clearRect(dstX, dstY, span * SLAB_CELL_W, SLAB_CELL_H);
          ctx.drawImage(srcCanvas, sx, sy, tw, th, dstX, dstY, tw, th);
        }

        slabSlotOwner[slot] = fid;
        if (span === 2) slabSlotOwner[slot + 1] = fid;
        frameSlot[fid] = slot;
        frameSpan[fid] = span;
        frameReady[fid] = 1;
        frameLastTouch[fid] = ++lruClock;
      }

      function evictHotFramesIfNeeded(isIdleTrim) {
        if (!isIdleTrim || rt.dragging) return;
        for (let p = MAX_SLAB_PAGES - 1; p >= IDLE_KEEP_PAGES; p--) {
          const cv = slabPages[p];
          if (!cv || cv.width !== SLAB_W) continue;
          const base = p * SLAB_SLOTS_PER_PAGE;
          let hasPinned = false;
          for (let s = 0; s < SLAB_SLOTS_PER_PAGE; s++) {
            const owner = slabSlotOwner[base + s];
            if (owner >= 0 && framePinned[owner]) { hasPinned = true; break; }
          }
          if (hasPinned) continue;
          for (let s2 = 0; s2 < SLAB_SLOTS_PER_PAGE; s2++) {
            const ow = slabSlotOwner[base + s2];
            if (ow >= 0) releaseFrameFromSlab(ow);
          }
          cv.width = 0;
          cv.height = 0;
          slabCtxs[p] = null;
          allocatedSlabPages = Math.max(0, allocatedSlabPages - 1);
        }
      }

      function seedFrameZeroFromStill() {
        if (frameReady[0]) return true;
        if (!stillImg || !stillImg.complete || !stillImg.naturalWidth) return false;
        const m0 = FRAMES_META[0];
        storeTrimmedFrameCanvas(0, stillImg, m0[5], m0[6]);
        return true;
      }

      function packReady() {
        if (frameReady[0]) return true;
        return seedFrameZeroFromStill();
      }

      function isClipReady(key) {
        const c = CLIPS[key];
        if (!c) return false;
        if (c.gaze) return true;
        if (key === 'land' && HD_MAPS.cushion) {
          const cu = HD_MAPS.cushion;
          const cuCheck = Math.min(8, cu.length);
          for (let ci = 0; ci < cuCheck; ci++) {
            if (!frameReady[cu[ci]]) return false;
          }
          return true;
        }
        const checkN = Math.min(c.frames.length, 6);
        for (let i = 0; i < checkN; i++) {
          if (!frameReady[c.frames[i]]) return false;
        }
        return true;
      }

      function drawPackFrame(targetCtx, globalIdx, mirror, dw, dh, clipFrames, clipIdx) {
        if (!targetCtx) return false;
        let idx = globalIdx;
        if (!frameReady[idx]) {
          let fallbackFound = -1;
          if (clipFrames && clipIdx !== undefined) {
            for (let b = clipIdx - 1; b >= 0; b--) {
              if (frameReady[clipFrames[b]]) { fallbackFound = clipFrames[b]; break; }
            }
          }
          if (fallbackFound >= 0) {
            idx = fallbackFound;
          } else if (targetCtx === ink && rt.hasLastValidFrame && dw === STAGE_W && dh === STAGE_H) {
            targetCtx.drawImage(lastValidFrame, 0, 0, dw, dh);
            return true;
          } else if (seedFrameZeroFromStill()) {
            idx = 0;
          } else {
            return false;
          }
        }
        const m = FRAMES_META[idx];
        const slot = frameSlot[idx];
        if (!m || slot < 0) return false;
        const pIdx = Math.floor(slot / SLAB_SLOTS_PER_PAGE);
        const pageCanvas = slabPages[pIdx];
        if (!pageCanvas || pageCanvas.width !== SLAB_W) return false;
        const rem = slot - pIdx * SLAB_SLOTS_PER_PAGE;
        const row = Math.floor(rem / SLAB_COLS);
        const col = rem - row * SLAB_COLS;
        const sx = col * SLAB_CELL_W;
        const sy = row * SLAB_CELL_H;

        frameLastTouch[idx] = ++lruClock;
        const origW = m[3], origH = m[4], dx = m[5], dy = m[6];

        targetCtx.save();
        if (mirror) {
          targetCtx.translate(dw, 0);
          targetCtx.scale(-1, 1);
        }
        if (dw === STAGE_W && dh === STAGE_H) {
          targetCtx.drawImage(pageCanvas, sx, sy, origW, origH, dx, dy, origW, origH);
        } else {
          const kx = dw / STAGE_W, ky = dh / STAGE_H;
          targetCtx.drawImage(pageCanvas, sx, sy, origW, origH, dx * kx, dy * ky, origW * kx, origH * ky);
        }
        targetCtx.restore();
        return true;
      }

      function yieldToNextFrame() {
        return new Promise((resolve) => {
          if (typeof document !== 'undefined' && document.hidden) setTimeout(resolve, 4);
          else if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => resolve());
          else setTimeout(resolve, 16);
        });
      }

      function flushPendingActionIfReady() {
        if (!rt.pendingAction) return;
        if (isClipReady(rt.pendingAction.key)) {
          const pa = rt.pendingAction;
          rt.pendingAction = null;
          rt.begin(pa.key, pa.speed, pa.fade, pa.onStart);
        }
      }

      function notifyGopListeners(gopId) {
        if (rt.gopListeners.length === 0) return;
        for (let li = rt.gopListeners.length - 1; li >= 0; li--) {
          try {
            if (rt.gopListeners[li](gopId) === true) rt.gopListeners.splice(li, 1);
          } catch (_) {
            rt.gopListeners.splice(li, 1);
          }
        }
      }

      async function ensureSharedDecoder() {
        if (self.webCodecsSupported === false) return null;
        if (self.sharedDecoder && self.sharedDecoder.state === 'configured') return self.sharedDecoder;
        if (typeof VideoDecoder !== 'function' || typeof EncodedVideoChunk !== 'function') {
          self.webCodecsSupported = false;
          return null;
        }
        try {
          const avccBytes = b64ToBytes(MP4_AVCC_B64);
          const cfg = {
            codec: MP4_CODEC,
            codedWidth: STAGE_W * 2,
            codedHeight: STAGE_H,
            description: avccBytes,
          };
          const sup = await VideoDecoder.isConfigSupported(cfg);
          if (!sup || !sup.supported) {
            self.webCodecsSupported = false;
            return null;
          }
          if (!self.mounted || self.destroyed) return null;
          const dec = new VideoDecoder({
            output: (vFrame) => {
              try {
                if (!self.mounted || self.destroyed) return;
                const idx = Math.round(vFrame.timestamp / 40000);
                if (idx >= 0 && idx < FRAMES_META.length) {
                  if (!frameReady[idx] && (framePinned[idx] || globalWantMask[idx])) {
                    if (rt.bakeFrame) rt.bakeFrame(vFrame, idx);
                    globalWantMask[idx] = 0;
                    if (rt.pendingAction) flushPendingActionIfReady();
                    if (rt.active !== 'idle') rt.dirty = true;
                  }
                }
              } finally {
                try { vFrame.close(); } catch (_) {}
              }
            },
            error: () => {
              self.webCodecsSupported = false;
              rt.lastFedPacketIdx = -999;
              try { dec.close(); } catch (_) {}
              if (self.sharedDecoder === dec) self.sharedDecoder = null;
            },
          });
          dec.configure(cfg);
          self.sharedDecoder = dec;
          rt.lastFedPacketIdx = -999;
          self.webCodecsSupported = true;
          return dec;
        } catch (_) {
          self.webCodecsSupported = false;
          self.sharedDecoder = null;
          return null;
        }
      }

      async function ensureFallbackVideo() {
        if (self.fallbackVid) return self.fallbackVid;
        if (self.fallbackVidPromise) return self.fallbackVidPromise;
        self.fallbackVidPromise = new Promise((res, rej) => {
          if (!self.mp4Bytes || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
            rej(new Error('No fallback video URL support'));
            return;
          }
          const blob = new Blob([self.mp4Bytes], { type: 'video/mp4' });
          const url = URL.createObjectURL(blob);
          self.fallbackVidBlobUrl = url;
          const vid = document.createElement('video');
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'auto';
          vid.src = url;
          vid.onloadeddata = () => {
            if (!self.mounted || self.destroyed) { rej(new Error('Unmounted')); return; }
            self.fallbackVid = vid;
            res(vid);
          };
          vid.onerror = rej;
        });
        return self.fallbackVidPromise;
      }

      async function pumpGopQueue() {
        if (rt.gopBusy || rt.gopQueue.length === 0 || !self.mp4Bytes || !self.mounted || self.destroyed) return;
        rt.gopBusy = true;
        if (!rt.bakeFrame) rt.bakeFrame = makeSbsMerger(FRAMES_META, storeTrimmedFrameCanvas);
        try {
          while (rt.gopQueue.length > 0 && self.mounted && !self.destroyed) {
            let pickIdx = 0;
            for (let qi = 0; qi < rt.gopQueue.length; qi++) {
              if (rt.gopQueue[qi].priority) { pickIdx = qi; break; }
            }
            const job = rt.gopQueue.splice(pickIdx, 1)[0];
            let maxNeeded = -1;
            let minNeeded = Infinity;
            const missingFids = [];
            for (const fidStr in job.want) {
              const fidNum = parseInt(fidStr, 10);
              if (!frameReady[fidNum]) {
                globalWantMask[fidNum] = 1;
                missingFids.push(fidNum);
                if (fidNum > maxNeeded) maxNeeded = fidNum;
                if (fidNum < minNeeded) minNeeded = fidNum;
              }
            }
            if (maxNeeded >= 0) {
              const dec = await ensureSharedDecoder();
              if (!self.mounted || self.destroyed) break;
              if (dec && dec.state === 'configured') {
                const gopKeyPkt = GOP_STARTS[job.gop];
                const endPkt = Math.min(GOP_ENDS[job.gop], maxNeeded);
                const startPkt = (rt.lastFedPacketIdx >= gopKeyPkt && rt.lastFedPacketIdx < minNeeded)
                  ? (rt.lastFedPacketIdx + 1) : gopKeyPkt;
                let urgentBurstEnd = job.priority ? Math.min(endPkt, minNeeded + 5) : -1;
                let sliceCount = 0;
                const sliceBudget = rt.dragging ? 4 : 5;

                for (let p = startPkt; p <= endPkt; p++) {
                  if (!self.mounted || self.destroyed || dec.state !== 'configured') break;
                  if (!job.priority && rt.gopQueue.length > 0) {
                    let hasUrgentOther = false;
                    for (let uq = 0; uq < rt.gopQueue.length; uq++) {
                      if (rt.gopQueue[uq].priority && rt.gopQueue[uq].gop !== job.gop) { hasUrgentOther = true; break; }
                    }
                    if (hasUrgentOther) {
                      rt.gopQueue.push(job);
                      break;
                    }
                  }
                  while (dec.decodeQueueSize > 6 && self.mounted && !self.destroyed) {
                    await yieldToNextFrame();
                  }
                  if (!self.mounted || self.destroyed || dec.state !== 'configured') break;
                  const pkt = MP4_PACKETS[p];
                  dec.decode(new EncodedVideoChunk({
                    type: pkt[2] ? 'key' : 'delta',
                    timestamp: p * 40000,
                    duration: 40000,
                    data: self.mp4Bytes.subarray(pkt[0], pkt[0] + pkt[1]),
                  }));
                  rt.lastFedPacketIdx = p;

                  if (p === urgentBurstEnd && rt.pendingAction) {
                    await dec.flush();
                    rt.lastFedPacketIdx = -999;
                    flushPendingActionIfReady();
                    if (p < endPkt) {
                      let stillMax = -1;
                      for (const remStr in job.want) {
                        const remFid = parseInt(remStr, 10);
                        if (!frameReady[remFid] && remFid > stillMax) stillMax = remFid;
                      }
                      if (stillMax < 0) break;
                      p = gopKeyPkt - 1;
                      urgentBurstEnd = -1;
                      sliceCount = 0;
                      await yieldToNextFrame();
                      continue;
                    }
                  }
                  if (p > urgentBurstEnd) {
                    sliceCount++;
                    if (sliceCount >= sliceBudget && p < endPkt) {
                      sliceCount = 0;
                      await yieldToNextFrame();
                    }
                  }
                }
                if (rt.gopQueue.length === 0 && dec.state === 'configured') {
                  await dec.flush();
                  rt.lastFedPacketIdx = -999;
                }
              } else {
                const vid = await ensureFallbackVideo();
                missingFids.sort((a, b) => a - b);
                for (let mf = 0; mf < missingFids.length; mf++) {
                  if (!self.mounted || self.destroyed) break;
                  const mFid = missingFids[mf];
                  if (!frameReady[mFid]) {
                    await seekAsync(vid, (mFid + 0.15) / 24.0);
                    if (rt.bakeFrame && self.mounted && !self.destroyed) rt.bakeFrame(vid, mFid);
                    if ((mf & 1) === 1) await yieldToNextFrame();
                  }
                }
              }
            }

            if (!self.mounted || self.destroyed) break;
            notifyGopListeners(job.gop);
            flushPendingActionIfReady();
            if (rt.active !== 'idle') rt.dirty = true;
            if (rt.gopQueue.length > 0) await yieldToNextFrame();
          }
        } catch (_) {
        } finally {
          rt.gopBusy = false;
          if (self.mounted && !self.destroyed && rt.gopQueue.length > 0) pumpGopQueue();
        }
      }

      function enqueueFrames(fids, priority, protectMs, skipEvict) {
        if (!fids || fids.length === 0 || !self.mounted || self.destroyed) return;
        const until = rt.clock + (protectMs === undefined ? 2400 : protectMs);
        let byGop = null;
        for (let i = 0; i < fids.length; i++) {
          const fid = fids[i];
          if (fid === undefined || fid < 0 || fid >= FRAMES_META.length) continue;
          if (until > frameProtectUntil[fid]) frameProtectUntil[fid] = until;
          if (frameReady[fid]) {
            frameLastTouch[fid] = ++lruClock;
          } else {
            if (!byGop) byGop = {};
            const g = PACKET_GOP_ID[fid];
            if (!byGop[g]) byGop[g] = [];
            byGop[g].push(fid);
          }
        }
        if (!byGop) return;
        for (const gStr in byGop) {
          const gId = parseInt(gStr, 10);
          const list = byGop[gStr];
          let existing = null;
          for (let q = 0; q < rt.gopQueue.length; q++) {
            if (rt.gopQueue[q].gop === gId) { existing = rt.gopQueue[q]; break; }
          }
          if (existing) {
            for (let k = 0; k < list.length; k++) existing.want[list[k]] = 1;
            if (priority) existing.priority = true;
            if (skipEvict) existing.skipEvict = true;
          } else {
            const wObj = {};
            for (let m = 0; m < list.length; m++) wObj[list[m]] = 1;
            rt.gopQueue.push({ gop: gId, want: wObj, priority: !!priority, skipEvict: !!skipEvict });
          }
        }
        pumpGopQueue();
      }

      function requestClipWindow(key, startIdx, count, priority) {
        const c = CLIPS[key];
        if (!c || c.gaze) return;
        const arr = (key === 'land' && HD_MAPS.cushion) ? HD_MAPS.cushion : c.frames;
        const len = arr.length;
        if (len === 0) return;
        const s = clamp(Math.floor(startIdx || 0), 0, len - 1);
        const n = Math.min(count || 48, len);
        const batch = [];
        const loopS = c.loopStart || 0;
        for (let i = 0; i < n; i++) {
          let pos = s + i;
          if (pos >= len) {
            if (!c.loop) break;
            const span = Math.max(1, len - loopS);
            pos = loopS + ((pos - loopS) % span);
          }
          batch.push(arr[pos]);
        }
        if (key === 'fall' && HD_MAPS.cushion) {
          for (let ci = 0; ci < Math.min(18, HD_MAPS.cushion.length); ci++) batch.push(HD_MAPS.cushion[ci]);
        }
        enqueueFrames(batch, priority, 2600, false);
      }

      rt.requestClipWindow = requestClipWindow;
      rt.enqueueFrames = enqueueFrames;

      rt.prewarmClipHover = function (actKey) {
        if (!self.mp4Bytes) return;
        if (actKey === 'walk' || actKey === 'walk-demo') {
          requestClipWindow('turn-right', 0, 23, false);
          requestClipWindow('walk-right', 0, 32, false);
        } else if (actKey === 'peek' || actKey === 'peek-demo') {
          enqueueFrames(HD_MAPS.peek, false, 3000, false);
        } else if (CLIPS[actKey]) {
          requestClipWindow(actKey, 0, 32, false);
        }
      };

      rt.decodeRetinaStream = async function () {
        seedFrameZeroFromStill();
        if (!self.mp4Bytes) {
          self.mp4Bytes = b64ToBytes(EMBEDDED.mp4B64);
        }
        if (!rt.bakeFrame) rt.bakeFrame = makeSbsMerger(FRAMES_META, storeTrimmedFrameCanvas);
        const bootFids = [];
        for (let fi = 0; fi < FRAMES_META.length; fi++) {
          if (framePinned[fi]) bootFids.push(fi);
        }
        for (let wi = 0; wi < HD_MAPS.wave.length; wi++) bootFids.push(HD_MAPS.wave[wi]);

        rt.gopListeners.push(() => {
          for (let p = 0; p < FRAMES_META.length; p++) {
            if (framePinned[p] && !frameReady[p]) return false;
          }
          rt.bootCoreReady = true;
          self._emitState();
          return true;
        });
        enqueueFrames(bootFids, true, 5000, false);
      };

      function limits() {
        const inset = Math.min(rt.width * 0.41, 122 * rt.scale);
        return [inset, Math.max(inset, rt.width - inset)];
      }
      function constrain(p) {
        const lim = limits();
        return clamp(p, lim[0], lim[1]);
      }
      rt.constrain = constrain;

      function computeFloorGround() {
        if (self.options.groundMode === 'center') {
          return Math.round((rt.height + 340 * rt.baseScale) * 0.5);
        }
        const offset = Number(self.options.bottomOffset);
        return Math.round(rt.height - (Number.isFinite(offset) ? offset : 8));
      }

      rt.layout = function (isInitial) {
        const prevW = rt.width || 800;
        const fraction = prevW ? rt.x / prevW : 0.5;
        const host = self.dom.hostContainer;
        const isContained = host !== document.body && host !== document.documentElement;
        rt.width = (isContained ? host.clientWidth : 0) || window.innerWidth || 800;
        rt.height = (isContained ? host.clientHeight : 0) || window.innerHeight || 600;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        overlayCanvas.width = Math.floor(rt.width * dpr);
        overlayCanvas.height = Math.floor(rt.height * dpr);
        if (oCtx) oCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

        rt.baseScale = Math.max(0.25, Math.min(1.18, rt.height / 760, rt.width / 360));
        const userScale = clamp(Number(self.options.scale) || 0.62, 0.25, 2.0);
        rt.scale = rt.baseScale * userScale;

        const floorGround = computeFloorGround();
        if (self.perched && self.options.dockTargetSelector) {
          const tRect = findVisibleTargetRect(self.options.dockTargetSelector);
          if (tRect) {
            rt.ground = Math.round(tRect.top + 10);
            const offsetX = typeof self.perchOffsetX === 'number'
              ? self.perchOffsetX
              : Math.max(36, tRect.width - 110 * rt.scale);
            rt.x = clamp(tRect.left + offsetX, tRect.left + 28, tRect.right - 28);
            if (!rt.dragging && rt.active !== 'fall') rt.y = rt.ground;
          } else {
            self.perched = false;
            self.perchOffsetX = null;
            rt.ground = floorGround;
            if (!rt.dragging && rt.active !== 'fall') rt.y = rt.ground;
          }
        } else {
          rt.ground = floorGround;
          if (isInitial) {
            const initX = self.options.initialX;
            if (typeof initX === 'number' && Number.isFinite(initX)) rt.x = constrain(initX);
            else if (initX === 'center') rt.x = constrain(rt.width * 0.5);
            else if (initX === 'left') rt.x = constrain(140 * rt.scale);
            else rt.x = constrain(rt.width - Math.max(130 * rt.scale, 110));
          } else {
            rt.x = constrain(rt.width * fraction);
          }
          if (!rt.dragging && rt.active !== 'fall') rt.y = rt.ground;
        }

        if (rt.docked) {
          rt.x = rt.docked === 'left' ? 0 : rt.width;
          rt.y = clamp(rt.y, 125 * rt.scale, Math.max(130 * rt.scale, rt.height - 135 * rt.scale));
        }
        if (rt.active.indexOf('walk-') === 0 || rt.active.indexOf('turn-') === 0) {
          rt.destination = rt.x;
          rt.begin('idle', 1, 0);
        }
        position();
        rt.dirty = true;
      };

      function jumpPhaseDurations() {
        return { tAsc: 745, tDesc: 285, tRec: 335 };
      }

      function clipDurationMs(key) {
        const c = CLIPS[key];
        if (!c) return 0;
        if (key === 'jump') {
          const jd = jumpPhaseDurations();
          return jd.tAsc + jd.tDesc + jd.tRec;
        }
        if (key === 'success') {
          const jdS = jumpPhaseDurations();
          const jPartLen = HD_MAPS.jump.length - 2;
          const remFrames = Math.max(0, c.frames.length - jPartLen);
          return jdS.tAsc + jdS.tDesc + jdS.tRec * 0.86 + (1000 * remFrames / Math.max(4, c.baseFps));
        }
        const loopFps = Math.max(4, c.baseFps);
        const start = c.loopStart || 0;
        if (start > 0 && c.introFps) {
          return (1000 * start / Math.max(4, c.introFps)) + (1000 * Math.max(0, c.frames.length - start) / loopFps);
        }
        return 1000 * c.frames.length / loopFps;
      }

      function evalJumpPos(tMs, maxIdx) {
        const jd = jumpPhaseDurations();
        let pos;
        if (tMs <= jd.tAsc) {
          const u1 = clamp(tMs / Math.max(1, jd.tAsc), 0, 1);
          pos = (u1 + 0.14 * u1 * (1 - u1)) * JUMP_APEX_IDX;
        } else if (tMs <= jd.tAsc + jd.tDesc) {
          const u2 = clamp((tMs - jd.tAsc) / Math.max(1, jd.tDesc), 0, 1);
          pos = JUMP_APEX_IDX + (0.42 * u2 + 0.58 * u2 * u2) * (JUMP_TOUCH_IDX - JUMP_APEX_IDX);
        } else {
          const u3 = clamp((tMs - jd.tAsc - jd.tDesc) / Math.max(1, jd.tRec), 0, 1);
          pos = JUMP_TOUCH_IDX + (1 - Math.pow(1 - u3, 1.45)) * (maxIdx - JUMP_TOUCH_IDX);
        }
        return clamp(pos, 0, maxIdx);
      }

      function getClipProgress(key, tMs) {
        const c = CLIPS[key];
        const loopFps = Math.max(4, c.baseFps);
        const len = c.frames.length;
        const start = c.loopStart || 0;
        const blendAllowed = !self.options.reducedMotion;
        let i0, i1, frac, exactPos;
        if (key === 'jump') {
          exactPos = evalJumpPos(tMs, len - 1);
          i0 = Math.floor(exactPos);
          i1 = Math.min(len - 1, i0 + 1);
          frac = exactPos - i0;
          return { i0, i1, frac: blendAllowed ? frac : 0, pos: exactPos };
        }
        if (key === 'success') {
          const jdS = jumpPhaseDurations();
          const jCutT = jdS.tAsc + jdS.tDesc + jdS.tRec * 0.86;
          const jPartEnd = HD_MAPS.jump.length - 3;
          exactPos = tMs <= jCutT ? evalJumpPos(tMs, jPartEnd) : Math.min(len - 1, jPartEnd + ((tMs - jCutT) * loopFps) / 1000);
          i0 = Math.floor(exactPos);
          i1 = Math.min(len - 1, i0 + 1);
          frac = exactPos - i0;
          return { i0, i1, frac: blendAllowed ? frac : 0, pos: exactPos };
        }
        if (c.loop && start > 0) {
          const introFps = Math.max(4, c.introFps || c.baseFps);
          const avgIntroFps = 0.5 * (introFps + loopFps);
          const introDurMs = (start * 1000) / avgIntroFps;
          if (tMs < introDurMs) {
            const uIntro = clamp(tMs / Math.max(1, introDurMs), 0, 1);
            const ratio = (introFps - loopFps) / Math.max(0.1, introFps + loopFps);
            const introPos = Math.min(start - 0.0001, (uIntro + ratio * uIntro * (1 - uIntro)) * start);
            i0 = Math.floor(introPos);
            i1 = Math.min(len - 1, i0 + 1);
            frac = introPos - i0;
            exactPos = introPos;
          } else {
            const loopSpan = Math.max(1, len - start);
            const loopPos = start + ((((tMs - introDurMs) * loopFps) / 1000) % loopSpan);
            i0 = Math.floor(loopPos);
            i1 = start + ((i0 - start + 1) % loopSpan);
            frac = loopPos - i0;
            exactPos = loopPos;
          }
        } else if (c.loop) {
          const pos0 = ((tMs * loopFps) / 1000) % Math.max(1, len);
          i0 = Math.floor(pos0);
          i1 = (i0 + 1) % Math.max(1, len);
          frac = pos0 - i0;
          exactPos = pos0;
        } else {
          const clamped = Math.min((tMs * loopFps) / 1000, len - 1);
          i0 = Math.floor(clamped);
          i1 = Math.min(len - 1, i0 + 1);
          frac = clamped - i0;
          exactPos = clamped;
        }
        return { i0, i1, frac: blendAllowed ? frac : 0, pos: exactPos };
      }

      function position() {
        const k = rt.docked ? 0.68 : 1;
        const foot = 462;
        const arc = (t) => Math.sin(Math.PI * clamp(t, 0, 1));
        const breathCss = self.options.reducedMotion ? 0 : Math.sin(rt.breathPhase) * 1.45 * rt.breathEnv;
        let jumpShadowLift = 0;
        if (rt.active === 'jump' || rt.active === 'success') {
          const jp = getClipProgress(rt.active, rt.time).pos || 0;
          if (jp > JUMP_TAKEOFF_IDX && jp < JUMP_TOUCH_IDX) {
            jumpShadowLift = 66 * arc((jp - JUMP_TAKEOFF_IDX) / Math.max(1, JUMP_TOUCH_IDX - JUMP_TAKEOFF_IDX));
          }
        }
        const slideEase = rt.docked ? (1 - Math.pow(1 - clamp(rt.dockSlide, 0, 1), 3)) : 1;
        const hideShift = rt.docked ? ((1 - slideEase) * 185 * (rt.docked === 'left' ? -1 : 1)) : 0;
        const offset = rt.docked ? ((rt.docked === 'left' ? 192 : -192) + hideShift) : 0;
        const raised = rt.docked ? 110 : 0;
        const distance = Math.abs(rt.ground - rt.y) / Math.max(0.1, rt.scale) + jumpShadowLift;
        stage.style.transform = 'translate3d(' + rt.x.toFixed(2) + 'px,' + Math.round(rt.ground).toFixed(2) + 'px,0) scale(' + rt.scale.toFixed(4) + ')';
        petEl.style.transform = 'translate3d(' + (offset * k).toFixed(2) + 'px,' + ((rt.y - rt.ground) / Math.max(0.1, rt.scale) + 462 - foot + raised + breathCss).toFixed(2) + 'px,0) scale(' + k.toFixed(4) + ')';
        shade.style.opacity = rt.docked ? '0' : Math.max(0.14, 1 - distance / 260).toFixed(3);
        shade.style.transform = 'scale(' + (1 + Math.min(0.38, distance / 420)).toFixed(3) + ')';
      }
      rt.position = position;

      function begin(a, speed, fade, onStart) {
        if (!CLIPS[a]) return;
        speed = speed || 1;
        fade = (fade === undefined) ? 48 : fade;
        if (self.options.reducedMotion) fade = 0;

        if (!isClipReady(a)) {
          rt.pendingAction = { key: a, speed, fade, onStart: typeof onStart === 'function' ? onStart : null };
          requestClipWindow(a, 0, 44, true);
          self._syncBarLabels();
          return;
        }
        rt.pendingAction = null;
        requestClipWindow(a, 0, 56, false);

        if (rt.hasPaint && fade > 0 && !self.options.reducedMotion && fromCtx) {
          fromCtx.clearRect(0, 0, STAGE_W, STAGE_H);
          fromCtx.drawImage(poseCanvas, 0, 0);
          rt.blend = rt.transition = fade;
        } else {
          rt.blend = rt.transition = 0;
        }
        if (a !== 'fall') { rt.fallActive = false; rt.fallPos = 0.0; }
        if (a !== 'land') { rt.cushionActive = false; rt.landPhase = ''; }
        rt.active = a;
        rt.time = 0;
        rt.rate = speed;
        rt.dirty = true;
        rt.lastPaintKey = '';
        rt.rest = 0;
        if (a !== 'idle') rt.lookOverride = null;
        if (a.indexOf('turn-') === 0) requestClipWindow('walk-' + rt.side, 0, 28, false);
        else if (a === 'held') requestClipWindow('fall', 0, 17, false);
        else if (a === 'fall') requestClipWindow('land', 0, 24, false);
        rt.lastLookaheadMs = rt.clock;
        petEl.dataset.pose = a;
        if (typeof onStart === 'function') {
          try { onStart(); } catch (_) {}
        }
        self._syncBarLabels();
        self._emitState();
      }
      rt.begin = begin;

      function settle() {
        rt.y = rt.ground;
        rt.vy = 0;
        rt.fallActive = false;
        rt.cushionActive = false;
        begin('idle', 1, 28);
      }
      rt.settle = settle;

      function triggerJumpSeamless() {
        let resumeCrouch = 0;
        if (rt.cushionActive) {
          const squatDepth = rt.cushionPos <= 8.0 ? (rt.cushionPos / 8.0) : clamp((18.0 - rt.cushionPos) / 10.0, 0.0, 1.0);
          if (squatDepth > 0.18) resumeCrouch = 2.5 + squatDepth * 8.5;
        } else if (rt.active === 'fall' && rt.y > rt.ground - 48 * rt.scale) {
          resumeCrouch = 3.5;
        }
        rt.y = rt.ground;
        rt.vy = 0;
        rt.cushionActive = false;
        rt.fallActive = false;
        begin('jump', 1.0, resumeCrouch > 0 ? 20 : 24);
        if (resumeCrouch > 0 && rt.active === 'jump') {
          const startFrame = clamp(2.0 + (resumeCrouch - 2.2) * 1.15, 3.0, 13.0);
          const jd = jumpPhaseDurations();
          rt.time = (startFrame / JUMP_APEX_IDX) * jd.tAsc;
          rt.dirty = true;
        }
      }
      rt.triggerJumpSeamless = triggerJumpSeamless;

      function leaveBed(fn) {
        if (rt.active === 'sleep') {
          rt.manualSleep = false;
          rt.wakeNext = fn || null;
          begin('wake', 1.0, 32);
          self._playSfx('pop');
          return true;
        }
        if (rt.active === 'wake') {
          rt.manualSleep = false;
          rt.wakeNext = fn || null;
          return true;
        }
        return false;
      }

      function leaveDesk(fn) {
        if (rt.active === 'work') {
          rt.deskNext = fn || null;
          begin('work-out', 1.0, 28);
          self._playSfx('pop');
          return true;
        }
        if (rt.active === 'work-out') {
          rt.deskNext = fn || null;
          return true;
        }
        return false;
      }

      function leaveSeated(fn) {
        if (leaveBed(fn)) return true;
        if (leaveDesk(fn)) return true;
        return false;
      }
      rt.leaveSeated = leaveSeated;
      rt.leaveBed = leaveBed;
      rt.leaveDesk = leaveDesk;

      function dock(edge, atY) {
        rt.wakeNext = null;
        rt.deskNext = null;
        rt.manualSleep = false;
        rt.pendingAction = null;
        rt.dockPreviewEdge = '';
        rt.perchPreview = false;
        self.perched = false;
        self.perchOffsetX = null;
        rt.ground = computeFloorGround();
        rt.docked = edge === 'left' ? 'left' : 'right';
        rt.dockSlide = 1.0;
        rt.breathEnv = 0.0;
        rt.breathPhase = 0.0;
        rt.vy = 0;
        rt.x = rt.docked === 'left' ? 0 : rt.width;
        rt.y = clamp(atY === undefined ? rt.ground - 155 * rt.scale : atY, 125 * rt.scale, Math.max(130 * rt.scale, rt.height - 135 * rt.scale));
        petEl.classList.add('xdp-peek');
        begin('peek-' + rt.docked, 1.0, 0);
        position();
        self._playSfx('pop');
        self._emitState();
      }
      rt.dock = dock;

      function undock() {
        const prevEdge = rt.docked;
        rt.docked = '';
        rt.dockSlide = 1.0;
        rt.dockPreviewEdge = '';
        rt.perchPreview = false;
        petEl.classList.remove('xdp-peek');
        rt.ground = computeFloorGround();
        rt.x = constrain(prevEdge === 'left' ? 126 * rt.scale : rt.width - 126 * rt.scale);
        rt.y = rt.ground;
        rt.vy = 0;
        begin('idle', 1.0, 0);
        position();
        self._playSfx('pop');
        self._emitState();
      }
      rt.undock = undock;

      function moveTo(endX) {
        if (leaveSeated(() => moveTo(endX))) return;
        if (rt.docked) { undock(); return; }
        let target = constrain(endX);
        if (self.perched && self.options.dockTargetSelector) {
          const tRect = findVisibleTargetRect(self.options.dockTargetSelector);
          if (tRect) {
            target = clamp(endX, tRect.left + 28, tRect.right - 28);
            rt.perchRectLeft = tRect.left;
            self.perchOffsetX = rt.x - tRect.left;
          }
        }
        if (Math.abs(target - rt.x) < rt.scale * 28) {
          begin('wave', 1.0, 40);
          self._playSfx('pop');
          return;
        }
        const nextSide = target < rt.x ? 'left' : 'right';
        rt.destination = target;
        requestClipWindow('turn-' + nextSide, 0, 23, true);
        requestClipWindow('walk-' + nextSide, 0, 44, true);
        if (rt.active === 'walk-' + nextSide) {
          rt.side = nextSide;
          return;
        }
        rt.side = nextSide;
        rt.walkStart = rt.x;
        rt.walkPrevTravelled = 0;
        rt.walkingTo = rt.x;
        const turnFade = (rt.active === 'idle' && (Math.abs(rt.headX) + Math.abs(rt.headY) < 0.08)) ? 20 : 45;
        begin('turn-' + rt.side, 1.0, turnFade);
      }
      rt.moveTo = moveTo;

      function updateWalk() {
        const c = CLIPS[rt.active];
        const fps = c.baseFps;
        const p = (rt.time * fps) / 1000;
        const smoothBase = 4.02 * (p - 2.6 * (1.0 - Math.exp(-p / 2.6)));
        const stepWave = (p > 2.0) ? (Math.sin(((p - 2.0) / 19.5) * Math.PI * 2) * 1.15) : 0;
        const travelled = Math.max(0, smoothBase + stepWave);
        const rawDelta = Math.max(0, travelled - (rt.walkPrevTravelled || 0));
        const delta = Math.min(rawDelta, 18);
        rt.walkPrevTravelled = travelled;
        const nextX = rt.x + (rt.side === 'left' ? -1 : 1) * rt.scale * delta;
        rt.walkingTo = nextX;
        rt.x = rt.side === 'left' ? Math.max(rt.destination, nextX) : Math.min(rt.destination, nextX);
        if (!self.perched) {
          rt.x = constrain(rt.x);
        } else if (self.options.dockTargetSelector) {
          self.perchOffsetX = rt.x - rt.perchRectLeft;
        }
        if (Math.abs(rt.x - rt.destination) < 0.8) {
          rt.x = rt.destination;
          if (self.perched && self.options.dockTargetSelector) {
            self.perchOffsetX = rt.x - rt.perchRectLeft;
          }
          begin('return-' + rt.side, 1.0, 45);
        }
      }

      function startImpactCushion(vImpact) {
        const fMax = HD_MAPS.fall ? Math.max(1, HD_MAPS.fall.length - 1) : 16;
        const reachedTouchdown = rt.fallActive && (rt.fallPos >= fMax - 1.2);
        rt.y = rt.ground;
        rt.vy = 0;
        rt.fallActive = false;
        if (!reachedTouchdown && rt.hasPaint && !self.options.reducedMotion && fromCtx) {
          fromCtx.clearRect(0, 0, STAGE_W, STAGE_H);
          fromCtx.drawImage(poseCanvas, 0, 0);
          rt.blend = rt.transition = 16;
        } else {
          rt.blend = rt.transition = 0;
        }
        requestClipWindow('land', 0, 37, true);
        rt.cushionActive = true;
        rt.active = 'land';
        rt.time = 0;
        rt.rate = 1;
        rt.dirty = true;
        rt.lastPaintKey = '';
        rt.rest = 0;
        petEl.dataset.pose = 'land';
        self._syncBarLabels();

        const imp = clamp((vImpact - 100) / 620, 0.0, 1.0);
        rt.landStartPos = 0.0;
        rt.landPeakPos = 7.2 + 0.8 * imp;
        rt.cushionPos = 0.0;
        rt.landPhase = 'compress';
        rt.landTimer = 0;
        rt.landDur = clamp(210 + imp * 65, 210, 275);
        rt.landPushupDur = clamp(325 + imp * 75, 325, 400);
        rt.landSettleDur = clamp(370 + imp * 55, 370, 425);
        rt.landRecoverDur = rt.landPushupDur + rt.landSettleDur;
        spawnParticles(rt.x, rt.ground, 'dust', vImpact > 460 ? 5 : 3);
        self._playSfx('bounce');
      }
      rt.startImpactCushion = startImpactCushion;

      function drop() {
        if (rt.docked) return;
        let landedOnTarget = false;
        if (self.options.dockTargetSelector) {
          const tRect = findVisibleTargetRect(self.options.dockTargetSelector);
          if (tRect && rt.x >= tRect.left + 16 && rt.x <= tRect.right - 16 && Math.abs(rt.y - tRect.top) <= 88) {
            self.perched = true;
            rt.perchRectLeft = tRect.left;
            self.perchOffsetX = clamp(rt.x - tRect.left, 28, Math.max(28, tRect.width - 28));
            rt.x = tRect.left + self.perchOffsetX;
            rt.ground = Math.round(tRect.top + 10);
            landedOnTarget = true;
          }
        }
        if (!landedOnTarget) {
          self.perched = false;
          self.perchOffsetX = null;
          rt.ground = computeFloorGround();
          rt.x = constrain(rt.x);
        }
        rt.y = Math.min(rt.y, rt.ground);
        rt.vy = 0;
        const dropH = (rt.ground - rt.y) / Math.max(0.2, rt.scale);
        if (dropH > 2.0) {
          const fMax = HD_MAPS.fall ? Math.max(1, HD_MAPS.fall.length - 1) : 16;
          const initFallPos = dropH < 125 ? clamp((1.0 - dropH / 125) * (fMax * 0.65), 0, fMax * 0.65) : 0.0;
          begin('fall', 1.0, 24);
          rt.fallActive = true;
          rt.fallPos = initFallPos;
        } else {
          rt.y = rt.ground;
          startImpactCushion(landedOnTarget ? 160 : 150);
        }
        self._emitState();
      }
      rt.drop = drop;

      function startWork(fromAuto, durationMs) {
        rt.workAutoExitAt = fromAuto ? (rt.clock + (durationMs || 14000)) : 0;
        begin('work', 1.0, 45);
        if (!fromAuto) self._playSfx('pop');
      }
      rt.startWork = startWork;

      function spawnParticles(px, py, kind, count) {
        if (self.options.reducedMotion) return;
        for (let i = 0; i < (count || 6); i++) {
          const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
          const spd = 55 + Math.random() * 135;
          rt.particles.push({
            x: px + (Math.random() - 0.5) * 30,
            y: py + (Math.random() - 0.5) * 20,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - (kind === 'zzz' ? 30 : 10),
            life: 1.0,
            decay: kind === 'zzz' ? 0.52 : (0.95 + Math.random() * 0.45),
            kind,
            size: kind === 'dust' ? (5 + Math.random() * 6) : (14 + Math.random() * 7),
          });
        }
      }
      rt.spawnParticles = spawnParticles;

      function nextAction() {
        if (rt.active === 'lift') {
          if (rt.dragging) begin('held', 1.0, 0);
          else drop();
          return;
        }
        if (rt.active.indexOf('turn-') === 0) {
          rt.walkStart = rt.x;
          rt.walkPrevTravelled = 0;
          begin('walk-' + rt.side, 1.0, 0);
          return;
        }
        if (rt.active === 'wake') {
          const doneWake = rt.wakeNext;
          rt.wakeNext = null;
          if (doneWake) {
            doneWake();
            if (rt.active === 'wake' && rt.pendingAction) {
              const savedPending = rt.pendingAction;
              settle();
              rt.pendingAction = savedPending;
              self._syncBarLabels();
            }
          } else {
            settle();
          }
          return;
        }
        if (rt.active === 'work-out') {
          const doneDesk = rt.deskNext;
          rt.deskNext = null;
          if (doneDesk) {
            doneDesk();
            if (rt.active === 'work-out' && rt.pendingAction) {
              const savedPending = rt.pendingAction;
              settle();
              rt.pendingAction = savedPending;
              self._syncBarLabels();
            }
          } else {
            settle();
          }
          return;
        }
        settle();
      }
      rt.nextAction = nextAction;

      function updateLook(dtMs) {
        if (self.options.reducedMotion) {
          rt.aimX = rt.aimY = rt.headX = rt.headY = rt.pupilX = rt.pupilY = 0;
          return;
        }
        const tracking = rt.active === 'idle' && rt.blend <= 0 && !rt.docked && !rt.pointerOverHud && (rt.clock - rt.lastMouse < 4200 || rt.lookOverride);
        let ax = 0, ay = 0;
        if (rt.lookOverride) {
          ax = rt.lookOverride.x;
          ay = rt.lookOverride.y;
          rt.lookOverride.timer -= dtMs;
          if (rt.lookOverride.timer <= 0) rt.lookOverride = null;
        } else if (tracking) {
          const dx = (rt.mouseX - rt.x) / Math.max(0.2, rt.scale);
          const dy = (rt.mouseY - rt.y) / Math.max(0.2, rt.scale) + 265;
          const dist = Math.hypot(dx, dy);
          const maxR = Number(self.options.gazeRadius);
          let prox = 1;
          if (Number.isFinite(maxR) && maxR > 0) {
            const fadeStart = maxR * 0.66;
            prox = 1 - ease(clamp((dist - fadeStart) / Math.max(1, maxR - fadeStart), 0, 1));
          }
          const factor = (1 - ease(clamp((rt.clock - rt.lastMouse - 2400) / 1700, 0, 1))) * prox;
          ax = Math.atan2(dx, 520) * factor;
          ay = Math.atan2(dy, Math.hypot(520, dx * 0.75)) * factor;
        }
        const s = 1 - Math.exp(-dtMs / 68);
        const h = 1 - Math.exp(-dtMs / 120);
        rt.aimX += (ax - rt.aimX) * s;
        rt.aimY += (ay - rt.aimY) * s;
        const tiltX = HEAD_RIG.maxYaw * rad;
        const tiltY = HEAD_RIG.maxPitch * rad;
        const targetX = tiltX * Math.tanh(rt.aimX * 2.25);
        const targetY = tiltY * Math.tanh(rt.aimY * 2.5);
        rt.headX += (targetX - rt.headX) * h;
        rt.headY += (targetY - rt.headY) * h;
        rt.pupilX = 5.4 * Math.tanh(4.7 * (rt.aimX - rt.headX * 0.85));
        rt.pupilY = 3.0 * Math.tanh(4.0 * (rt.aimY - rt.headY * 0.75));
      }

      function fallbackPose(bodyStill, hair, eyes, eyeVis, blinkAmt) {
        if (!softCtx || !ink) return;
        softCtx.clearRect(0, 0, STAGE_W, STAGE_H);
        softCtx.drawImage(bodyStill, 0, 0, STAGE_W, STAGE_H);
        const ex = HEAD_RIG.eyePos.x, ey = HEAD_RIG.eyePos.y;
        softCtx.save();
        softCtx.scale(1.25, 1.25);
        const dynV = eyeVis * clamp((Math.hypot(rt.pupilX, rt.pupilY) - 0.18) / 1.67, 0, 1);
        if (dynV > 0.02) {
          softCtx.save();
          softCtx.globalAlpha = dynV;
          softCtx.drawImage(eyes, 0, 0, 208, 72, ex, ey, 104, 36);
          softCtx.drawImage(eyes, 0, 72, 208, 72, ex + rt.pupilX, ey + rt.pupilY, 104, 36);
          softCtx.drawImage(eyes, 0, 144, 208, 72, ex + rt.pupilX * 0.65, ey + rt.pupilY * 0.60, 104, 36);
          softCtx.restore();
        }
        if (blinkAmt > 0.01) {
          const cutH = Math.min(36, Math.max(1, Math.round(36 * Math.min(1, 0.14 + 1.02 * blinkAmt))));
          const shiftY = Math.round((1.0 - blinkAmt) * 8);
          const srcH = Math.min(72 - shiftY * 2, cutH * 2);
          softCtx.drawImage(eyes, 0, 216 + shiftY * 2, 208, srcH, ex, ey, 104, srcH * 0.5);
        }
        softCtx.restore();
        ink.drawImage(hair, -11.25 * rt.headX, -12.5 * rt.headY, STAGE_W, STAGE_H);
        for (let i = 0; i < 372; i += 2) {
          const w = 1 - ease(clamp((i - 270) / 102.5, 0, 1));
          const u = w * (1 - Math.cos(rt.headX)) * 0.5;
          ink.drawImage(softLayer, 0, i, STAGE_W, 2, rt.headX * 50 * w + 240 * u, i + rt.headY * 30 * w, STAGE_W * (1 - u), 2.95);
        }
        ink.drawImage(softLayer, 0, 372, STAGE_W, STAGE_H - 372, 0, 372, STAGE_W, STAGE_H - 372);
      }

      function advance(dtMs) {
        const dtSec = dtMs / 1000;
        if (rt.bubbleTimer > 0) rt.bubbleTimer = Math.max(0, rt.bubbleTimer - dtSec);
        if (rt.docked && rt.dockSlide < 1.0) rt.dockSlide = Math.min(1.0, rt.dockSlide + dtMs / 175.0);

        if (rt.active === 'idle' && !rt.docked && !self.options.reducedMotion) {
          rt.breathPhase += dtMs * 0.0030;
          rt.breathEnv = Math.min(1.0, rt.breathEnv + dtMs / 450.0);
        } else {
          rt.breathEnv = Math.max(0.0, rt.breathEnv - dtMs / 160.0);
          if (rt.breathEnv <= 0.0001) { rt.breathEnv = 0.0; rt.breathPhase = 0.0; }
        }

        rt.time += dtMs * rt.rate;

        if (rt.dragging && !rt.docked) {
          if (rt.active === 'lift') {
            if (rt.time > 360 && rt.clock - rt.lastLookaheadMs > 160) {
              rt.lastLookaheadMs = rt.clock;
              requestClipWindow('held', 0, 36, false);
            }
            if (rt.time >= clipDurationMs('lift')) nextAction();
          }
        } else if (rt.active.indexOf('walk-') === 0 && !rt.dragging) {
          updateWalk();
        } else if (!rt.dragging && !rt.docked && (rt.active === 'fall' || rt.y < rt.ground - 0.5)) {
          const fMax = Math.max(1, HD_MAPS.fall.length - 1);
          if (rt.active !== 'fall') {
            const dropH0 = Math.max(0, (rt.ground - rt.y) / Math.max(0.2, rt.scale));
            const initFp = dropH0 < 125 ? clamp((1.0 - dropH0 / 125) * (fMax * 0.65), 0, fMax * 0.65) : 0.0;
            begin('fall', 1.0, 24);
            rt.fallActive = true;
            rt.fallPos = initFp;
          }
          const hRem = Math.max(0, rt.ground - rt.y);
          const tRem = (Math.sqrt(rt.vy * rt.vy + 2 * FALL_ACCEL * hRem) - rt.vy) / FALL_ACCEL;
          if (rt.fallPos < fMax) {
            const fallFps = clamp((fMax - rt.fallPos) / Math.max(0.045, tRem), 22.0, 56.0);
            rt.fallPos = Math.min(fMax, rt.fallPos + dtSec * fallFps);
          }
          rt.dirty = true;
          rt.vy += FALL_ACCEL * dtSec;
          rt.y = Math.min(rt.ground, rt.y + rt.vy * dtSec);
          if (rt.y >= rt.ground) startImpactCushion(rt.vy);
        } else if (rt.active === 'land' && rt.cushionActive) {
          rt.time = 0;
          rt.landTimer += dtMs;
          const cEnd = Math.max(1, HD_MAPS.cushion.length - 1);
          if (rt.landPhase === 'compress') {
            const uC = clamp(rt.landTimer / Math.max(1, rt.landDur), 0, 1);
            rt.cushionPos = rt.landPeakPos * Math.sin(uC * Math.PI * 0.5);
            if (uC >= 1) {
              rt.landPhase = 'recover';
              rt.landStartPos = rt.landPeakPos;
              rt.cushionPos = rt.landPeakPos;
              rt.landTimer = 0;
              rt.landDur = rt.landRecoverDur;
            }
          } else {
            const uprightPos = Math.min(18.0, cEnd);
            const vHandoff = 0.034;
            if (rt.landTimer <= rt.landPushupDur) {
              const s = clamp(rt.landTimer / Math.max(1, rt.landPushupDur), 0, 1);
              const s2 = s * s, s3 = s2 * s;
              const m1 = Math.min(vHandoff * rt.landPushupDur, 2.8 * (uprightPos - rt.landStartPos));
              rt.cushionPos = rt.landStartPos * (2 * s3 - 3 * s2 + 1) + uprightPos * (-2 * s3 + 3 * s2) + m1 * (s3 - s2);
            } else {
              const w = clamp((rt.landTimer - rt.landPushupDur) / Math.max(1, rt.landSettleDur), 0, 1);
              const w2 = w * w, w3 = w2 * w;
              const m2 = Math.min(vHandoff * rt.landSettleDur, 2.8 * Math.max(0.1, cEnd - uprightPos));
              rt.cushionPos = uprightPos * (2 * w3 - 3 * w2 + 1) + cEnd * (-2 * w3 + 3 * w2) + m2 * (w3 - 2 * w2 + w);
            }
            if (rt.landTimer >= rt.landRecoverDur) {
              rt.cushionPos = cEnd;
              rt.cushionActive = false;
              rt.y = rt.ground;
              rt.vy = 0;
              begin('idle', 1, 0);
            }
          }
          rt.dirty = true;
        } else if (rt.active === 'idle') {
          rt.rest += dtMs;
          if (self.options.autoRoam && !rt.agentActive && !self.options.reducedMotion && !rt.press && !rt.docked && !rt.pendingAction) {
            if (rt.quiet > 62000) { begin('sleep', 1.0, 50); return; }
            if (rt.rest > 14000 && rt.clock - rt.lastMouse > 4800) {
              const variant = (rt.restIndex++) % 7;
              if (variant === 0) {
                rt.lookOverride = { x: (rt.x <= rt.width * 0.5 ? 0.55 : -0.55), y: -0.08, timer: 2200 };
                rt.rest = 6000;
              } else if (variant === 1 || variant === 4) {
                moveTo(rt.x + (rt.x <= rt.width * 0.5 ? 1 : -1) * Math.min(rt.width * 0.22, 165 * rt.scale));
              } else if (variant === 2) {
                begin('think', 1.0, 55);
              } else if (variant === 3) {
                begin('love', 1.0, 55);
              } else if (variant === 5) {
                startWork(true, 12000);
              } else if (variant === 6) {
                begin('wave', 1.0, 55);
              }
            }
          }
        } else if (rt.active === 'sleep') {
          if (Math.random() < dtSec * 1.2) {
            spawnParticles(rt.x + 26 * rt.scale, rt.y - 150 * rt.scale, 'zzz', 1);
          }
        } else if (rt.active === 'work' && rt.workAutoExitAt > 0 && rt.clock >= rt.workAutoExitAt) {
          rt.workAutoExitAt = 0;
          leaveDesk(null);
        } else if (!CLIPS[rt.active].loop && rt.time >= clipDurationMs(rt.active)) {
          nextAction();
        }

        if (rt.clock - rt.lastLookaheadMs > 180) {
          rt.lastLookaheadMs = rt.clock;
          if (rt.active === 'land' && rt.cushionActive) {
            requestClipWindow('land', Math.floor(rt.cushionPos), 37, false);
          } else if (rt.active === 'fall' && rt.fallActive) {
            requestClipWindow('fall', Math.floor(rt.fallPos), 17, false);
            requestClipWindow('land', 0, 28, false);
          } else if (rt.active !== 'idle') {
            const laProg = getClipProgress(rt.active, rt.time);
            requestClipWindow(rt.active, laProg.i0, 56, false);
            if (rt.active.indexOf('walk-') === 0 && Math.abs(rt.x - rt.destination) < 95 * rt.scale) {
              requestClipWindow('return-' + rt.side, 0, 25, false);
            }
          } else if (!rt.pendingAction && !rt.dragging && rt.rest > 15000 && allocatedSlabPages > IDLE_KEEP_PAGES && (rt.clock - rt.lastIdleTrimMs > 4000)) {
            rt.lastIdleTrimMs = rt.clock;
            evictHotFramesIfNeeded(true);
          }
        }

        for (let pi = rt.particles.length - 1; pi >= 0; pi--) {
          const ptc = rt.particles[pi];
          ptc.x += ptc.vx * dtSec;
          ptc.y += ptc.vy * dtSec;
          if (ptc.kind !== 'zzz') ptc.vy += 210 * dtSec;
          ptc.life -= ptc.decay * dtSec;
          if (ptc.life <= 0) rt.particles.splice(pi, 1);
        }
      }
      rt.stepFrame = advance;

      function paint(dtMs) {
        if (!packReady() || !ink || !poseCtx) return;
        const c = CLIPS[rt.active];
        const prog = getClipProgress(rt.active, rt.time);
        const useCushion = rt.cushionActive && HD_MAPS.cushion && rt.active === 'land';
        const useFall = (!useCushion) && rt.fallActive && HD_MAPS.fall && rt.active === 'fall';

        const cMax = HD_MAPS.cushion ? (HD_MAPS.cushion.length - 1) : 0;
        const cPosClamped = useCushion ? clamp(rt.cushionPos, 0, cMax) : 0;
        const cIdx0 = useCushion ? Math.floor(cPosClamped) : 0;
        const cIdx1 = useCushion ? Math.min(cMax, cIdx0 + 1) : 0;
        const cFrac = (useCushion && !self.options.reducedMotion) ? (cPosClamped - cIdx0) : 0;

        const fMax = HD_MAPS.fall ? (HD_MAPS.fall.length - 1) : 0;
        const fPosClamped = useFall ? clamp(rt.fallPos, 0, fMax) : 0;
        const fIdx0 = useFall ? Math.floor(fPosClamped) : 0;
        const fIdx1 = useFall ? Math.min(fMax, fIdx0 + 1) : 0;
        const fFrac = (useFall && !self.options.reducedMotion) ? (fPosClamped - fIdx0) : 0;

        const fid0 = useCushion ? HD_MAPS.cushion[cIdx0] : (useFall ? HD_MAPS.fall[fIdx0] : c.frames[prog.i0]);
        const fid1 = useCushion ? HD_MAPS.cushion[cIdx1] : (useFall ? HD_MAPS.fall[fIdx1] : c.frames[prog.i1]);
        const subFrac = useCushion ? cFrac : (useFall ? fFrac : ((rt.active === 'jump' || rt.active === 'success' || rt.active === 'work') ? prog.frac : 0));

        const stillReady = stillImg && stillImg.complete && stillImg.naturalWidth > 0;
        const hairReady = backHairImg && backHairImg.complete && backHairImg.naturalWidth > 0;
        const eyesReady = eyesImg && eyesImg.complete && eyesImg.naturalWidth > 0;

        const gazeActive = rt.active === 'idle' && stillReady && hairReady && eyesReady;
        let blinkAmt = 0.0;
        if (gazeActive && !self.options.reducedMotion) {
          const bCycle = (rt.clock + 2600) % 4400;
          if (bCycle < 210) {
            blinkAmt = Math.pow(Math.sin(Math.PI * (bCycle / 210)), 0.84);
          } else if ((Math.floor((rt.clock + 2600) / 4400) % 3 === 1) && bCycle >= 310 && bCycle < 500) {
            blinkAmt = Math.pow(Math.sin(Math.PI * ((bCycle - 310) / 190)), 0.84);
          }
        }
        const gazeStateKey = gazeActive ? [rt.headX.toFixed(3), rt.headY.toFixed(3), rt.pupilX.toFixed(2), rt.pupilY.toFixed(2), blinkAmt.toFixed(3)].join(',') : '';

        const subKey = (subFrac > 0.02 && fid0 !== fid1) ? subFrac.toFixed(2) : '0';
        const paintKey = rt.active + ':' + (gazeActive ? gazeStateKey : (useCushion ? ('cu:' + cIdx0 + ':' + subKey + ':' + frameReady[fid0]) : (useFall ? ('fl:' + fIdx0 + ':' + subKey + ':' + frameReady[fid0]) : (prog.i0 + ':' + subKey + ':' + String(fid0) + ':' + frameReady[fid0]))));
        if (!rt.dirty && paintKey === rt.lastPaintKey && rt.blend <= 0) return;
        rt.lastPaintKey = paintKey;
        rt.dirty = false;

        ink.clearRect(0, 0, STAGE_W, STAGE_H);

        if (gazeActive) {
          if (gazeStateKey !== rt.lastGazeKey && gazeCacheCtx) {
            gazeCacheCtx.clearRect(0, 0, STAGE_W, STAGE_H);
            let glSurface = null;
            if (rt.gaze === null) {
              try { rt.gaze = makeGaze(HEAD_RIG) || false; } catch (_) { rt.gaze = false; }
            }
            if (rt.gaze) {
              try {
                glSurface = rt.gaze(stillImg, backHairImg, eyesImg, rt.headX, rt.headY, rt.pupilX, rt.pupilY, 1.0, blinkAmt);
              } catch (_) { rt.gaze = false; }
            }
            if (glSurface) {
              gazeCacheCtx.drawImage(glSurface, 0, 0, STAGE_W, STAGE_H);
              rt.lastGazeKey = gazeStateKey;
            } else {
              fallbackPose(stillImg, backHairImg, eyesImg, 1.0, blinkAmt);
              gazeCacheCtx.drawImage(nowImage, 0, 0, STAGE_W, STAGE_H);
              ink.clearRect(0, 0, STAGE_W, STAGE_H);
              rt.lastGazeKey = gazeStateKey;
            }
          }
          ink.drawImage(gazeCache, 0, 0, STAGE_W, STAGE_H);
        } else if (useCushion || useFall) {
          const seqArr = useCushion ? HD_MAPS.cushion : HD_MAPS.fall;
          const sI0 = useCushion ? cIdx0 : fIdx0;
          const sI1 = useCushion ? cIdx1 : fIdx1;
          if (subFrac > 0.02 && fid0 !== fid1 && frameReady[fid1] && scratchCtx) {
            scratchCtx.clearRect(0, 0, STAGE_W, STAGE_H);
            drawPackFrame(scratchCtx, fid0, false, STAGE_W, STAGE_H, seqArr, sI0);
            ink.save();
            ink.globalAlpha = 1.0 - subFrac;
            ink.drawImage(frameScratch, 0, 0);
            scratchCtx.clearRect(0, 0, STAGE_W, STAGE_H);
            drawPackFrame(scratchCtx, fid1, false, STAGE_W, STAGE_H, seqArr, sI1);
            ink.globalCompositeOperation = 'lighter';
            ink.globalAlpha = subFrac;
            ink.drawImage(frameScratch, 0, 0);
            ink.restore();
          } else {
            drawPackFrame(ink, fid0, false, STAGE_W, STAGE_H, seqArr, sI0);
          }
        } else {
          if (subFrac > 0.02 && fid0 !== fid1 && frameReady[fid1] && scratchCtx) {
            scratchCtx.clearRect(0, 0, STAGE_W, STAGE_H);
            drawPackFrame(scratchCtx, fid0, c.mirror, STAGE_W, STAGE_H, c.frames, prog.i0);
            ink.save();
            ink.globalAlpha = 1.0 - subFrac;
            ink.drawImage(frameScratch, 0, 0);
            scratchCtx.clearRect(0, 0, STAGE_W, STAGE_H);
            drawPackFrame(scratchCtx, fid1, c.mirror, STAGE_W, STAGE_H, c.frames, prog.i1);
            ink.globalCompositeOperation = 'lighter';
            ink.globalAlpha = subFrac;
            ink.drawImage(frameScratch, 0, 0);
            ink.restore();
          } else {
            drawPackFrame(ink, fid0, c.mirror, STAGE_W, STAGE_H, c.frames, prog.i0);
          }
        }

        if (lastValidCtx) {
          lastValidCtx.clearRect(0, 0, STAGE_W, STAGE_H);
          lastValidCtx.drawImage(nowImage, 0, 0);
          rt.hasLastValidFrame = true;
        }

        poseCtx.clearRect(0, 0, STAGE_W, STAGE_H);
        rt.blend = Math.max(0, rt.blend - dtMs);
        if (rt.blend > 0 && rt.transition > 0) {
          const t = ease(1 - rt.blend / rt.transition);
          poseCtx.save();
          poseCtx.globalAlpha = 1.0 - t;
          poseCtx.drawImage(previous, 0, 0);
          poseCtx.globalCompositeOperation = 'lighter';
          poseCtx.globalAlpha = t;
          poseCtx.drawImage(nowImage, 0, 0);
          poseCtx.restore();
        } else {
          poseCtx.drawImage(nowImage, 0, 0);
        }

        if (!rt.hasPaint) {
          rt.hasPaint = true;
          stage.style.visibility = 'visible';
          self._emitState();
        }
      }

      function paintOverlay() {
        if (!oCtx) return;
        const hasEdge = rt.dragging && !!rt.dockPreviewEdge;
        const hasBub = rt.bubbleTimer > 0 && !!rt.bubbleText;
        const hasAny = hasEdge || hasBub || rt.particles.length > 0;
        if (!hasAny) {
          if (rt.overlayHadContent) {
            oCtx.clearRect(0, 0, rt.width, rt.height);
            rt.overlayHadContent = false;
          }
          return;
        }
        rt.overlayHadContent = true;
        oCtx.clearRect(0, 0, rt.width, rt.height);

        const isLightTheme = self.options.theme === 'light';

        if (hasEdge) {
          const isL = rt.dockPreviewEdge === 'left';
          const cySnap = clamp(rt.y, 125 * rt.scale, Math.max(130 * rt.scale, rt.height - 135 * rt.scale));
          const pillH = Math.round(168 * rt.scale);
          const pillY = cySnap - pillH * 0.55;
          oCtx.save();
          const grad = oCtx.createLinearGradient(isL ? 0 : rt.width, 0, isL ? 44 : rt.width - 44, 0);
          grad.addColorStop(0, isLightTheme ? 'rgba(26,115,232,0.20)' : 'rgba(217,70,239,0.42)');
          grad.addColorStop(1, isLightTheme ? 'rgba(26,115,232,0.0)' : 'rgba(139,92,246,0.0)');
          oCtx.fillStyle = grad;
          oCtx.fillRect(isL ? 0 : rt.width - 44, Math.max(0, pillY - 36), 44, pillH + 72);
          oCtx.fillStyle = isLightTheme ? '#1a73e8' : 'rgba(240,171,252,0.92)';
          drawRoundedRect(oCtx, isL ? 3 : rt.width - (isLightTheme ? 7 : 8), pillY, isLightTheme ? 4 : 5, pillH, 3);
          oCtx.fill();
          oCtx.restore();
        }

        if (hasBub) {
          oCtx.save();
          oCtx.globalAlpha = Math.min(1, rt.bubbleTimer * 2.2);
          oCtx.font = isLightTheme
            ? '500 13px "Google Sans", "Roboto", "PingFang SC", "Noto Sans SC", sans-serif'
            : '500 13px "Google Sans", "Inter", "PingFang SC", "Microsoft YaHei", sans-serif';
          const maxW = Math.min(260, rt.width - 36);
          const m = oCtx.measureText(rt.bubbleText);
          const twoLine = m.width > maxW;
          const mid = Math.ceil(rt.bubbleText.length * 0.52);
          const l1 = twoLine ? rt.bubbleText.slice(0, mid) : rt.bubbleText;
          const l2 = twoLine ? rt.bubbleText.slice(mid) : '';
          const cwTxt = twoLine ? Math.max(oCtx.measureText(l1).width, oCtx.measureText(l2).width) : m.width;
          const padX = 14;
          const bw = Math.max(82, cwTxt + padX * 2);
          const bh = twoLine ? 48 : 34;
          const bubCenterX = rt.docked ? (rt.docked === 'left' ? 115 : rt.width - 115) : rt.x;
          const bx = clamp(bubCenterX - bw * 0.5, 12, rt.width - bw - 12);
          const by = Math.max(20, rt.y - 368 * rt.scale - bh);

          oCtx.shadowColor = isLightTheme ? 'rgba(60,64,67,0.18)' : 'rgba(0,0,0,0.36)';
          oCtx.shadowBlur = 12;
          oCtx.shadowOffsetY = 3;
          oCtx.fillStyle = isLightTheme ? '#ffffff' : 'rgba(28,30,36,0.95)';
          oCtx.strokeStyle = isLightTheme ? '#dadce0' : 'rgba(255,255,255,0.18)';
          oCtx.lineWidth = 1;
          drawRoundedRect(oCtx, bx, by, bw, bh, 16);
          oCtx.fill();
          oCtx.shadowColor = 'transparent';
          oCtx.shadowBlur = 0;
          oCtx.shadowOffsetY = 0;
          oCtx.stroke();

          const tipX = clamp(bubCenterX, bx + 16, bx + bw - 16);
          oCtx.beginPath();
          oCtx.moveTo(tipX - 5, by + bh);
          oCtx.lineTo(tipX, by + bh + 6);
          oCtx.lineTo(tipX + 5, by + bh);
          oCtx.closePath();
          oCtx.fill();
          oCtx.beginPath();
          oCtx.moveTo(tipX - 5, by + bh);
          oCtx.lineTo(tipX, by + bh + 6);
          oCtx.lineTo(tipX + 5, by + bh);
          oCtx.stroke();

          oCtx.fillStyle = isLightTheme ? '#202124' : '#f1f3f4';
          oCtx.textBaseline = 'middle';
          if (!twoLine) {
            oCtx.fillText(l1, bx + padX, by + bh * 0.5);
          } else {
            oCtx.fillText(l1, bx + padX, by + 16);
            oCtx.fillText(l2, bx + padX, by + 33);
          }
          oCtx.restore();
        }

        for (let pi = 0; pi < rt.particles.length; pi++) {
          const ptc = rt.particles[pi];
          oCtx.save();
          oCtx.globalAlpha = clamp(ptc.life, 0, 1);
          if (ptc.kind === 'dust') {
            oCtx.fillStyle = isLightTheme ? 'rgba(95,99,104,0.32)' : 'rgba(216,180,254,0.50)';
            oCtx.beginPath();
            oCtx.arc(ptc.x, ptc.y, ptc.size * ptc.life, 0, Math.PI * 2);
            oCtx.fill();
          } else {
            oCtx.font = Math.round(ptc.size) + 'px sans-serif';
            const gl = ptc.kind === 'heart' ? '💖' : (ptc.kind === 'zzz' ? '💤' : '✨');
            oCtx.fillText(gl, ptc.x, ptc.y);
          }
          oCtx.restore();
        }
      }

      rt.tick = function (now) {
        if (!self.mounted || self.destroyed) return;
        const dtMs = Math.min(55, (now - rt.lastNow) || 16.67);
        rt.lastNow = now;
        rt.clock += dtMs;
        rt.quiet += dtMs;
        advance(dtMs);
        updateLook(dtMs);
        position();
        paint(dtMs);
        paintOverlay();
        self.animFrameId = requestAnimationFrame(rt.tick);
      };

      rt.startLoop = function () {
        if (self.animFrameId || typeof requestAnimationFrame !== 'function') return;
        rt.lastNow = typeof performance !== 'undefined' ? performance.now() : Date.now();
        self.animFrameId = requestAnimationFrame(rt.tick);
      };

      rt.stopLoop = function () {
        if (self.animFrameId && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(self.animFrameId);
        }
        self.animFrameId = 0;
      };

      rt.disposeResources = function () {
        rt.stopLoop();
        rt.gopQueue.length = 0;
        rt.gopListeners.length = 0;
        if (rt.gaze && typeof rt.gaze.dispose === 'function') rt.gaze.dispose();
        rt.gaze = null;
        if (rt.bakeFrame && typeof rt.bakeFrame.dispose === 'function') rt.bakeFrame.dispose();
        rt.bakeFrame = null;
        for (let p = 0; p < slabPages.length; p++) {
          if (slabPages[p]) {
            slabPages[p].width = 0;
            slabPages[p].height = 0;
            slabPages[p] = null;
            slabCtxs[p] = null;
          }
        }
        [softLayer, nowImage, previous, frameScratch, gazeCache, lastValidFrame, poseCanvas, overlayCanvas].forEach((c) => {
          if (c) { c.width = 0; c.height = 0; }
        });
      };
    }

    _bindEvents() {
      const self = this;
      const rt = this._rt;
      const { root, petEl, hit, bar } = this.dom;

      const clearHoldPrewarm = () => {
        if (self.holdLovePrewarmTimer) {
          clearTimeout(self.holdLovePrewarmTimer);
          self.holdLovePrewarmTimer = 0;
        }
      };

      this._bound.onBarEnter = () => { rt.pointerOverHud = true; };
      this._bound.onBarLeave = () => { rt.pointerOverHud = false; };
      bar.addEventListener('pointerenter', this._bound.onBarEnter);
      bar.addEventListener('pointerleave', this._bound.onBarLeave);

      this._bound.onHitDown = (e) => {
        if (e.button !== 0 || rt.press) return;
        self._ensureAudio();
        rt.quiet = 0;
        rt.vy = 0;
        if (hit.setPointerCapture) {
          try { hit.setPointerCapture(e.pointerId); } catch (_) {}
        }
        rt.press = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: rt.x - e.clientX, dy: rt.y - e.clientY, when: rt.clock };
        clearHoldPrewarm();
        self.holdLovePrewarmTimer = setTimeout(() => {
          self.holdLovePrewarmTimer = 0;
          if (rt.press && !rt.dragging && !rt.docked) rt.requestClipWindow('love', 0, 18, false);
        }, 260);
      };

      this._bound.onWindowMove = (e) => {
        const dxG = (e.clientX - rt.x) / Math.max(0.2, rt.scale);
        const dyG = (e.clientY - rt.y) / Math.max(0.2, rt.scale) + 265;
        const nearDist = Math.hypot(dxG, dyG);
        const maxR = Number(self.options.gazeRadius);
        const nearPet = !Number.isFinite(maxR) || maxR <= 0 || nearDist <= maxR;
        if (nearPet && rt.active !== 'sleep') {
          rt.quiet = 0;
        }
        if (!rt.press && !rt.docked && e.pointerType !== 'touch') {
          if (nearPet) rt.lastMouse = rt.clock;
          rt.mouseX = e.clientX;
          rt.mouseY = e.clientY;
        }
        if (!rt.press || e.pointerId !== rt.press.id) return;

        const computePerchPreview = () => {
          if (!rt.dragging || rt.docked || rt.dockPreviewEdge || !self.options.dockTargetSelector) return false;
          const tRect = findVisibleTargetRect(self.options.dockTargetSelector);
          return !!(tRect && rt.x >= tRect.left + 16 && rt.x <= tRect.right - 16 && Math.abs(rt.y - tRect.top) <= 88);
        };

        const p = rt.press;
        let dragStarted = false;
        if (!rt.dragging && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 5) {
          clearHoldPrewarm();
          rt.dragging = true;
          dragStarted = true;
          rt.pointerOverHud = false;
          rt.manualSleep = false;
          root.classList.add('xdp-dragging');
          rt.wakeNext = null;
          rt.deskNext = null;
          rt.pendingAction = null;
          p.dx = rt.x - e.clientX;
          p.dy = rt.y - e.clientY;
          if (rt.docked) {
            rt.dockDragSlide = true;
          } else {
            rt.dockDragSlide = false;
            self.perched = false;
            self.perchOffsetX = null;
            const alreadyHeld = (rt.active === 'held');
            rt.fallActive = false;
            rt.cushionActive = false;
            if (alreadyHeld) rt.begin('held', 1.0, 0);
            else rt.begin('lift', 1.0, 26);
          }
        }
        if (rt.dragging) {
          if (rt.docked && rt.dockDragSlide) {
            const distFromEdge = rt.docked === 'left' ? e.clientX : (rt.width - e.clientX);
            if (distFromEdge <= 84) {
              const prevEdge = rt.dockPreviewEdge;
              const prevPerch = rt.perchPreview;
              rt.y = clamp(e.clientY + p.dy, 125 * rt.scale, Math.max(130 * rt.scale, rt.height - 135 * rt.scale));
              rt.dockPreviewEdge = rt.docked;
              rt.perchPreview = false;
              rt.position();
              if (dragStarted || rt.dockPreviewEdge !== prevEdge || rt.perchPreview !== prevPerch) self._emitState();
              return;
            }
            rt.docked = '';
            rt.dockDragSlide = false;
            rt.dockPreviewEdge = '';
            rt.perchPreview = false;
            petEl.classList.remove('xdp-peek');
            p.dx = 0;
            p.dy = 150 * rt.scale;
            rt.fallActive = false;
            rt.cushionActive = false;
            rt.begin('lift', 1.0, 26);
            dragStarted = true;
          }
          const prevEdge = rt.dockPreviewEdge;
          const prevPerch = rt.perchPreview;
          rt.x = clamp(e.clientX + p.dx, 0, rt.width);
          rt.y = clamp(e.clientY + p.dy, 125 * rt.scale, Math.max(rt.height - 8, rt.ground));
          if (self.options.edgeSnap && (e.clientX <= 64 || rt.x <= 52)) rt.dockPreviewEdge = 'left';
          else if (self.options.edgeSnap && (e.clientX >= rt.width - 64 || rt.x >= rt.width - 52)) rt.dockPreviewEdge = 'right';
          else rt.dockPreviewEdge = '';
          rt.perchPreview = computePerchPreview();
          rt.position();
          if (dragStarted || rt.dockPreviewEdge !== prevEdge || rt.perchPreview !== prevPerch) self._emitState();
        }
      };

      this._bound.finishPress = (e) => {
        if (!rt.press || rt.press.id !== e.pointerId) return;
        clearHoldPrewarm();
        const heldPress = rt.press;
        rt.press = null;
        if (typeof hit.blur === 'function') hit.blur();
        root.classList.remove('xdp-dragging');
        if (hit.hasPointerCapture && hit.hasPointerCapture(e.pointerId)) {
          try { hit.releasePointerCapture(e.pointerId); } catch (_) {}
        }

        if (rt.dragging) {
          rt.dragging = false;
          const snapEdge = rt.dockPreviewEdge;
          rt.dockPreviewEdge = '';
          rt.perchPreview = false;
          if (rt.docked && rt.dockDragSlide) {
            rt.dockDragSlide = false;
            rt.position();
            self._emitState();
            return;
          }
          rt.dockDragSlide = false;
          if (e.type === 'pointerup' && self.options.edgeSnap && (snapEdge || e.clientX <= 64 || e.clientX >= rt.width - 64)) {
            const targetEdge = snapEdge || (e.clientX <= 64 ? 'left' : 'right');
            rt.dock(targetEdge, e.clientY);
          } else {
            rt.drop();
          }
        } else if (e.type === 'pointerup') {
          if (rt.docked) { rt.undock(); return; }
          if (rt.leaveSeated(null)) return;
          const quickFade = (rt.active === 'idle' && (Math.abs(rt.headX) + Math.abs(rt.headY) < 0.08)) ? 18 : 45;
          if (rt.clock - rt.tapTime < 340) {
            rt.tapTime = -500;
            rt.triggerJumpSeamless();
            rt.spawnParticles(rt.x, rt.y - 60 * rt.scale, 'sparkle', 7);
            self._playSfx('launch');
          } else {
            rt.tapTime = rt.clock;
            if (rt.clock - heldPress.when > 560) {
              rt.begin('love', 1.0, quickFade);
              rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 8);
              self._playSfx('heart');
            } else {
              if (rt.active === 'wave' && rt.time > 350 && rt.time < 1600) {
                rt.time = 520;
                rt.dirty = true;
              } else {
                rt.begin('wave', 1.0, quickFade);
              }
              self._playSfx('pop');
            }
          }
        }
      };

      this._bound.onContextMenu = (e) => {
        e.preventDefault();
        if (!rt.dragging && !rt.docked && !rt.press) {
          self._ensureAudio();
          if (rt.leaveSeated(() => { rt.begin('success', 1.0, 50); })) return;
          rt.begin('success', 1.0, 50);
          rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 7);
          self._playSfx('heart');
        }
      };

      this._bound.onDocLeave = () => { rt.lastMouse = -9999; };
      this._bound.onResize = () => { rt.layout(false); };
      this._bound.onVisibility = () => {
        if (document.hidden) rt.stopLoop();
        else rt.startLoop();
      };

      this._bound.onKeyDown = (e) => {
        if (!self.options.keyboardControls) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
        if (e.metaKey || e.ctrlKey || e.altKey || rt.dragging || rt.press || e.repeat) return;
        const k = e.key.toLowerCase();
        if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ', 'enter', 'escape', 's', 'w', 't', 'h', 'l', 'e'].indexOf(k) === -1) return;
        e.preventDefault();
        self._ensureAudio();
        rt.quiet = 0;
        if (k === 'e') { self.play('peek'); return; }
        if (rt.docked) { rt.undock(); return; }
        if (k === 'escape') { self.resetPosition(); return; }
        if (k === 'w') { self.play('work'); return; }
        if (k === 's') { self.play('sleep'); return; }
        if (rt.leaveSeated(null)) return;
        if (k === 'arrowleft' || k === 'arrowright') rt.moveTo(rt.x + (k === 'arrowleft' ? -1 : 1) * Math.min(185 * rt.scale, rt.width * 0.3));
        else if (k === 'arrowup' || k === 'arrowdown') { rt.begin('idle', 1, 45); rt.lookOverride = { x: 0, y: k === 'arrowup' ? -0.52 : 0.52, timer: 2000 }; }
        else if (k === ' ') self.play('jump');
        else if (k === 'enter') self.play('wave');
        else if (k === 't') self.play('think');
        else if (k === 'h') self.play('success');
        else if (k === 'l') self.play('love');
      };

      hit.addEventListener('pointerdown', this._bound.onHitDown);
      hit.addEventListener('pointerup', this._bound.finishPress);
      hit.addEventListener('pointercancel', this._bound.finishPress);
      hit.addEventListener('lostpointercapture', this._bound.finishPress);
      hit.addEventListener('contextmenu', this._bound.onContextMenu);
      window.addEventListener('pointermove', this._bound.onWindowMove);
      window.addEventListener('resize', this._bound.onResize);
      window.addEventListener('keydown', this._bound.onKeyDown);
      document.addEventListener('pointerleave', this._bound.onDocLeave);
      document.addEventListener('visibilitychange', this._bound.onVisibility);

      if (this.options.dockTargetSelector && typeof setInterval === 'function') {
        this.perchSyncTimer = setInterval(() => {
          if (self.perched && !rt.dragging && self.mounted && !self.destroyed) {
            const tRect = findVisibleTargetRect(self.options.dockTargetSelector);
            if (!tRect) {
              self.perched = false;
              self.perchOffsetX = null;
              rt.drop();
            } else {
              const nextG = Math.round(tRect.top + 10);
              const isWalking = rt.active.indexOf('walk-') === 0 || rt.active.indexOf('turn-') === 0 || rt.active.indexOf('return-') === 0;
              if (isWalking) {
                const dLeft = tRect.left - (rt.perchRectLeft || tRect.left);
                let changed = false;
                if (Math.abs(dLeft) > 0.5) {
                  rt.perchRectLeft = tRect.left;
                  rt.x = clamp(rt.x + dLeft, tRect.left + 28, tRect.right - 28);
                  rt.destination = clamp(rt.destination + dLeft, tRect.left + 28, tRect.right - 28);
                  changed = true;
                }
                if (Math.abs(nextG - rt.ground) > 0.5) {
                  rt.ground = nextG;
                  if (rt.active !== 'fall') rt.y = rt.ground;
                  changed = true;
                }
                if (changed) rt.position();
              } else {
                rt.perchRectLeft = tRect.left;
                const offX = typeof self.perchOffsetX === 'number' ? self.perchOffsetX : (tRect.width - 110 * rt.scale);
                const nextX = clamp(tRect.left + offX, tRect.left + 28, tRect.right - 28);
                if (Math.abs(nextG - rt.ground) > 0.5 || Math.abs(nextX - rt.x) > 0.5) {
                  rt.ground = nextG;
                  rt.x = nextX;
                  if (rt.active !== 'fall') rt.y = rt.ground;
                  rt.position();
                }
              }
            }
          }
        }, 250);
      }
    }

    play(actionKey) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      this._ensureAudio();
      rt.quiet = 0;

      if (actionKey === 'peek' || actionKey === 'peek-demo') {
        if (rt.docked) { rt.undock(); return this; }
        const targetE = rt.x <= rt.width * 0.5 ? 'left' : 'right';
        if (rt.leaveSeated(() => rt.dock(targetE, rt.ground - 155 * rt.scale))) return this;
        rt.dock(targetE, rt.ground - 155 * rt.scale);
        return this;
      }
      if (rt.docked) rt.undock();

      if (actionKey === 'walk' || actionKey === 'walk-demo') {
        if (this.perched && this.options.dockTargetSelector) {
          const tRect = findVisibleTargetRect(this.options.dockTargetSelector);
          if (tRect) {
            const mid = tRect.left + tRect.width * 0.5;
            const dir = rt.x > mid + 24 ? -1 : (rt.x < mid - 24 ? 1 : (Math.random() < 0.5 ? -1 : 1));
            const step = Math.min(185 * rt.scale, Math.max(60, tRect.width * 0.36));
            rt.moveTo(rt.x + dir * step);
            return this;
          }
        }
        const dir = (rt.x > rt.width * 0.55) ? -1 : ((rt.x < rt.width * 0.45) ? 1 : (Math.random() < 0.5 ? -1 : 1));
        rt.moveTo(rt.x + dir * Math.min(220 * rt.scale, rt.width * 0.34));
        return this;
      }
      if (actionKey === 'work') {
        if (rt.active === 'work') { rt.leaveDesk(null); return this; }
        if (rt.leaveSeated(() => rt.startWork(false))) return this;
        rt.startWork(false);
        return this;
      }
      if (actionKey === 'sleep') {
        if (rt.active === 'sleep') { rt.leaveBed(null); return this; }
        const startSleep = () => { rt.manualSleep = true; rt.begin('sleep', 1.0, 55); };
        if (rt.leaveSeated(startSleep)) return this;
        startSleep();
        return this;
      }
      if (actionKey === 'idle') {
        if (rt.leaveSeated(null)) return this;
        rt.settle();
        return this;
      }
      const clipKey = this.CLIPS[actionKey] ? actionKey : 'wave';
      const isSeatedPose = rt.active === 'work' || rt.active === 'work-out' || rt.active === 'sleep' || rt.active === 'wake';
      if (isSeatedPose && clipKey !== 'jump') {
        rt.requestClipWindow(clipKey, 0, 44, true);
      }
      const fireClip = () => {
        if (clipKey === 'jump') {
          this._playSfx('launch');
          rt.triggerJumpSeamless();
          rt.spawnParticles(rt.x, rt.y - 60 * rt.scale, 'sparkle', 6);
          return;
        }
        const onStart = clipKey === 'love'
          ? () => {
              rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 8);
              this._playSfx('heart');
            }
          : () => { this._playSfx('pop'); };
        rt.begin(clipKey, 1.0, 55, onStart);
      };
      if (rt.leaveSeated(fireClip)) return this;
      fireClip();
      return this;
    }

    say(text, durationMs = 3200) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      const lang = resolveLang(this.options.lang);
      const pool = lang === 'zh' ? MURMURS_ZH : MURMURS_EN;
      const txt = String(text || '').trim() || pool[Math.floor(Math.random() * pool.length)];
      if (rt.docked) rt.undock();
      rt.bubbleText = txt;
      rt.bubbleTimer = Math.max(0.5, Number(durationMs || 3200) / 1000);
      this._ensureAudio();
      this._playSfx('pop');
      if (rt.active === 'work' || rt.active === 'work-out' || rt.active === 'sleep' || rt.active === 'wake') {
        rt.requestClipWindow('talk', 0, 44, true);
      }
      if (rt.leaveSeated(() => rt.begin('talk', 1.0, 55))) return this;
      rt.begin('talk', 1.0, 55);
      return this;
    }

    walkTo(targetX) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      this._rt.quiet = 0;
      this._rt.moveTo(Number(targetX));
      return this;
    }

    dock(edge, atY) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      this._rt.dock(edge === 'left' ? 'left' : 'right', atY);
      return this;
    }

    undock() {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      if (this._rt.docked) this._rt.undock();
      return this;
    }

    perch(offsetRatio = 0.5) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      if (rt.docked) rt.undock();
      rt.wakeNext = null;
      rt.deskNext = null;
      rt.pendingAction = null;
      const tRect = findVisibleTargetRect(this.options.dockTargetSelector);
      if (!tRect) return this.resetPosition();
      this.perched = true;
      rt.perchRectLeft = tRect.left;
      const ratio = clamp(Number.isFinite(Number(offsetRatio)) ? Number(offsetRatio) : 0.5, 0.12, 0.88);
      this.perchOffsetX = clamp(tRect.width * ratio, 28, Math.max(28, tRect.width - 28));
      rt.x = tRect.left + this.perchOffsetX;
      rt.ground = Math.round(tRect.top + 10);
      rt.y = Math.max(125 * rt.scale, rt.ground - Math.min(44, 48 * rt.scale));
      rt.vy = 0;
      rt.drop();
      return this;
    }

    resetPosition() {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      rt.wakeNext = null;
      rt.deskNext = null;
      rt.pendingAction = null;
      this.perched = false;
      this.perchOffsetX = null;
      if (rt.docked) rt.undock();
      rt.layout(true);
      rt.settle();
      return this;
    }

    reactTyping(combo = 1) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      rt.quiet = 0;
      if (rt.dragging || rt.docked) return this;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (rt.active === 'work' && combo >= 3) {
        rt.workAutoExitAt = rt.clock + 7000;
      }
      if (now - this.lastComboReactionAt < 1400) return this;
      this.lastComboReactionAt = now;

      if (combo >= 10) {
        if (rt.leaveSeated(() => {
          rt.begin('success', 1.0, 45);
          rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'sparkle', 7);
        })) return this;
        rt.begin('success', 1.0, 45);
        rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'sparkle', 7);
      } else if (combo >= 5) {
        if (rt.leaveSeated(() => {
          rt.begin('love', 1.0, 45);
          rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 6);
        })) return this;
        rt.begin('love', 1.0, 45);
        rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 6);
      } else if (combo >= 3) {
        if (rt.active === 'idle') rt.startWork(true, 7000);
        else if (rt.active === 'sleep') rt.leaveBed(() => rt.startWork(true, 7000));
      }
      return this;
    }

    reactSend() {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      rt.quiet = 0;
      if (rt.dragging || rt.docked) return this;
      const celebrate = () => {
        const clip = rt.active === 'success' ? 'wave' : 'success';
        rt.begin(clip, 1.0, 45);
        rt.spawnParticles(rt.x, rt.y - 160 * rt.scale, 'heart', 6);
        this._playSfx('heart');
      };
      if (rt.leaveSeated(celebrate)) return this;
      celebrate();
      return this;
    }

    _clearAgentTimers() {
      if (this._agentDebounceTimer) { clearTimeout(this._agentDebounceTimer); this._agentDebounceTimer = 0; }
      if (this._agentHoldTimer) { clearTimeout(this._agentHoldTimer); this._agentHoldTimer = 0; }
      this._pendingAgentUpdate = null;
    }

    setAgentState(phase, meta = {}) {
      if (!this.mounted || this.destroyed || !this._rt) return this;
      const rt = this._rt;
      const validPhases = ['idle', 'thinking', 'working', 'streaming', 'waiting', 'retry', 'success', 'error', 'aborted'];
      const normalized = validPhases.indexOf(phase) >= 0 ? phase : 'idle';
      this.agentState = normalized;
      if (normalized !== 'idle') rt.quiet = 0;

      const msg = meta && typeof meta.message === 'string' ? meta.message.trim() : '';
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const urgent = normalized === 'waiting' || normalized === 'success' || normalized === 'error' || normalized === 'aborted';
      const forced = !!(meta && (meta.immediate || meta.force)) || this.options.agentOrganic === false;
      const cd = this._agentCooldowns;
      const roll = () => (typeof this.options.agentRandom === 'function' ? this.options.agentRandom() : Math.random());

      const emitBubble = (bubblePhase, forceUrgent) => {
        if (!msg) return;
        const phaseChanged = bubblePhase !== this.lastAgentBubblePhase;
        const allowBubble = forceUrgent ||
          (meta && meta.immediate) ||
          this.lastAgentBubbleAt === 0 ||
          (phaseChanged && msg !== this.lastAgentBubbleText) ||
          (msg !== this.lastAgentBubbleText && (now - this.lastAgentBubbleAt >= 3200)) ||
          (now - this.lastAgentBubbleAt >= 6500);
        if (allowBubble) {
          this.lastAgentBubbleAt = now;
          this.lastAgentBubbleText = msg;
          this.lastAgentBubblePhase = bubblePhase;
          rt.bubbleText = msg;
          rt.bubbleTimer = Math.max(1.4, Number(meta && meta.durationMsBubble ? meta.durationMsBubble : (forceUrgent ? 3600 : 3000)) / 1000);
        }
      };

      if (rt.dragging) {
        this._emitState();
        return this;
      }

      if (rt.docked) {
        rt.agentActive = (normalized === 'thinking' || normalized === 'working' || normalized === 'streaming' || normalized === 'waiting' || normalized === 'retry');
        this._emitState();
        return this;
      }

      // Manual sleep persists until the user wakes Xiaodou or an explicit immediate/forced call occurs.
      if (rt.active === 'sleep' && rt.manualSleep && !forced) {
        rt.agentActive = (normalized === 'thinking' || normalized === 'working' || normalized === 'streaming' || normalized === 'waiting' || normalized === 'retry');
        this._emitState();
        return this;
      }

      // Organic probabilistic & cooldown gating so frequent phases feel natural instead of 100% robotic.
      if (normalized === 'thinking') {
        if (rt.active === 'work' || rt.active === 'think') {
          rt.agentActive = true;
          this._emitState();
          return this;
        }
        if (!forced && !((now - cd.thinking >= 18000) && (now - cd.anyPose >= 10000) && (roll() < 0.40))) {
          rt.agentActive = true;
          this._emitState();
          return this;
        }
        emitBubble('thinking', false);
      } else if (normalized === 'working') {
        if (rt.active === 'work') {
          rt.agentActive = true;
          if (forced || ((now - this.lastAgentBubbleAt >= 6000) && roll() < 0.50)) {
            emitBubble('working', false);
          }
          this._emitState();
          return this;
        }
        if (!forced && !((now - cd.workEnded >= 12000) && (roll() < 0.65))) {
          rt.agentActive = true;
          this._emitState();
          return this;
        }
        emitBubble('working', false);
      } else if (normalized === 'streaming') {
        if (rt.active === 'work') {
          rt.agentActive = true;
          this._emitState();
          return this;
        }
        if (!forced && !((now - cd.streaming >= 18000) && (now - cd.anyPose >= 10000) && (roll() < 0.40))) {
          rt.agentActive = true;
          this._emitState();
          return this;
        }
        emitBubble('streaming', false);
      } else if (normalized === 'waiting') {
        emitBubble('waiting', true);
      } else if (normalized === 'retry') {
        if (forced || ((now - cd.retry >= 10000) && (roll() < 0.45))) {
          cd.retry = now;
          emitBubble('retry', false);
        }
        rt.agentActive = true;
        this._emitState();
        return this;
      } else if (normalized === 'success') {
        const longTurn = Number(meta && meta.durationMs) >= 4500;
        const shouldCelebrate = forced || ((now - cd.success >= 25000) && (roll() < (longTurn ? 0.50 : 0.30)));
        if (!shouldCelebrate) {
          this._clearAgentTimers();
          rt.agentActive = false;
          rt.workAutoExitAt = 0;
          this._agentReactedThisTurn = false;
          if (rt.active === 'work') {
            cd.workEnded = now;
            rt.leaveDesk(null);
          }
          this._emitState();
          return this;
        }
        emitBubble('success', true);
      } else if (normalized === 'error') {
        const shouldReactErr = forced || ((now - cd.error >= 18000) && (roll() < 0.65));
        if (!shouldReactErr) {
          this._clearAgentTimers();
          rt.agentActive = false;
          rt.workAutoExitAt = 0;
          this._agentReactedThisTurn = false;
          if (rt.active === 'work') {
            cd.workEnded = now;
            rt.leaveDesk(null);
          }
          this._emitState();
          return this;
        }
        emitBubble('error', true);
      } else if (normalized === 'aborted') {
        if (forced || this._agentReactedThisTurn) {
          emitBubble('aborted', true);
        }
        this._agentReactedThisTurn = false;
      } else {
        this._agentReactedThisTurn = false;
      }

      const applyPose = (targetPhase, targetMeta) => {
        if (!this.mounted || this.destroyed || !this._rt) return;
        const r = this._rt;
        const ts = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (targetPhase === 'thinking') {
          r.agentActive = true;
          r.workAutoExitAt = 0;
          cd.thinking = ts;
          cd.anyPose = ts;
          this._agentReactedThisTurn = true;
          if (r.active !== 'work' && r.active !== 'think') {
            this._agentPoseLockedUntil = ts + 1600;
            const goThink = () => r.begin('think', 1.0, 68);
            if (!r.leaveBed(goThink)) goThink();
          }
        } else if (targetPhase === 'working') {
          r.agentActive = true;
          r.workAutoExitAt = 0;
          cd.working = ts;
          cd.anyPose = ts;
          this._agentReactedThisTurn = true;
          if (r.active !== 'work') {
            this._agentPoseLockedUntil = ts + 2200;
            const goWork = () => {
              r.workAutoExitAt = 0;
              r.begin('work', 1.0, 68);
            };
            if (!r.leaveBed(goWork)) goWork();
          }
        } else if (targetPhase === 'streaming') {
          r.agentActive = true;
          r.workAutoExitAt = 0;
          cd.streaming = ts;
          cd.anyPose = ts;
          this._agentReactedThisTurn = true;
          if (r.active === 'work') {
            // Keep seated in laptop pose while streaming output to avoid jarring stand-up transitions.
          } else if (r.active !== 'talk') {
            this._agentPoseLockedUntil = ts + 1600;
            const goTalk = () => r.begin('talk', 1.0, 68);
            if (!r.leaveBed(goTalk)) goTalk();
          }
        } else if (targetPhase === 'waiting') {
          r.agentActive = true;
          r.workAutoExitAt = 0;
          cd.anyPose = ts;
          if (r.active === 'work') cd.workEnded = ts;
          this._agentReactedThisTurn = true;
          this._agentPoseLockedUntil = ts + 1600;
          const goWait = () => r.begin('wave', 1.0, 68);
          if (!r.leaveSeated(goWait)) goWait();
        } else if (targetPhase === 'retry') {
          r.agentActive = true;
          r.workAutoExitAt = 0;
        } else if (targetPhase === 'success') {
          r.agentActive = false;
          r.workAutoExitAt = 0;
          cd.success = ts;
          cd.anyPose = ts;
          if (r.active === 'work') cd.workEnded = ts;
          this._agentReactedThisTurn = false;
          const longTurn = Number(targetMeta && targetMeta.durationMs) >= 4500;
          const clip = longTurn ? 'success' : 'love';
          const goSuccess = () => {
            r.begin(clip, 1.0, 68, () => {
              r.spawnParticles(r.x, r.y - 160 * r.scale, longTurn ? 'sparkle' : 'heart', 7);
            });
          };
          if (!r.leaveSeated(goSuccess)) goSuccess();
        } else if (targetPhase === 'error') {
          r.agentActive = false;
          r.workAutoExitAt = 0;
          cd.error = ts;
          cd.anyPose = ts;
          if (r.active === 'work') cd.workEnded = ts;
          this._agentReactedThisTurn = false;
          const goErr = () => r.begin('think', 1.0, 68);
          if (!r.leaveSeated(goErr)) goErr();
        } else {
          r.agentActive = false;
          r.workAutoExitAt = 0;
          this._agentReactedThisTurn = false;
          if (r.active === 'work') {
            cd.workEnded = ts;
            r.leaveDesk(null);
          }
        }
        this._emitState();
      };

      const scheduleFlushAt = (waitMs) => {
        if (this._agentHoldTimer) { clearTimeout(this._agentHoldTimer); this._agentHoldTimer = 0; }
        this._agentHoldTimer = setTimeout(() => {
          this._agentHoldTimer = 0;
          const pending = this._pendingAgentUpdate;
          this._pendingAgentUpdate = null;
          if (pending) applyPose(pending.phase, pending.meta);
        }, Math.max(40, waitMs));
      };

      if (meta && meta.immediate) {
        this._clearAgentTimers();
        applyPose(normalized, meta);
        return this;
      }

      if (urgent) {
        if (this._agentDebounceTimer) { clearTimeout(this._agentDebounceTimer); this._agentDebounceTimer = 0; }
        this._pendingAgentUpdate = null;
        if (this._agentHoldTimer) { clearTimeout(this._agentHoldTimer); this._agentHoldTimer = 0; }
        const rem = this._agentPoseLockedUntil - now;
        // Let very brief pose settle slightly before finishing so transitions stay graceful.
        if (rem > 1400 && (normalized === 'success' || normalized === 'aborted' || normalized === 'error')) {
          this._pendingAgentUpdate = { phase: normalized, meta };
          scheduleFlushAt(Math.min(500, rem - 1200));
        } else {
          applyPose(normalized, meta);
        }
        this._emitState();
        return this;
      }

      // Skip transient 'think' if a tool/work call follows right away.
      if (normalized === 'thinking' && rt.active !== 'work' && rt.active !== 'think') {
        rt.agentActive = true;
        if (this._agentDebounceTimer) clearTimeout(this._agentDebounceTimer);
        this._pendingAgentUpdate = { phase: normalized, meta };
        this._agentDebounceTimer = setTimeout(() => {
          this._agentDebounceTimer = 0;
          const p = this._pendingAgentUpdate;
          if (!p || p.phase !== 'thinking') return;
          const wait = this._agentPoseLockedUntil - (typeof performance !== 'undefined' ? performance.now() : Date.now());
          if (wait > 30) {
            scheduleFlushAt(wait);
          } else {
            this._pendingAgentUpdate = null;
            applyPose('thinking', p.meta);
          }
        }, 450);
        this._emitState();
        return this;
      }

      const hadThinkDebounce = !!this._agentDebounceTimer;
      if (this._agentDebounceTimer) {
        clearTimeout(this._agentDebounceTimer);
        this._agentDebounceTimer = 0;
      }

      const inThinkLock = rt.active === 'think' || (rt.pendingAction && rt.pendingAction.key === 'think') || (this._pendingAgentUpdate && this._pendingAgentUpdate.phase === 'thinking');
      if (normalized === 'working' && (inThinkLock || hadThinkDebounce)) {
        if (this._agentHoldTimer) { clearTimeout(this._agentHoldTimer); this._agentHoldTimer = 0; }
        this._pendingAgentUpdate = null;
        applyPose('working', meta);
        return this;
      }
      if (normalized === 'streaming' && hadThinkDebounce) {
        this._pendingAgentUpdate = null;
        applyPose('streaming', meta);
        return this;
      }

      const wait = this._agentPoseLockedUntil - now;
      if (wait > 30) {
        rt.agentActive = (normalized !== 'idle');
        this._pendingAgentUpdate = { phase: normalized, meta };
        scheduleFlushAt(wait);
        this._emitState();
        return this;
      }

      this._pendingAgentUpdate = null;
      applyPose(normalized, meta);
      return this;
    }

    preview() {
      const cycle = ['wave', 'jump', 'love', 'success', 'work', 'think'];
      const key = cycle[this.previewIdx++ % cycle.length];
      return this.play(key);
    }

    setOptions(patch = {}) {
      if (!patch || typeof patch !== 'object') return this;
      Object.assign(this.options, patch);
      if (this.dom) {
        if (patch.zIndex !== undefined) this.dom.root.style.zIndex = String(this.options.zIndex);
        this._syncBarLabels();
      }
      if (this.mounted && this._rt) {
        this._rt.layout(false);
        this._emitState();
      }
      return this;
    }

    unmount() {
      if (!this.mounted) return this;
      this.mounted = false;
      this._clearAgentTimers();
      if (this.holdLovePrewarmTimer) { clearTimeout(this.holdLovePrewarmTimer); this.holdLovePrewarmTimer = 0; }
      if (this.perchSyncTimer) { clearInterval(this.perchSyncTimer); this.perchSyncTimer = 0; }

      if (this.dom) {
        const { hit, bar, root } = this.dom;
        if (bar) {
          bar.removeEventListener('pointerenter', this._bound.onBarEnter);
          bar.removeEventListener('pointerleave', this._bound.onBarLeave);
        }
        if (hit) {
          hit.removeEventListener('pointerdown', this._bound.onHitDown);
          hit.removeEventListener('pointerup', this._bound.finishPress);
          hit.removeEventListener('pointercancel', this._bound.finishPress);
          hit.removeEventListener('lostpointercapture', this._bound.finishPress);
          hit.removeEventListener('contextmenu', this._bound.onContextMenu);
        }
        if (typeof window !== 'undefined') {
          window.removeEventListener('pointermove', this._bound.onWindowMove);
          window.removeEventListener('resize', this._bound.onResize);
          window.removeEventListener('keydown', this._bound.onKeyDown);
        }
        if (typeof document !== 'undefined') {
          document.removeEventListener('pointerleave', this._bound.onDocLeave);
          document.removeEventListener('visibilitychange', this._bound.onVisibility);
        }
        if (root && root.parentNode) root.parentNode.removeChild(root);
      }

      if (this._rt) this._rt.disposeResources();
      if (this.sharedDecoder) {
        try { this.sharedDecoder.close(); } catch (_) {}
        this.sharedDecoder = null;
      }
      if (this.fallbackVid) {
        try { this.fallbackVid.pause(); this.fallbackVid.removeAttribute('src'); this.fallbackVid.load(); } catch (_) {}
        this.fallbackVid = null;
      }
      this.fallbackVidPromise = null;
      if (this.fallbackVidBlobUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try { URL.revokeObjectURL(this.fallbackVidBlobUrl); } catch (_) {}
        this.fallbackVidBlobUrl = null;
      }
      if (this.audioCtx) {
        try { if (typeof this.audioCtx.close === 'function') this.audioCtx.close(); } catch (_) {}
        this.audioCtx = null;
      }

      this._barButtons.clear();
      this._bound = {};
      this.dom = null;
      this.perched = false;
      this.perchOffsetX = null;
      this._emitState();
      this._rt = null;
      return this;
    }

    destroy() {
      if (this.destroyed) return;
      this.unmount();
      this.destroyed = true;
      this.mp4Bytes = null;
    }
  }

  function createXiaodouPet(options) {
    const pet = new XiaodouPet(options);
    pet.mount();
    return pet;
  }

  return {
    VERSION,
    XiaodouPet,
    createXiaodouPet,
    XIAODOU_CLIPS,
    XIAODOU_ACTIONS,
  };
}
