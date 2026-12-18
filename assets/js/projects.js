// Project cards, the shared project window and the AI Lab table.
import {projects, lab, offlineFeed} from './content.js'
import {$, el, externalLink, openWindow} from './dom.js'

const FEED_URL = 'https://raw.githubusercontent.com/bestekucuk/portfolio-ai-agent/main/feed.json'
const sameUrl = (a, b) => a?.toLowerCase() === b.toLowerCase()

function validCards(feed) {
  const lists = ['sections', 'stack', 'features', 'architecture', 'roadmap']
  return Object.entries(feed).filter(
    ([repo, card]) => /^[\w.-]+$/.test(repo) && !['.', '..'].includes(repo) && card && lists.every(key => Array.isArray(card[key])),
  )
}

// Turns a reviewed feed card into the same shape as an entry in content.js.
function fromFeed(repo, card, url) {
  const featured = card.sections.includes('Featured Projects')
  return {
    name: card.name,
    category: featured ? 'Featured / ' + card.status : card.stack.slice(0, 2).join(' / '),
    teaser: card.description,
    folder: repo + '/',
    status: card.status,
    description: card.description,
    features: card.features,
    roadmap: card.roadmap,
    stack: card.stack,
    links: [{label: 'View on GitHub', url}],
    steps: card.architecture.map((step, i) => {
      const [title, ...detail] = step.split(' — ')
      return {
        title: detail.length ? title : 'Step ' + (i + 1),
        detail: detail.join(' — ') || step,
        tip: `${i + 1} / ${card.architecture.length} · ${step}`,
      }
    }),
  }
}

// A feed card replaces the entry that links to the same repository, or is added as a new one.
function mergeFeed(feed) {
  const allProjects = [...projects]
  const allLab = [...lab]
  for (const [repo, card] of validCards(feed)) {
    const url = 'https://github.com/bestekucuk/' + repo
    if (card.sections.some(section => section.endsWith('Projects'))) {
      const at = allProjects.findIndex(project => project.links?.some(link => sameUrl(link.url, url)))
      allProjects.splice(at < 0 ? allProjects.length : at, at < 0 ? 0 : 1, fromFeed(repo, card, url))
    }
    if (card.sections.includes('AI Lab')) {
      const at = allLab.findIndex(row => sameUrl(row.url, url))
      allLab.splice(Math.max(at, 0), at < 0 ? 0 : 1, {...card, url})
    }
  }
  return {allProjects, allLab}
}

function workflow(steps) {
  const output = el('output', {}, 'Select a step to see how it works.')
  const buttons = steps.map(step => {
    const button = el('button', {type: 'button', ariaPressed: 'false'}, step.title, el('em', {}, step.detail))
    const explain = () => {
      for (const other of buttons) other.ariaPressed = String(other === button)
      output.textContent = step.tip
    }
    for (const event of ['mouseenter', 'focus', 'click']) button.addEventListener(event, explain)
    return button
  })
  return el('div', {className: 'flow', role: 'group', ariaLabel: 'Interactive project walkthrough'}, ...buttons, output)
}

function openProject(project) {
  if (project.dialog) return openWindow($('#' + project.dialog))
  $('#projectFolder').textContent = project.folder
  $('#projectBody').replaceChildren(
    el('div', {},
      el('span', {className: 'status'}, project.status),
      el('h2', {}, project.name),
      el('p', {}, project.description),
      el('ul', {}, ...project.features.map(feature => el('li', {}, feature))),
      ...(project.roadmap?.length ? [el('p', {}, 'Next: ' + project.roadmap.join(' · '))] : []),
      el('div', {className: 'tags'}, ...project.stack.map(tech => el('span', {}, tech))),
      ...project.links.map(link => externalLink(link.label, link.url)),
    ),
    ...(project.steps.length ? [workflow(project.steps)] : []),
  )
  openWindow($('#project'))
}

const projectCard = project =>
  el('button', {type: 'button', className: 'card', onclick: () => openProject(project)},
    el('strong', {}, project.name),
    el('small', {}, project.category.replace(' / ', ' · ')),
    el('span', {}, project.teaser),
  )

function labRow(row) {
  const highlight = ['building', 'published'].includes(row.status)
  return el('tr', {},
    el('td', {},
      el('strong', {}, externalLink(row.name, row.url)),
      el('p', {}, row.description),
      ...(row.linkLabel ? [externalLink(row.linkLabel, row.url)] : []),
    ),
    el('td', {}, row.stack.join(' · ')),
    el('td', {}, row.date),
    el('td', {}, el('span', {className: highlight ? 'badge live' : 'badge'}, row.status.replace(/^./, letter => letter.toUpperCase()))),
  )
}

function render(feed) {
  const {allProjects, allLab} = mergeFeed(feed)
  $('.works').replaceChildren(...allProjects.map(projectCard))
  $('#ai-lab tbody').replaceChildren(...allLab.map(labRow))
}

export async function showProjects() {
  render(offlineFeed)
  try {
    const response = await fetch(FEED_URL, {signal: AbortSignal.timeout(4500)})
    if (!response.ok) throw Error('Feed answered ' + response.status)
    const feed = await response.json()
    // Skip the redraw when nothing changed, so keyboard focus stays where it is.
    if (JSON.stringify(feed) !== JSON.stringify(offlineFeed)) render(feed)
  } catch (error) {
    console.warn('Using the offline project cards', error)
  }
}
