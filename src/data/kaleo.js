// Mountain West, fight 1: the beekeeper. He throws swarms of quick little
// stings that are too fast to dodge one by one. Block the whole swarm and he
// wears himself out.
const sting = (n, gap = 250) => Array.from({ length: n }, (_, i) => ({ at: i * gap, hand: i % 2 ? 'R' : 'L', dmg: 5, blockable: true }));

export default {
  key: 'hawaii',
  name: 'KALEO KEKOA',
  short: 'KALEO',
  title: 'THE BEEKEEPER',
  from: "HAWAI'I",
  circuit: 1,
  trait: 'swarm',     // if nothing lands (blocked or dodged) he is worn out and open
  hp: 150,
  aura: 'twinkle',

  colors: {
    shirt: '#fcfcfc', shirtDark: '#bcbcbc', shirtLight: '#fcfcfc',
    face: { eyes: [[15, 27], [25, 27]], mouth: [20, 34] },
    body: 'bare', skinLight: '#d8b898',
    trim: '#f8b800',
    trunks: '#fcfcfc', trunksDark: '#bcbcbc', stripe: '#005800',
    skin: '#c09878', skinDark: '#906848',
    glove: '#f8b800', gloveDark: '#281800', gloveLight: '#fce0a8',
    boots: '#005800',
    pad: '#f8b800', padLight: '#fce0a8', padTrim: '#281800',
    panel: 0x005800,
  },

  lines: {
    intro: 'THE HAT STAYS ON.\nTHE BEES LIVE IN IT.\nTHEY LIKE YOU ALREADY.',
    taunt: 'BZZZT!',
    win: 'SWEET AS HONEY.\nALOHA, MATEO.',
    lose: 'OKAY, OKAY. THE BEES\nSAY YOU ARE ALRIGHT.',
  },

  tips: [
    'DO NOT DODGE THE LITTLE ONES, MY SON. HOLD YOUR BLOCK THROUGH THE WHOLE SWARM. THEN HE IS WORN OUT.',
    'THE BIG KAHUNA SWINGS HIGH. DUCK IT. AND WATCH YOUR GAS: BLOCKING BURNS IT.',
  ],

  guardSwitchMs: [800, 1400],
  highGuardChance: 0.5,
  chipScale: 0.55,
  starDodge: 0.4,
  maxCombo: 5,
  stunMs: 520,
  stanceSwitchMs: [1400, 2800],

  knockdowns: [
    { upAt: 5, hp: 0.5 },
    { upAt: 8, hp: 0.35 },
  ],

  moves: {
    jabL: {
      label: 'STING', tell: 430, tellPose: 'cockL', cue: 'tell',
      strikes: sting(2), openMiss: 850, bodyBonus: 1.3,
    },
    jabR: {
      label: 'STING', tell: 430, tellPose: 'cockR', cue: 'tell',
      strikes: sting(3), openMiss: 950, bodyBonus: 1.3,
    },
    hook: {
      label: 'BIG KAHUNA', tell: 1000, tellPose: 'windR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 17, blockable: false, hook: true }],
      openMiss: 1100, star: true,
      flash: { at: 480, len: 140, zone: 'body' },
    },
    signature: {
      label: 'THE SWARM!', tell: 1000, tellPose: 'flip', cue: 'tellBig', announce: true, nod: true,
      strikes: [...sting(5, 230), { at: 1700, hand: 'R', dmg: 16, blockable: false, hook: true }],
      openMiss: 1600, star: true,
      flash: { at: 540, len: 140, zone: 'head' },
    },
  },

  rounds: [
    { idle: [1300, 2000], tellScale: 1.0, weights: { jabL: 3, jabR: 4, hook: 2, signature: 0 } },
    { idle: [1050, 1600], tellScale: 0.92, weights: { jabL: 2, jabR: 4, hook: 3, signature: 2 } },
    { idle: [850, 1300], tellScale: 0.85, weights: { jabL: 2, jabR: 4, hook: 3, signature: 3 } },
  ],
};
