// Everything drawn on canvas: the title and the robot.

export function context(canvas, width, height) {
  canvas.width = width
  canvas.height = height
  return canvas.getContext('2d')
}

export function rect(g, x, y, width, height, color) {
  g.fillStyle = color
  g.fillRect(Math.round(x), Math.round(y), width, height)
}

// Each letter is 7 rows of 5 bits.
const FONT = {
  H: [17, 17, 17, 31, 17, 17, 17],
  E: [31, 16, 16, 30, 16, 16, 31],
  L: [16, 16, 16, 16, 16, 16, 31],
  O: [14, 17, 17, 17, 17, 17, 14],
  A: [14, 17, 17, 31, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  D: [30, 17, 17, 17, 17, 17, 30],
  W: [17, 17, 17, 21, 21, 21, 10],
  C: [15, 16, 16, 16, 16, 16, 15],
  M: [17, 27, 21, 21, 17, 17, 17],
  '*': [0, 17, 10, 4, 10, 17, 0],
}
const HEART = [54, 127, 127, 62, 28, 8]
const TITLE_ROWS = ['#ffffff', '#fff3f7', '#ffe3ee', '#ffcfe1', '#ffb5d0', '#ff9bc0', '#f984b0']

function eachBit(rows, width, paint) {
  rows.forEach((row, y) => {
    for (let x = 0; x < width; x++) if (row & (1 << (width - 1 - x))) paint(x, y)
  })
}

export function drawTitle(canvas) {
  const g = context(canvas, 258, 68)
  ;[...'* HELLO AND *'].forEach((letter, i) => {
    if (FONT[letter]) eachBit(FONT[letter], 5, (x, y) => rect(g, 52 + i * 12 + x * 2, 1 + y * 2, 2, 2, '#7a2f5c'))
  })
  // A dark outline keeps the letters readable on the pink clouds.
  ;[...'WELCOME'].forEach((letter, i) => {
    const rows = letter === 'O' ? [14, 31, 31, 31, 31, 31, 14] : FONT[letter]
    eachBit(rows, 5, (x, y) => rect(g, 3 + i * 36 + x * 6, 23 + y * 5, 9, 15, '#4a2545'))
  })
  // Stack 8 layers from back to front to give WELCOME its depth.
  for (let depth = 7; depth >= 0; depth--) {
    const color = y => (depth > 5 ? '#4a2545' : depth ? '#b33f78' : TITLE_ROWS[y])
    ;[...'WELCOME'].forEach((letter, i) => {
      const paint = (x, y) => rect(g, 4 + i * 36 + x * 6, 24 + y * 5 + depth, 7, 6, color(y))
      if (letter !== 'O') return eachBit(FONT[letter], 5, paint)
      // The O is filled in so the heart can sit on it.
      for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if ((x > 0 && x < 4) || (y > 0 && y < 6)) paint(x, y)
    })
  }
  eachBit(HEART, 7, (x, y) => rect(g, 153 + x * 3, 33 + y * 3, 3, 3, '#4f9463'))
}

export function drawRobot(canvas) {
  const g = context(canvas, 32, 34)
  const [ink, rose, pink, cream] = ['#48204c', '#e65a93', '#ffb7d5', '#fff4eb']
  const box = (x, y, w, h, color) => rect(g, x, y, w, h, color)
  const block = (x, y, w, h, color) => {
    box(x, y, w, h, ink)
    box(x + 1, y + 1, w - 2, h - 2, color)
  }
  // Antenna
  block(15, 3, 2, 5, ink)
  block(14, 0, 4, 4, rose)
  box(15, 1, 1, 1, cream)
  // Head
  block(2, 11, 28, 7, rose)
  block(5, 6, 22, 15, pink)
  box(7, 5, 18, 2, ink)
  box(7, 6, 18, 2, cream)
  box(6, 8, 2, 9, cream)
  block(8, 9, 16, 10, ink)
  // Face
  for (const x of [10, 19]) {
    box(x, 13, 3, 1, cream)
    box(x + 1, 12, 1, 1, cream)
    box(x, 15, 2, 1, rose)
  }
  box(15, 15, 2, 1, pink)
  // Body, arms and feet
  block(9, 20, 14, 10, cream)
  block(6, 23, 4, 6, pink)
  block(22, 23, 4, 6, pink)
  block(9, 29, 6, 4, pink)
  block(17, 29, 6, 4, pink)
  // Scarf
  block(7, 19, 18, 5, rose)
  box(8, 20, 15, 1, pink)
  block(23, 21, 5, 9, rose)
  box(24, 27, 3, 1, pink)
  // Heart
  box(14, 25, 1, 1, rose)
  box(16, 25, 1, 1, rose)
  box(14, 26, 3, 1, rose)
  box(15, 27, 1, 1, rose)
}
