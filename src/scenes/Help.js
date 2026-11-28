// How to play: three short pages, reached from the title screen.
import Phaser from 'phaser';
import { audio } from '../audio/audio.js';
import { W, H } from '../constants.js';
import { text } from '../gfx/text.js';
import { controls } from '../input/controls.js';

const touch = () => document.body.classList.contains('touch');
const PAGES = () => {
  const t = touch();
  const L = t ? 'L' : 'Z'; const R = t ? 'R' : 'X';
  return [
    ['PUNCHING', [
      [`${L} / ${R}`, 'LEFT AND RIGHT PUNCH.\nTHEY AIM AT THE BODY.'],
      [t ? 'HEAD' : 'HOLD UP', 'HOLD IT WHILE YOU\nPUNCH TO AIM HIGH.'],
      ['GUARD', 'HIT WHERE THEIR GLOVES\nARE NOT. HANDS UP? GO\nTO THE BODY.'],
      ['COUNTER', 'THE BIG DAMAGE COMES\nRIGHT AFTER THEY MISS.\nMIX LEFT AND RIGHT TO\nBUILD A COMBO.'],
    ]],
    ['DEFENSE', [
      ['DODGE', 'LEFT OR RIGHT. HOLD IT\nTO LEAN AWAY LONGER.'],
      ['BLOCK', `HOLD ${t ? 'BLOCK' : 'DOWN'}. STOPS\nMOST STRAIGHT PUNCHES.`],
      ['DUCK', `TAP ${t ? 'BLOCK' : 'DOWN'} TWICE. GOES\nUNDER HOOKS AND WILD\nSWINGS.`],
      ['GAS', 'MISSING AND BLOCKING\nBURNS GAS. RUN OUT AND\nYOU ARE WINDED.'],
    ]],
    ['STARS AND STYLE', [
      ['STARS', 'PUNCH WHEN THEIR GLOVE\nFLASHES WHITE, OR\nPUNISH A BIG MISS.'],
      ['UPPERCUT', `${t ? 'THE STAR BUTTON' : 'ENTER'} SPENDS\nALL YOUR STARS ON ONE\nHUGE PUNCH.`],
      ['STANCE', `${t ? 'SW' : 'C'} SWITCHES YOUR LEAD\nHAND. LEAD IS FAST,\nREAR HITS HARDER.`],
      ['RIVALS', 'EVERY FIGHTER HAS A\nTRICK. LISTEN TO\nFATHER GREG.'],
    ]],
  ];
};

export class Help extends Phaser.Scene {
  constructor() { super('Help'); }

  create() {
    this.cameras.main.setBackgroundColor('#080818');
    this.pages = PAGES();
    this.page = 0;
    this.box = this.add.container(0, 0);
    this.show();
  }

  show() {
    const [title, rows] = this.pages[this.page];
    const o = this.box.removeAll(true);
    const g = this.add.graphics();
    g.fillStyle(0xf8b800, 1); g.fillRect(8, 26, W - 16, 1); g.fillRect(8, 218, W - 16, 1);
    o.add(g);
    o.add(text(this, W / 2, 8, 'HOW TO PLAY', 0xf8b800, 0.5));
    o.add(text(this, W / 2, 17, title, 0xfcfcfc, 0.5));
    let y = 34;
    rows.forEach(([key, body]) => {
      o.add(text(this, 8, y, key, 0x58f898));
      o.add(text(this, 76, y, body, 0xfcfcfc));
      y += body.split('\n').length * 10 + 8;
    });
    const last = this.page === this.pages.length - 1;
    o.add(text(this, W / 2, 224, `${this.page + 1}/${this.pages.length}   PUNCH: ${last ? 'BACK TO TITLE' : 'NEXT'}`, 0xbcbcbc, 0.5));
  }

  update() {
    if (controls.justDown('mute')) audio.toggleMute();
    const back = controls.justDown('left');
    if (controls.confirm() || controls.justDown('right') || back) {
      audio.blip();
      this.page += back ? -1 : 1;
      if (this.page < 0) this.page = 0;
      if (this.page >= this.pages.length) this.scene.start('Title');
      else this.show();
    }
    controls.endFrame();
  }
}
