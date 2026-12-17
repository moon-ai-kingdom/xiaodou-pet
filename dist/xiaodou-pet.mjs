import './xiaodou-pet.js';

const g = typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : {});
const api = g.__XIAODOU_PET_EXPORTS__ || g.XiaodouPet;

export const VERSION = api.VERSION;
export const XiaodouPet = api.XiaodouPet;
export const createXiaodouPet = api.createXiaodouPet;
export const XIAODOU_CLIPS = api.XIAODOU_CLIPS;
export const XIAODOU_ACTIONS = api.XIAODOU_ACTIONS;
export default api;
