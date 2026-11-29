// Mountain West, fight 2: the dealer. Every punch she lands raises the pot,
// and the pot multiplies her damage. Counter her to bust it.
export default {
  key: 'unlv',
  name: 'VANESSA CRUZ',
  short: 'VANESSA',
  title: 'LADY LUCK',
  from: 'UNLV',
  circuit: 1,
  trait: 'jackpot',   // each punch she lands adds to the pot (more damage) until you counter
  hp: 155,
  aura: 'gold',

  colors: {
    shirt: '#c81020', shirtDark: '#800810', shirtLight: '#f04848',
    face: { eyes: [[16, 17], [24, 17]], mouth: [20, 26] },
    body: 'top', skinLight: '#e0a888', bowtie: '#bcbcbc',
    trim: '#bcbcbc',
    trunks: '#181818', trunksDark: '#000000', stripe: '#c81020',
    skin: '#c08060', skinDark: '#8c5840',
    glove: '#c81020', gloveDark: '#800810', gloveLight: '#f87878',
    boots: '#181818',
    pad: '#bcbcbc', padLight: '#fcfcfc', padTrim: '#c81020',
    panel: 0x800810,
  },

  lines: {
    intro: 'THE HOUSE ALWAYS\nWINS, HANDSOME. AND\nI AM THE HOUSE.',
    taunt: 'READ THEM AND WEEP!',
    win: 'CASH ME OUT.\nI AM DONE HERE.',
    lose: 'YOU BEAT THE HOUSE.\nNOBODY BEATS THE HOUSE.',
  },

  tips: [
    'EVERY PUNCH SHE LANDS RAISES THE POT, MY SON, AND THE POT HITS HARDER. COUNTER HER TO BUST IT.',
    'WHEN SHE BLUFFS, DO NOT JUMP. AND IF THE POT IS HIGH, BLOCK. A SMALL LOSS BEATS A BIG ONE.',
  ],

  guardSwitchMs: [650, 1100],
  highGuardChance: 0.5,
  chipScale: 0.5,
  starDodge: 0.45,
  maxCombo: 5,
  stunMs: 500,
  stanceSwitchMs: [1500, 3000],

  knockdowns: [
    { upAt: 5, hp: 0.5 },
    { upAt: 8, hp: 0.35 },
  ],

  moves: {
    jabL: {
      label: 'JAB', tell: 450, tellPose: 'cockL', cue: 'tell',
      strikes: [{ at: 0, hand: 'L', dmg: 6, blockable: true }],
      openMiss: 650, bodyBonus: 1.3,
    },
    jabR: {
      label: 'JAB', tell: 450, tellPose: 'cockR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 6, blockable: true }],
      openMiss: 650, bodyBonus: 1.3,
    },
    oneTwo: {
      label: 'DOUBLE DOWN', tell: 580, tellPose: 'cockL', cue: 'tell',
      strikes: [
        { at: 0, hand: 'L', dmg: 6, blockable: true },
        { at: 360, hand: 'R', dmg: 7, blockable: true },
      ],
      openMiss: 800,
    },
    feint: {
      label: 'BLUFF', tell: 500, tellPose: 'windR', cue: 'tell', feint: true,
      strikes: [{ at: 480, hand: 'L', dmg: 9, blockable: true }],
      openMiss: 900, star: true,
    },
    hook: {
      label: 'HIGH ROLLER', tell: 950, tellPose: 'windR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 13, blockable: false, hook: true }],
      openMiss: 1050, star: true,
      flash: { at: 460, len: 140, zone: 'body' },
    },
    signature: {
      label: 'ALL IN!', tell: 1050, tellPose: 'flip', cue: 'tellBig', announce: true, headFlip: true,
      strikes: [
        { at: 0, hand: 'L', dmg: 7, blockable: false },
        { at: 420, hand: 'R', dmg: 7, blockable: false },
        { at: 900, hand: 'R', dmg: 12, blockable: false, hook: true },
      ],
      openMiss: 1500, star: true,
      flash: { at: 560, len: 140, zone: 'head' },
    },
  },

  rounds: [
    { idle: [1200, 1900], tellScale: 1.0, weights: { jabL: 3, jabR: 3, oneTwo: 2, feint: 2, hook: 2, signature: 0 } },
    { idle: [950, 1500], tellScale: 0.92, weights: { jabL: 2, jabR: 2, oneTwo: 3, feint: 3, hook: 3, signature: 2 } },
    { idle: [780, 1250], tellScale: 0.85, weights: { jabL: 2, jabR: 2, oneTwo: 3, feint: 3, hook: 3, signature: 3 } },
  ],
};
