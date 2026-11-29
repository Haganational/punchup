// Mountain West boss: full plate armor. Hit the same spot twice and it just
// clanks. Alternate head and body to get through. Her shield bash knocks the
// wind out of you.
export default {
  key: 'wyoming',
  name: 'DARLENE PICKETT',
  short: 'DARLENE',
  title: 'THE IRON MAIDEN',
  from: 'WYOMING',
  circuit: 1,
  boss: true,
  trait: 'armor',     // a punch to the same zone as the last one does little damage
  hp: 195,
  aura: 'twinkle',

  colors: {
    shirt: '#8890a8', shirtDark: '#505870', shirtLight: '#c8d0e0',
    face: { eyes: [[17, 19], [26, 19]], mouth: [21, 29] },
    body: 'top', skinLight: '#f4d0b8',
    trim: '#f8b800',
    trunks: '#505870', trunksDark: '#303848', stripe: '#f8b800',
    skin: '#e0b090', skinDark: '#b08060',
    glove: '#8890a8', gloveDark: '#404858', gloveLight: '#e0e8f8',
    boots: '#505870',
    pad: '#8890a8', padLight: '#e0e8f8', padTrim: '#f8b800',
    panel: 0x404858,
  },

  lines: {
    intro: 'IT IS COLD IN\nWYOMING, DEAR. THE\nARMOR IS PRACTICAL.',
    taunt: 'CLANK!',
    win: 'OFF YOU GO, DEAR.\nMIND THE DRAWBRIDGE.',
    lose: 'WELL STRUCK. KNEEL...\nNO. I WILL KNEEL.',
  },

  tips: [
    'HER ARMOR SHRUGS OFF THE SAME PUNCH TWICE, MY SON. HEAD, THEN BODY, THEN HEAD. NEVER THE SAME SPOT.',
    'THE SHIELD BASH TAKES ALL YOUR WIND. DODGE IT, DO NOT BLOCK IT. THE SIEGE IS DODGE, DUCK, DODGE, DUCK.',
  ],

  guardSwitchMs: [700, 1200],
  highGuardChance: 0.5,
  chipScale: 0.5,
  starDodge: 0.5,
  maxCombo: 6,
  stunMs: 520,
  stanceSwitchMs: [2200, 4200],

  knockdowns: [
    { upAt: 4, hp: 0.55 },
    { upAt: 7, hp: 0.4 },
  ],

  moves: {
    jabL: {
      label: 'JAB', tell: 500, tellPose: 'cockL', cue: 'tell',
      strikes: [{ at: 0, hand: 'L', dmg: 9, blockable: true }],
      openMiss: 680, bodyBonus: 1.2,
    },
    jabR: {
      label: 'JAB', tell: 500, tellPose: 'cockR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 9, blockable: true }],
      openMiss: 680, bodyBonus: 1.2,
    },
    oneTwo: {
      label: 'ONE-TWO', tell: 620, tellPose: 'cockL', cue: 'tell',
      strikes: [
        { at: 0, hand: 'L', dmg: 8, blockable: true },
        { at: 400, hand: 'R', dmg: 9, blockable: true },
      ],
      openMiss: 820,
    },
    hook: {
      label: 'MACE', tell: 1050, tellPose: 'windR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 19, blockable: false, hook: true }],
      openMiss: 1100, star: true,
      flash: { at: 500, len: 130, zone: 'body' },
    },
    slam: {
      label: 'SHIELD BASH', tell: 800, tellPose: 'flip', cue: 'tell', announce: true,
      strikes: [{ at: 0, hand: 'L', dmg: 10, blockable: true, drain: true }],
      openMiss: 1000, star: true,
      flash: { at: 380, len: 130, zone: 'head' },
    },
    signature: {
      label: 'THE SIEGE!', tell: 1100, tellPose: 'flip', cue: 'tellBig', announce: true, nod: true,
      strikes: [
        { at: 0, hand: 'L', dmg: 10, blockable: false },
        { at: 480, hand: 'R', dmg: 10, blockable: false, hook: true },
        { at: 960, hand: 'L', dmg: 10, blockable: false },
        { at: 1480, hand: 'R', dmg: 18, blockable: false, hook: true },
      ],
      openMiss: 1600, star: true,
      flash: { at: 600, len: 140, zone: 'head' },
    },
  },

  rounds: [
    { idle: [1250, 1900], tellScale: 1.0, weights: { jabL: 3, jabR: 3, oneTwo: 2, hook: 2, slam: 2, signature: 0 } },
    { idle: [1000, 1550], tellScale: 0.92, weights: { jabL: 2, jabR: 2, oneTwo: 2, hook: 3, slam: 3, signature: 2 } },
    { idle: [800, 1250], tellScale: 0.85, weights: { jabL: 2, jabR: 2, oneTwo: 2, hook: 3, slam: 3, signature: 3 } },
  ],
};
