// Pixel Las Vegas: backdrops for the Mountain West story scenes. Same size
// and style as the Cleveland ones (256 x 150, drawn in code).
import { W } from '../constants.js';
import { sky, word } from './cleveland.js';
import { canvas, rng } from './textures.js';

const BH = 150;

function palm(r, x, base, h, trunk = '#3c2410', leaf = '#0c5830') {
  r(trunk, x, base - h, 2, h);
  [[-7, 2], [-5, 0], [-3, -2], [3, -2], [5, 0], [7, 2]].forEach(([dx, dy]) => { r(leaf, x + dx - 1, base - h + dy, 4, 2); });
  r(leaf, x - 2, base - h - 3, 6, 2);
}

function mesas(r, base, color, edge, rand) {
  let x = 0;
  while (x < W) {
    const w = 24 + Math.floor(rand() * 40); const h = 10 + Math.floor(rand() * 26);
    r(color, x, base - h, w, h); r(edge, x, base - h, w, 1);
    r(color, x - 4, base - Math.floor(h / 2), w + 8, Math.floor(h / 2));
    x += w + 6 + Math.floor(rand() * 22);
  }
}

export function makeVegas(scene) {
  const font = scene.textures.get('font8').getSourceImage();

  // ---- The desert highway at sunset ----
  canvas(scene, 'bg_desert', W, BH, (r, ctx) => {
    const rand = rng(702);
    sky(r, [['#301050', 18], ['#681860', 16], ['#b82850', 16], ['#f85838', 14], ['#f8a040', 12], ['#f8d878', 10]]);
    r('#fcf0c0', 112, 62, 32, 24); r('#fcf0c0', 116, 58, 24, 4); r('#f8d878', 108, 70, 40, 16);
    mesas(r, 86, '#582038', '#883048', rand);
    r('#a04828', 0, 86, W, 64); r('#c86838', 0, 86, W, 1);
    for (let i = 0; i < 70; i++) r(rand() < 0.5 ? '#803820' : '#c87848', Math.floor(rand() * W), 90 + Math.floor(rand() * 58), 2 + Math.floor(rand() * 4), 1);
    // the road, narrowing toward the sun
    for (let y = 0; y < 64; y++) {
      const half = 6 + y * 1.3;
      r('#281828', Math.round(128 - half), 86 + y, Math.round(half * 2), 1);
      if (y % 12 < 6) r('#f8d878', 127, 86 + y, 2 + (y > 30 ? 1 : 0), 1);
    }
    // cactus and a road sign
    const cactus = (x, y, h) => { r('#185830', x, y - h, 4, h); r('#185830', x - 5, y - h + 6, 4, 2); r('#185830', x - 5, y - h + 2, 2, 6); r('#185830', x + 5, y - h + 9, 4, 2); r('#185830', x + 7, y - h + 4, 2, 7); r('#30904c', x, y - h, 1, h); };
    cactus(30, 124, 26); cactus(222, 112, 18); cactus(70, 100, 10);
    r('#404040', 186, 96, 2, 34); r('#186030', 166, 92, 44, 18); r('#fcfcfc', 166, 92, 44, 1); r('#fcfcfc', 166, 109, 44, 1);
    word(ctx, font, 'VEGAS', 168, 94, '#fcfcfc', 0.5); word(ctx, font, '12 MI', 188, 102, '#fcfcfc', 0.5);
  });

  // ---- The Strip at night ----
  canvas(scene, 'bg_strip', W, BH, (r, ctx) => {
    const rand = rng(777);
    sky(r, [['#08041c', 34], ['#100830', 30], ['#200c48', 26], ['#38105c', 16]]);
    for (let i = 0; i < 40; i++) r('#9878d8', Math.floor(rand() * W), Math.floor(rand() * 60), 1, 1);
    // hotel towers, every window lit
    const tower = (x, w, h, body, lit) => {
      r(body, x, 106 - h, w, h);
      for (let y = 106 - h + 3; y < 104; y += 4) for (let xx = x + 2; xx < x + w - 2; xx += 3) if (rand() < 0.6) r(lit, xx, y, 2, 2);
    };
    tower(0, 34, 70, '#181038', '#f8d878'); tower(40, 26, 92, '#201048', '#f858a8'); tower(72, 30, 60, '#141440', '#58f8f8');
    tower(150, 28, 84, '#201048', '#f8d878'); tower(184, 34, 66, '#181038', '#58f8f8'); tower(224, 32, 96, '#241050', '#f858a8');
    // a needle tower with a saucer on top
    r('#302060', 126, 14, 4, 92); r('#483080', 114, 24, 28, 6); r('#f8d878', 116, 26, 24, 1); r('#f85858', 127, 8, 2, 6);
    // the big sign
    r('#200818', 96, 58, 64, 34); r('#f858a8', 96, 58, 64, 1); r('#f858a8', 96, 91, 64, 1); r('#f858a8', 96, 58, 1, 34); r('#f858a8', 159, 58, 1, 34);
    for (let i = 0; i < 15; i++) { r(i % 2 ? '#fcfcfc' : '#f8d878', 98 + i * 4, 60, 2, 2); r(i % 2 ? '#f8d878' : '#fcfcfc', 98 + i * 4, 88, 2, 2); }
    word(ctx, font, 'FIGHT', 108, 66, '#f8d878'); word(ctx, font, 'NIGHT', 108, 76, '#58f8f8');
    r('#302040', 110, 92, 3, 14); r('#302040', 144, 92, 3, 14);
    // the boulevard
    r('#141020', 0, 106, W, 44); r('#382850', 0, 106, W, 1);
    for (let i = 0; i < 90; i++) r(['#f858a8', '#58f8f8', '#f8d878', '#241c38'][Math.floor(rand() * 4)], Math.floor(rand() * W), 108 + Math.floor(rand() * 40), 2 + Math.floor(rand() * 6), 1);
    for (let x = 10; x < W; x += 36) r('#f8d878', x, 128, 14, 1);
    [18, 62, 196, 240].forEach((x) => palm(r, x, 118, 30, '#281810', '#0c4828'));
  });

  // ---- The casino floor ----
  canvas(scene, 'bg_casino', W, BH, (r, ctx) => {
    const rand = rng(21);
    r('#400818', 0, 0, W, 96);
    for (let y = 0; y < 96; y += 12) for (let x = (y % 24 ? 0 : 8); x < W; x += 16) r('#58101c', x, y + 2, 8, 8);
    r('#f8b800', 0, 94, W, 2);
    // chandeliers
    [52, 204].forEach((x) => {
      r('#f8b800', x - 1, 0, 2, 10); r('#f8b800', x - 14, 10, 28, 2);
      for (let i = 0; i < 7; i++) { const len = 10 - Math.abs(i - 3) * 2; for (let y = 0; y < len; y += 2) r(y % 4 ? '#fcfcfc' : '#f8d878', x - 13 + i * 4, 12 + y, 2, 1); }
    });
    // a row of slot machines
    for (let i = 0; i < 6; i++) {
      const x = 8 + i * 42; const c = ['#c81020', '#183878', '#186030'][i % 3];
      r(c, x, 44, 30, 52); r('#fcfcfc', x, 44, 30, 1); r('#101010', x + 3, 54, 24, 14);
      ['#f8d878', '#f858a8', '#58f8f8'].forEach((col, j) => { r('#fcfcfc', x + 5 + j * 7, 56, 6, 10); r(rand() < 0.5 ? col : '#c81020', x + 6 + j * 7, 59, 4, 4); });
      r('#f8b800', x + 4, 48, 22, 3); r('#101010', x + 6, 76, 18, 4); r('#bcbcbc', x + 31, 52, 2, 16); r('#c81020', x + 30, 49, 4, 4);
    }
    word(ctx, font, 'JACKPOT', 100, 22, '#f8d878'); r('#f8b800', 96, 18, 64, 1); r('#f8b800', 96, 32, 64, 1);
    // carpet and a card table
    r('#701028', 0, 96, W, 54);
    for (let y = 100; y < 150; y += 10) for (let x = (y % 20 ? 0 : 10); x < W; x += 20) { r('#f8b800', x, y, 2, 2); r('#901838', x + 6, y + 4, 6, 2); }
    r('#101010', 70, 132, 116, 18); r('#186030', 66, 120, 124, 14); r('#30904c', 66, 120, 124, 1); r('#5c2c18', 64, 133, 128, 3);
    [[84, 123], [96, 124], [150, 123]].forEach(([x, y]) => { r('#fcfcfc', x, y, 7, 9); r('#c81020', x + 2, y + 3, 3, 3); });
    [[120, 126, '#c81020'], [126, 125, '#183878'], [132, 127, '#f8d878']].forEach(([x, y, c]) => { r(c, x, y, 5, 2); r('#fcfcfc', x + 1, y, 1, 1); });
  });

  // ---- A rooftop pool at sunrise ----
  canvas(scene, 'bg_pool', W, BH, (r) => {
    const rand = rng(88);
    sky(r, [['#503078', 16], ['#a04880', 16], ['#f07868', 16], ['#f8a868', 14], ['#fcd8a0', 14]]);
    r('#fcf0c0', 30, 54, 22, 22);
    mesas(r, 78, '#804068', '#a85878', rand);
    // the Strip, small and far below
    for (let x = 60; x < W; x += 14) { const h = 10 + Math.floor(rand() * 26); r('#402858', x, 86 - h, 10, h); for (let y = 88 - h; y < 84; y += 4) if (rand() < 0.5) r('#f8d878', x + 2 + Math.floor(rand() * 6), y, 1, 2); }
    // deck, railing, pool
    r('#d8c8a8', 0, 86, W, 64); r('#fcf0d8', 0, 86, W, 1);
    r('#786858', 0, 78, W, 1); for (let x = 4; x < W; x += 16) r('#786858', x, 78, 1, 9);
    r('#1890c8', 40, 104, 176, 38); r('#58c8f8', 40, 104, 176, 2); r('#fcfcfc', 38, 102, 180, 2); r('#fcfcfc', 38, 102, 2, 42); r('#fcfcfc', 216, 102, 2, 42);
    for (let i = 0; i < 40; i++) r(rand() < 0.5 ? '#58c8f8' : '#a8e8fc', 44 + Math.floor(rand() * 164), 108 + Math.floor(rand() * 32), 3 + Math.floor(rand() * 6), 1);
    // loungers, an umbrella and palms
    [[6, 124], [226, 124]].forEach(([x, y]) => { r('#fcfcfc', x, y, 24, 3); r('#f858a8', x, y - 6, 3, 6); r('#786858', x + 2, y + 3, 1, 5); r('#786858', x + 20, y + 3, 1, 5); });
    r('#786858', 17, 92, 1, 30); r('#f85838', 4, 88, 28, 4); r('#fcfcfc', 10, 88, 5, 4); r('#fcfcfc', 22, 88, 5, 4);
    palm(r, 236, 104, 34); palm(r, 222, 100, 24);
  });
}
