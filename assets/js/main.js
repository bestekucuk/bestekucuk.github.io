import {setupBusStudy} from './bus-study.js'
import {$, el, openWindow} from './dom.js'
import {setupGame} from './game.js'
import {drawLandscape, drawRobot, drawTitle} from './pixels.js'
import {showProjects} from './projects.js'

const TABS = [
  {id: 'about', label: 'About Me', caption: 'about.txt - Notepad'},
  {id: 'projects', label: 'Projects', caption: '♥ Projects.exe'},
  {id: 'ai-lab', label: 'AI Lab', caption: 'ai-lab — build log'},
  {id: 'contact', label: 'Contact', caption: '♥ Contact.exe'},
]
const GREETINGS = ['Hi! ♥', 'Bip bop!', '♥ ♥ ♥', 'Zero bugs today!', 'You found me!', 'Sending you a byte of love ♥', 'Beep! Need a hug?']

function setupMenu() {
  const panel = $('#panel')
  const visited = new Set()
  let selected = 1

  const buttons = TABS.map((tab, i) => el('button', {type: 'button', onclick: () => open(i)}, tab.label))
  $('#menu').append(...buttons)

  function select(i) {
    selected = (i + TABS.length) % TABS.length
    buttons.forEach((button, j) => button.classList.toggle('chosen', j === selected))
  }

  function open(i) {
    select(i)
    visited.add(i)
    buttons[i].classList.add('seen')
    $('#count').textContent = `EXPLORED ${visited.size} / ${TABS.length}`
    $('#caption').textContent = TABS[i].caption
    panel.dataset.tab = TABS[i].id
    for (const section of panel.querySelectorAll('section')) section.hidden = section.id !== TABS[i].id
    openWindow(panel)
  }

  select(selected)
  $('#viewProjects').onclick = () => open(TABS.findIndex(tab => tab.id === 'projects'))
  addEventListener('keydown', event => {
    if ($('dialog[open]')) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      select(selected + (event.key === 'ArrowRight' ? 1 : -1))
      buttons[selected].focus()
    } else if (event.key === 'Enter' && event.target === document.body) open(selected)
  })
}

function setupRobot(robot) {
  const speech = $('#speech')
  let line = 0
  let timer
  $('#pet').onclick = () => {
    clearTimeout(timer)
    speech.textContent = GREETINGS[line++ % GREETINGS.length]
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      robot.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-8px) rotate(6deg)'}, {transform: 'translateY(0)'}], 320)
    }
    timer = setTimeout(() => (speech.textContent = ''), 3200)
  }
}

function setupNotepad() {
  const paper = $('#paper')
  const copy = $('#copyNote')
  const zoom = $('#zoomNote')
  $('#saveNote').onclick = () => {
    const href = URL.createObjectURL(new Blob([paper.innerText], {type: 'text/plain;charset=utf-8'}))
    el('a', {href, download: 'about.txt'}).click()
    setTimeout(() => URL.revokeObjectURL(href), 1000)
  }
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(paper.innerText)
      copy.textContent = 'Copied!'
    } catch {
      getSelection().selectAllChildren(paper)
      copy.textContent = 'Ctrl+C'
    }
    setTimeout(() => (copy.textContent = 'Copy'), 1800)
  }
  zoom.onclick = () => {
    const big = paper.classList.toggle('big')
    zoom.textContent = big ? 'Zoom −' : 'Zoom +'
    zoom.ariaPressed = String(big)
  }
}

const robot = $('#bot')
const landscape = () => drawLandscape($('#sky'))
landscape()
addEventListener('resize', landscape)
drawTitle($('#title'))
drawRobot(robot)

for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => button.closest('dialog').close()
setupMenu()
setupRobot(robot)
setupNotepad()
setupBusStudy()
setupGame(robot)
showProjects()
