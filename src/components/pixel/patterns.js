const CLOUD_PALETTE = {
  D: '#3b3687',
  M: '#7c6ccf',
  P: '#c98fd8',
  L: '#f3bfe6',
  W: '#ffe6f4',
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
