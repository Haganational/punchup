// Mountain West, fight 4: the rival. She fights like Mateo, stars and all.
// Every punch she blocks earns her a star, and three stars means her own
// star uppercut. Do not throw punches into her guard.
export default {
  key: 'new-mexico-state',
  name: 'LUPE ARCHULETA',
  short: 'LUPE',
  title: 'THE RIVAL',
  from: 'NEW MEXICO STATE',
  circuit: 1,
  trait: 'rival',     // blocked punches give her stars; three stars = her uppercut
  hp: 175,
  aura: 'ember',

  colors: {
    shirt: '#a01030', shirtDark: '#680818', shirtLight: '#d83858',
    face: { eyes: [[16, 16], [24, 16]], mouth: [20, 25] },
    body: 'top', skinLight: '#e8b8a0',
    trim: '#fcfcfc',
    trunks: '#a01030', trunksDark: '#680818', stripe: '#fcfcfc',
    skin: '#cc9478', skinDark: '#986850',
    glove: '#fcfcfc', gloveDark: '#a01030', gloveLight: '#fcfcfc',
    boots: '#fcfcfc',
    pad: '#a01030', padLight: '#d83858', padTrim: '#fcfcfc',
    panel: 0x680818,
  },

  lines: {
    intro: 'SAME STATE. SAME\nGYM. ONE DESK. I HAVE\nWAITED YEARS, MATEO.',
    taunt: 'I KNOW ALL YOUR MOVES!',
    win: 'TOLD YOU IN THE\nFOURTH GRADE. I WIN.',
    lose: 'FINE. BEST TWO OUT\nOF THREE. CALL ME.',
  },

  tips: [
    'SHE EARNS STARS LIKE YOU DO, MY SON. EVERY PUNCH SHE BLOCKS IS A STAR. THREE STARS AND SHE UPPERCUTS. DODGE THAT.',
    'DO NOT POKE AT HER GUARD. WAIT, MAKE HER MISS, AND HIT WHERE HER GLOVES ARE NOT.',
  ],

  guardSwitchMs: [500, 900],
  highGuardChance: 0.5,
  chipScale: 0.5,
  starDodge: 0.55,
  maxCombo: 5,
  stunMs: 480,
  stanceSwitchMs: [1400, 2600],

  knockdowns: [
    { upAt: 4, hp: 0.5 },
    { upAt: 7, hp: 0.4 },
  ],

  moves: {
    jabL: {
      label: 'JAB', tell: 440, tellPose: 'cockL', cue: 'tell',
      strikes: [{ at: 0, hand: 'L', dmg: 8, blockable: true }],
      openMiss: 620, bodyBonus: 1.3,
    },
    jabR: {
      label: 'JAB', tell: 440, tellPose: 'cockR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 8, blockable: true }],
      openMiss: 620, bodyBonus: 1.3,
    },
    oneTwo: {
      label: 'ONE-TWO', tell: 560, tellPose: 'cockL', cue: 'tell',
      strikes: [
        { at: 0, hand: 'L', dmg: 7, blockable: true },
        { at: 360, hand: 'R', dmg: 8, blockable: true },
      ],
      openMiss: 780,
    },
    feint: {
      label: 'FEINT', tell: 480, tellPose: 'windR', cue: 'tell', feint: true,
      strikes: [{ at: 460, hand: 'L', dmg: 11, blockable: true }],
      openMiss: 880, star: true,
    },
    hook: {
      label: 'HOOK', tell: 900, tellPose: 'windR', cue: 'tell',
      strikes: [{ at: 0, hand: 'R', dmg: 16, blockable: false, hook: true }],
      openMiss: 1000, star: true,
      flash: { at: 430, len: 130, zone: 'body' },
    },
    uppercut: {
      label: 'RIVAL UPPERCUT!', tell: 800, tellPose: 'flip', cue: 'tellBig', announce: true, nod: true,
      strikes: [{ at: 0, hand: 'L', dmg: 26, blockable: false }],
      openMiss: 1500, star: true,
    },
    signature: {
      label: 'OLD GRUDGE!', tell: 1000, tellPose: 'flip', cue: 'tellBig', announce: true, headFlip: true,
      strikes: [
        { at: 0, hand: 'L', dmg: 9, blockable: false },
        { at: 420, hand: 'R', dmg: 9, blockable: false, hook: true },
        { at: 880, hand: 'L', dmg: 9, blockable: false },
        { at: 1340, hand: 'R', dmg: 15, blockable: false, hook: true },
      ],
      openMiss: 1500, star: true,
      flash: { at: 540, len: 140, zone: 'head' },
    },
  },

  rounds: [
    { idle: [1150, 1800], tellScale: 1.0, weights: { jabL: 3, jabR: 3, oneTwo: 2, feint: 2, hook: 2, signature: 0 } },
    { idle: [900, 1450], tellScale: 0.9, weights: { jabL: 2, jabR: 2, oneTwo: 3, feint: 2, hook: 3, signature: 2 } },
    { idle: [750, 1200], tellScale: 0.83, weights: { jabL: 2, jabR: 2, oneTwo: 3, feint: 3, hook: 3, signature: 3 } },
  ],
};
