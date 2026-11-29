// Dibujos pixel art propios para la decoración, en la paleta Purple & White.
const CLOUD_PALETTE = {
  D: '#3b3687', // base oscura
  M: '#7c6ccf', // violeta
  P: '#c98fd8', // lila rosado
  L: '#f3bfe6', // rosa claro
  W: '#ffe6f4', // brillo
}

export const BIG_CLOUD = {
  palette: CLOUD_PALETTE,
  pattern: [
    '.........LLL............',
    '.......LLPPPL...........',
    '......LPPWWPPL...LLL....',
    '..LL..LPWWPPPPL.LPPPL...',
    '.LPPL.LPPPPPPPPLPPWPPL..',
    'LPWPPLLPPPPMPPPPPPPPPPL.',
    'LPPPPPPPPMMMMPPPPMMPPPPL',
    'DMPPMMMMMMMMMMMMMMMMMMMD',
    'DDDMMMMDDDDMMMMDDDMMMDDD',
    '.DDDDDDDDDDDDDDDDDDDDDD.',
  ],
}

export const SMALL_CLOUD = {
  palette: CLOUD_PALETTE,
  pattern: [
    '.....LLL........',
    '...LLPWPL..LL...',
    '..LPPPPPPLLPPL..',
    '.LPPMPPPPPPPWPL.',
    'DDMMMMPPMMMMPPMD',
    '.DDDDDDDDDDDDDD.',
  ],
}

// Flechita de mouse, como las del slide "Goal" del diseño
export const CURSOR = {
  palette: { K: '#2e2a6e', W: '#fff6f0' },
  pattern: [
    'K..........',
    'KK.........',
    'KWK........',
    'KWWK.......',
    'KWWWK......',
    'KWWWWK.....',
    'KWWWWWK....',
    'KWWWWWWK...',
    'KWWWWWWWK..',
    'KWWWWWWWWK.',
    'KWWWWWKKKKK',
    'KWWKWWK....',
    'KWK.KWWK...',
    'KK..KWWK...',
    'K....KWWK..',
    '.....KWWK..',
    '......KK...',
  ],
}
