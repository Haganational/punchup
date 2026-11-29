// The fight card, in order. The current fight is kept in the game registry.
import darlene from './darlene.js';
import gary from './gary.js';
import hank from './hank.js';
import hannah from './hannah.js';
import kaleo from './kaleo.js';
import lupe from './lupe.js';
import ray from './ray.js';
import tessa from './tessa.js';
import trevor from './trevor.js';
import vanessa from './vanessa.js';

export const ROSTER = [tessa, gary, hannah, ray, trevor, kaleo, vanessa, hank, lupe, darlene];
// Each circuit is a run of fights that ends with a boss.
export const CIRCUITS = [
  { name: 'MID-MAJOR CIRCUIT', short: 'MID-MAJOR', first: 0, last: 4, city: 'CLEVELAND' },
  { name: 'MOUNTAIN WEST CIRCUIT', short: 'MOUNTAIN WEST', first: 5, last: 9, city: 'LAS VEGAS' },
];
export const circuitOf = (fight) => Math.max(0, CIRCUITS.findIndex((c) => fight >= c.first && fight <= c.last));
export const currentFight = (scene) => Math.min(ROSTER.length - 1, scene.registry.get('fightIndex') || 0);
// Progress survives a reload when the browser allows storage. `champ` is the
// number of circuits won.
export function loadProgress() {
  try { return { fight: Number(localStorage.getItem('punchup_fight')) || 0, champ: Number(localStorage.getItem('punchup_champ')) || 0 }; }
  catch (e) { return { fight: 0, champ: 0 }; }
}
export function saveProgress(fight, champ) {
  try {
    localStorage.setItem('punchup_fight', String(fight));
    if (champ) localStorage.setItem('punchup_champ', String(champ));
  } catch (e) { /* storage is optional */ }
}
export const currentOpponent = (scene) => ROSTER[currentFight(scene)];
