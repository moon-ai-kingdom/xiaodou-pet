export declare const VERSION: string;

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
