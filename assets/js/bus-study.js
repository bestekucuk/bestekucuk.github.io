// Table I of the IEEE CAMAD paper: total waiting minutes and trip count per iteration checkpoint.
import {$, el} from './dom.js'

const ORIGINAL = {minutes: 1609632, trips: 110}
const RESULTS = {
  100: {greedy: {minutes: 1581814, trips: 112}, genetic: {minutes: 1420848, trips: 108}},
  200: {greedy: {minutes: 1527556, trips: 109}, genetic: {minutes: 1326174, trips: 106}},
  1000: {greedy: {minutes: 1385503, trips: 107}, genetic: {minutes: 1212959, trips: 100}},
  2000: {greedy: {minutes: 1311464, trips: 97}, genetic: {minutes: 1081957, trips: 90}},
  5000: {greedy: {minutes: 1177380, trips: 96}, genetic: {minutes: 1084127, trips: 89}},
  10000: {greedy: {minutes: 1396852, trips: 93}, genetic: {minutes: 1080293, trips: 89}},
}
const format = number => number.toLocaleString('en-US')

function bar(name, {minutes, trips}, color) {
  const fill = el('div')
  fill.style.width = (100 * minutes) / ORIGINAL.minutes + '%'
  fill.style.background = color
  return el('div', {className: 'bar'}, el('strong', {}, name), ` · ${format(minutes)} min · ${trips} trips`, el('div', {className: 'track'}, fill))
}

export function setupBusStudy() {
  const runs = $('#runs')
  const show = () => {
    const {greedy, genetic} = RESULTS[runs.value]
    $('#bars').replaceChildren(bar('Original', ORIGINAL, '#817795'), bar('Greedy', greedy, '#7854b6'), bar('Genetic', genetic, '#c82b73'))
    $('#saving').textContent =
      `The genetic schedule saves ${format(ORIGINAL.minutes - genetic.minutes)} passenger-minutes versus the original ` +
      `and ${format(greedy.minutes - genetic.minutes)} versus greedy search at ${format(+runs.value)} iterations.`
  }
  runs.onchange = show
  show()
}
