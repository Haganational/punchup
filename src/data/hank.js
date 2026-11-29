// Mountain West, fight 3: the colonel. No guessing with him: he fights by the
// numbers and calls every punch out loud. Learn what each number means.
export default {
  key: 'air-force',
  name: 'COL. STERLING',
  short: 'COLONEL',
  title: 'BY THE NUMBERS',
  from: 'AIR FORCE',
  circuit: 1,
  trait: 'drill',     // moves follow each round's fixed `sequence`, called out by number
  hp: 170,
  aura: 'bolt',

  colors: {
    shirt: '#183878', shirtDark: '#0c2050', shirtLight: '#3058a8',
    face: { eyes: [[15, 19], [25, 19]], mouth: [20, 29] },
    body: 'bare', skinLight: '#fcd0b8', bowtie: '#bcbcbc', chestHair: '#bcbcbc',
    trim: '#bcbcbc',
    trunks: '#183878', trunksDark: '#0c2050', stripe: '#bcbcbc',
    skin: '#e8b498', skinDark: '#b88468',
    glove: '#3058a8', gloveDark: '#0c2050', gloveLight: '#88a8e8',
    boots: '#0c2050',
    pad: '#bcbcbc', padLight: '#fcfcfc', padTrim: '#183878',
    panel: 0x0c2050,
  },

  lines: {
    intro: 'I RUN A TIGHT SHIP,\nSON. WRONG BRANCH.\nSAME IDEA.',
    taunt: 'AS YOU WERE!',
    win: 'DISMISSED.',
    lose: 'OUTSTANDING, SON.\nPERMISSION TO SIT DOWN.',
  },

  tips: [
    'HE CALLS HIS SHOTS, MY SON. ONE AND TWO ARE JABS. THREE IS A HOOK, DUCK IT. FOUR COMES STRAIGHT DOWN, DODGE IT.',
    'SAME NUMBERS, NEW ORDER. LISTEN, DO NOT GUESS. FIVE IS THE AIR RAID: DODGE, DODGE, DUCK.',
  ],

  guardSwitchMs: [900, 1500],
  highGuardChance: 0.5,
  chipScale: 0.5,
  starDodge: 0.5,
  maxCombo: 5,
  stunMs: 500,
  stanceSwitchMs: [60000, 90000],   // he does not shuffle. Regulation stance only.

  knockdowns: [
    { upAt: 4, hp: 0.5 },
    { upAt: 7, hp: 0.4 },
  ],

  moves: {
    jabL: {
      label: 'ONE!', tell: 480, tellPose: 'cockL', cue: 'tell', announce: true,
      strikes: [{ at: 0, hand: 'L', dmg: 9, blockable: true }],
      openMiss: 620, bodyBonus: 1.3,
    },
    jabR: {
      label: 'TWO!', tell: 480, tellPose: 'cockR', cue: 'tell', announce: true,
      strikes: [{ at: 0, hand: 'R', dmg: 9, blockable: true }],
      openMiss: 620, bodyBonus: 1.3,
    },
    hook: {
      label: 'THREE!', tell: 700, tellPose: 'windR', cue: 'tell', announce: true,
      strikes: [{ at: 0, hand: 'R', dmg: 16, blockable: false, hook: true }],
      openMiss: 950, star: true,
      flash: { at: 330, len: 130, zone: 'body' },
    },
    slam: {
      label: 'FOUR!', tell: 700, tellPose: 'flip', cue: 'tell', announce: true,
      strikes: [{ at: 0, hand: 'L', dmg: 15, blockable: false }],
      openMiss: 950, star: true,
      flash: { at: 330, len: 130, zone: 'head' },
    },
    signature: {
      label: 'FIVE! AIR RAID!', tell: 950, tellPose: 'flip', cue: 'tellBig', announce: true, nod: true,
      strikes: [
        { at: 0, hand: 'L', dmg: 11, blockable: false },
        { at: 450, hand: 'R', dmg: 11, blockable: false },
        { at: 950, hand: 'R', dmg: 17, blockable: false, hook: true },
      ],
      openMiss: 1500, star: true,
      flash: { at: 500, len: 140, zone: 'head' },
    },
  },

  rounds: [
    { idle: [1000, 1300], tellScale: 1.0, sequence: ['jabL', 'jabR', 'hook', 'slam'], weights: {} },
    { idle: [850, 1100], tellScale: 0.9, note: 'NEW ORDER. LISTEN!', sequence: ['jabL', 'hook', 'jabR', 'slam', 'signature'], weights: {} },
    { idle: [700, 950], tellScale: 0.8, note: 'ABOUT FACE!', sequence: ['signature', 'slam', 'hook', 'jabR', 'jabL', 'slam', 'jabL', 'hook'], weights: {} },
  ],
};
