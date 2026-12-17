import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const srcPath = path.join(rootDir, 'src', 'engine.js');
const distDir = path.join(rootDir, 'dist');

fs.mkdirSync(distDir, { recursive: true });

const mp4Bytes = fs.readFileSync(path.join(assetsDir, 'xiaodou_retina_527_sbs.mp4'));
const stillBytes = fs.readFileSync(path.join(assetsDir, 'xiaodou_mp_still.webp'));
const backHairBytes = fs.readFileSync(path.join(assetsDir, 'xiaodou_mp_backhair.webp'));
const eyesBytes = fs.readFileSync(path.join(assetsDir, 'xiaodou_mp_eyes.webp'));

const manifest = JSON.parse(fs.readFileSync(path.join(assetsDir, 'retina_trimmed_manifest.json'), 'utf8'));
const pktIndex = JSON.parse(fs.readFileSync(path.join(assetsDir, 'mp4_packet_index.json'), 'utf8'));

const embedded = {
  framesMeta: manifest.framesMeta,
  maps: manifest.maps,
  jumpApexIdx: manifest.jumpApexIdx,
  jumpTouchIdx: manifest.jumpTouchIdx,
  codec: pktIndex.codec,
  avccB64: pktIndex.avccB64,
  packets: pktIndex.packets,
  stillUri: 'data:image/webp;base64,' + stillBytes.toString('base64'),
  backHairUri: 'data:image/webp;base64,' + backHairBytes.toString('base64'),
  eyesUri: 'data:image/webp;base64,' + eyesBytes.toString('base64'),
  mp4B64: mp4Bytes.toString('base64'),
};

const engineSource = fs.readFileSync(srcPath, 'utf8')
  .replace(/^\s*['"]use strict['"];?\s*/, '');

const umdBundle = `/*!
 * xiaodou-pet v1.0.0
 * Universal interactive Xiaodou desktop pet (WebGL 2.5D gaze + WebCodecs GPU Slab).
 * MIT License
 */
(function (root, factory) {
  var api = factory();
  if (typeof globalThis !== 'undefined') {
    globalThis.__XIAODOU_PET_EXPORTS__ = api;
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else if (typeof define === 'function' && define.amd) {
    define([], function () { return api; });
  }
  if (root && typeof root === 'object') {
    root.XiaodouPet = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
${engineSource}
  var EMBEDDED = ${JSON.stringify(embedded)};
  return createXiaodouPetModule(EMBEDDED);
});
`;

const esmWrapper = `import './xiaodou-pet.js';

const g = typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : {});
const api = g.__XIAODOU_PET_EXPORTS__ || g.XiaodouPet;

export const VERSION = api.VERSION;
export const XiaodouPet = api.XiaodouPet;
export const createXiaodouPet = api.createXiaodouPet;
export const XIAODOU_CLIPS = api.XIAODOU_CLIPS;
export const XIAODOU_ACTIONS = api.XIAODOU_ACTIONS;
export default api;
`;

const dtsContent = `export declare const VERSION: string;

export type XiaodouActionKey =
  | 'idle'
  | 'wave'
  | 'walk'
  | 'jump'
  | 'think'
  | 'talk'
  | 'love'
  | 'success'
  | 'work'
  | 'sleep'
  | 'peek';

export type XiaodouAgentPhase =
  | 'idle'
  | 'thinking'
  | 'working'
  | 'streaming'
  | 'waiting'
  | 'retry'
  | 'success'
  | 'error'
  | 'aborted';

export interface XiaodouAgentMeta {
  message?: string;
  durationMs?: number;
  immediate?: boolean;
  force?: boolean;
}

export interface XiaodouActionMeta {
  key: XiaodouActionKey;
  zh: string;
  en: string;
  emoji: string;
}

export interface XiaodouPetState {
  mounted: boolean;
  ready: boolean;
  bootCoreReady: boolean;
  active: string;
  docked: string;
  perched: boolean;
  agentState: XiaodouAgentPhase;
  dragging: boolean;
  dockPreviewEdge: '' | 'left' | 'right';
  perchPreview: boolean;
  x: number;
  y: number;
  scale: number;
  vramMb: number;
  webCodecsSupported: boolean | null;
}

export interface XiaodouPetOptions {
  container?: HTMLElement | null;
  scale?: number;
  groundMode?: 'bottom' | 'center';
  bottomOffset?: number;
  initialX?: 'right' | 'center' | 'left' | number;
  zIndex?: number;
  sound?: boolean;
  autoRoam?: boolean;
  reducedMotion?: boolean;
  showHoverBar?: boolean;
  hoverBarLayout?: 'bottom' | 'sides';
  lang?: 'auto' | 'zh' | 'en';
  keyboardControls?: boolean;
  dockTargetSelector?: string | null;
  edgeSnap?: boolean;
  gazeRadius?: number;
  agentOrganic?: boolean;
  agentRandom?: (() => number) | null;
  theme?: 'dark' | 'light';
  onStateChange?: ((state: XiaodouPetState) => void) | null;
}

export declare const XIAODOU_CLIPS: readonly string[];
export declare const XIAODOU_ACTIONS: readonly XiaodouActionMeta[];

export declare class XiaodouPet {
  constructor(options?: XiaodouPetOptions);
  mount(): this;
  unmount(): this;
  destroy(): void;
  play(actionKey: XiaodouActionKey | string): this;
  say(text?: string, durationMs?: number): this;
  walkTo(targetX: number): this;
  dock(edge: 'left' | 'right', atY?: number): this;
  undock(): this;
  perch(offsetRatio?: number): this;
  resetPosition(): this;
  reactTyping(combo?: number): this;
  reactSend(): this;
  setAgentState(phase: XiaodouAgentPhase, meta?: XiaodouAgentMeta): this;
  preview(): this;
  setOptions(patch: Partial<XiaodouPetOptions>): this;
  getState(): XiaodouPetState;
}

export declare function createXiaodouPet(options?: XiaodouPetOptions): XiaodouPet;

declare const _default: {
  VERSION: typeof VERSION;
  XiaodouPet: typeof XiaodouPet;
  createXiaodouPet: typeof createXiaodouPet;
  XIAODOU_CLIPS: typeof XIAODOU_CLIPS;
  XIAODOU_ACTIONS: typeof XIAODOU_ACTIONS;
};
export default _default;
`;

fs.writeFileSync(path.join(distDir, 'xiaodou-pet.js'), umdBundle, 'utf8');
fs.writeFileSync(path.join(distDir, 'xiaodou-pet.mjs'), esmWrapper, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.d.ts'), dtsContent, 'utf8');

console.log('Built dist/xiaodou-pet.js:', fs.statSync(path.join(distDir, 'xiaodou-pet.js')).size, 'bytes');
console.log('Built dist/xiaodou-pet.mjs:', fs.statSync(path.join(distDir, 'xiaodou-pet.mjs')).size, 'bytes');
console.log('Built dist/index.d.ts:', fs.statSync(path.join(distDir, 'index.d.ts')).size, 'bytes');
