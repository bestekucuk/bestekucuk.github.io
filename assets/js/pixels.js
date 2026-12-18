// Everything drawn on canvas: the title, the robot and the sunset background.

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
const TITLE_ROWS = ['#fff6e8', '#ffe2ed', '#ffd4e8', '#ffbbdb', '#ffabcf', '#ff94bf', '#fa86b5']

function eachBit(rows, width, paint) {
  rows.forEach((row, y) => {
    for (let x = 0; x < width; x++) if (row & (1 << (width - 1 - x))) paint(x, y)
  })
}

export function drawTitle(canvas) {
  const g = context(canvas, 258, 66)
  ;[...'* HELLO AND *'].forEach((letter, i) => {
    if (FONT[letter]) eachBit(FONT[letter], 5, (x, y) => rect(g, 52 + i * 12 + x * 2, 1 + y * 2, 2, 2, '#ffc3e4'))
  })
  // Stack 8 layers from back to front to give WELCOME its depth.
  for (let depth = 7; depth >= 0; depth--) {
    const color = y => (depth > 5 ? '#642954' : depth ? '#bd5084' : TITLE_ROWS[y])
    ;[...'WELCOME'].forEach((letter, i) => {
      const paint = (x, y) => rect(g, 4 + i * 36 + x * 6, 24 + y * 5 + depth, 7, 6, color(y))
      if (letter !== 'O') return eachBit(FONT[letter], 5, paint)
      // The O is filled in so the heart can sit on it.
      for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if ((x > 0 && x < 4) || (y > 0 && y < 6)) paint(x, y)
    })
  }
  eachBit(HEART, 7, (x, y) => rect(g, 153 + x * 3, 33 + y * 3, 3, 3, '#762450'))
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

export function drawLandscape(canvas) {
  const height = 320
  const horizon = 238
  const width = Math.max(180, Math.round((height * innerWidth) / innerHeight))
  const g = context(canvas, width, height)

  const sky = g.createLinearGradient(0, 0, 0, height)
  const stops = [[0, '#211333'], [0.32, '#482459'], [0.5, '#965492'], [0.64, '#fc95b4'], [0.72, '#ffccaa'], [0.74, '#533464'], [1, '#241439']]
  for (const [at, color] of stops) sky.addColorStop(at, color)
  g.fillStyle = sky
  g.fillRect(0, 0, width, height)

  // Seeded, so the sky looks the same on every visit.
  let seed = 12
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  for (let i = 0; i < width * 0.55; i++) {
    const x = random() * width
    const y = random() * 194
    rect(g, x, y, 1, 1, '#ffe2f5aa')
    if (i % 13 === 0) {
      rect(g, x - 1, y, 3, 1, '#fff4cd')
      rect(g, x, y - 2, 1, 5, '#fff4cd')
    }
  }
  // Clouds
  for (let i = 0; i < 45; i++) {
    const x = random() * width
    const y = 135 + random() * 78
    for (let j = 0; j < 8; j++) rect(g, x + random() * 40, y - random() * 6, Math.floor(8 + random() * 23), 2, '#ffd8df44')
  }
  // Three ridges, with trees on the closest one
  ;['#a45f99', '#6d407e', '#462957'].forEach((color, ridge) => {
    for (let x = 0; x < width; x += 2) {
      const waves = Math.sin(x * 0.034 + ridge) * 7 + Math.cos(x * 0.073) * 3
      const valley = 36 * Math.pow(Math.abs((2 * x) / width - 1), 2)
      const y = 204 + ridge * 10 + waves - valley + random() * 2
      rect(g, x, y, 2, 240 - y, color)
      if (ridge === 2 && random() < 0.32) {
        const tree = 4 + random() * 18
        for (let j = 0; j < tree; j++) rect(g, x - Math.floor(j / 5), y - tree + j, 1 + 2 * Math.floor(j / 5), 2, color)
      }
    }
  })
  // Grid floor
  rect(g, 0, horizon, width, height - horizon, '#271637')
  g.strokeStyle = '#aa548d99'
  g.lineWidth = 0.55
  for (let i = -50; i <= 50; i++) {
    g.beginPath()
    g.moveTo(width / 2 + i * 9, horizon)
    g.lineTo(width / 2 + i * 54, height)
    g.stroke()
  }
  for (let i = 0; i < 12; i++) rect(g, 0, horizon + i * i, width, 1, '#ac51966b')
}
