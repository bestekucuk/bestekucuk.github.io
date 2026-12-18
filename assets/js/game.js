// "Everyone home": collect three kittens and reach the house. The map is a 7 x 5 grid, cells numbered 0-34.
import {$, openWindow} from './dom.js'
import {rect} from './pixels.js'

const COLUMNS = 7
const CELLS = 35
const TILE = 32
const START = 28
const HOME = 34
const WALLS = [8, 9, 11, 12, 22, 23, 25, 26]
const FRIENDS = [1, 17, 5]
const FRIEND_COLORS = ['#ff88ae', '#a994ec', '#ffbf4a']
const KEYS = {ArrowUp: -COLUMNS, ArrowDown: COLUMNS, ArrowLeft: -1, ArrowRight: 1}

const left = cell => (cell % COLUMNS) * TILE
const top = cell => Math.floor(cell / COLUMNS) * TILE

// Breadth-first search, so the result is always a shortest path.
function path(from, to) {
  const queue = [[from]]
  const seen = new Set(queue[0])
  while (queue.length) {
    const route = queue.shift()
    const cell = route.at(-1)
    if (cell === to) return route.slice(1)
    for (const next of [cell + 1, cell - 1, cell + COLUMNS, cell - COLUMNS]) {
      const onMap = next >= 0 && next < CELLS && Math.abs(left(cell) - left(next)) <= TILE
      if (onMap && !WALLS.includes(next) && !seen.has(next)) {
        seen.add(next)
        queue.push([...route, next])
      }
    }
  }
  return []
}

function shortestTrip() {
  const orders = FRIENDS.flatMap(a =>
    FRIENDS.filter(b => b !== a).map(b => [START, a, b, FRIENDS.find(c => c !== a && c !== b), HOME]),
  )
  return Math.min(...orders.map(stops => stops.slice(1).reduce((sum, stop, i) => sum + path(stops[i], stop).length, 0)))
}

export function setupGame(robot) {
  const town = $('#town')
  const g = town.getContext('2d')
  const message = $('#msg')
  const again = $('#again')
  const best = shortestTrip()
  let position, steps, waiting, trail, won, record, walking

  function drawTrees(x, y) {
    for (let i = 0; i < 2; i++) {
      const u = x + 3 + 14 * i
      const v = y + 4 + 6 * i
      rect(g, u + 5, v + 10, 3, 8, '#87536b')
      rect(g, u, v + 5, 13, 9, '#438879')
      rect(g, u + 2, v, 9, 11, '#6eb87f')
      rect(g, u + 3, v + 2, 4, 3, '#c5ed87')
      rect(g, u + 8, v + 7, 3, 3, '#ff9ab9')
    }
  }

  function drawHouse(x, y) {
    rect(g, x + 6, y + 14, 20, 15, '#af628e')
    rect(g, x + 8, y + 14, 16, 13, '#fff8ea')
    rect(g, x + 13, y + 19, 6, 10, '#874784')
    for (let i = 0; i < 7; i++) rect(g, x + 14 - 2 * i, y + 2 * i + 2, 4 + 4 * i, 2, '#d34270')
    rect(g, x + 14, y + 10, 4, 4, '#ffe684')
  }

  function drawKitten(x, y, color) {
    const ink = '#532650'
    rect(g, x + 6, y + 9, 20, 17, ink)
    rect(g, x + 8, y + 11, 16, 13, color)
    for (const side of [8, 20]) {
      rect(g, x + side, y + 5, 4, 6, ink)
      rect(g, x + side + 1, y + 7, 2, 5, color)
      rect(g, x + side + 1, y + 16, 2, 3, ink)
    }
    rect(g, x + 15, y + 19, 2, 2, ink)
  }

  function draw() {
    rect(g, 0, 0, 224, 160, '#b7dcbb')
    for (let cell = 0; cell < CELLS; cell++) {
      const x = left(cell)
      const y = top(cell)
      if (WALLS.includes(cell)) {
        drawTrees(x, y)
        continue
      }
      rect(g, x, y, TILE, TILE, '#ffc8b9')
      rect(g, x + 1, y + 1, TILE - 2, TILE - 2, '#ffecd0')
      if (trail.has(cell)) rect(g, x + 14, y + 14, 4, 4, '#e2809c')
      if (cell === HOME) drawHouse(x, y)
      if (waiting.has(cell)) drawKitten(x, y, FRIEND_COLORS[FRIENDS.indexOf(cell)])
    }
    g.imageSmoothingEnabled = false
    g.drawImage(robot, left(position) + 2, top(position) + 1, 28, 30)
    $('#stats').textContent = `♥ ${3 - waiting.size}/3  ·  ${steps} steps` + (record ? `  ·  Best ${record}` : '')
  }

  const stopWalking = () => clearInterval(walking)

  function reset() {
    stopWalking()
    position = START
    steps = 0
    waiting = new Set(FRIENDS)
    trail = new Set()
    won = false
    message.textContent = 'Tap the paths or use arrow keys. Pick up all three kittens and take them home.'
    again.textContent = 'Restart'
    draw()
  }

  function arriveHome() {
    if (waiting.size) {
      message.textContent = 'Someone’s still waiting. Let’s go back for them!'
      return
    }
    won = true
    record = Math.min(record || Infinity, steps)
    message.textContent =
      'Everyone’s home. Thanks for leaving no one behind. ♥ ' +
      (steps === best ? 'Shortest route!' : `Shortest possible route: ${best} steps.`)
    again.textContent = 'Play again'
  }

  function move(next) {
    if (won || path(position, next).length !== 1) return
    trail.add(position)
    position = next
    steps++
    if (waiting.delete(next)) {
      message.textContent = [
        'Everyone’s aboard! Head for the pink roof.',
        'Two friends on board. One more to find!',
        'A tiny passenger! Let’s find the others.',
      ][waiting.size]
    }
    if (position === HOME) arriveHome()
    draw()
  }

  town.onclick = event => {
    const box = town.getBoundingClientRect()
    const column = Math.floor(((event.clientX - box.left) * COLUMNS) / box.width)
    const row = Math.floor(((event.clientY - box.top) * 5) / box.height)
    const route = path(position, column + COLUMNS * row)
    stopWalking()
    walking = setInterval(() => {
      if (route.length) move(route.shift())
      if (!route.length || won) stopWalking()
    }, 95)
  }

  const trip = $('#trip')
  trip.onkeydown = event => {
    const step = KEYS[event.key]
    if (!step) return
    event.preventDefault()
    stopWalking()
    move(position + step)
  }
  trip.onclose = stopWalking
  again.onclick = reset
  $('#play').onclick = () => {
    reset()
    openWindow(trip)
  }
  $('#story').onclick = () => {
    trip.close()
    openWindow($('#route'))
  }
}
