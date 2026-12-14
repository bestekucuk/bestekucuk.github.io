// Both layouts use the same approved snapshot. Keep the first card available offline.
(async () => {
  const fallback = {
  "portfolio-ai-agent": {
    "name": "Portfolio AI Agent",
    "description": "I wanted to keep detailed READMEs without rewriting every change for my portfolio. This agent turns repository updates into short project cards I can review.",
    "status": "building",
    "date": "Dec 2026",
    "sections": [
      "Projects",
      "AI Lab"
    ],
    "stack": [
      "Python",
      "GitHub Actions",
      "Copilot CLI"
    ],
    "features": [
      "A daily scan compares public repositories with the previous inventory.",
      "Only eligible changes need a new draft during a regular scan.",
      "I choose which drafts appear on the site."
    ],
    "architecture": [
      "Discover — Compare public repository metadata with the last successful scan.",
      "Draft — Send the README and editorial rules to Copilot CLI.",
      "Validate — Check the card structure and calculate its score in Python.",
      "Publish — Add an approved card to the feed shared by Projects and AI Lab."
    ],
    "roadmap": []
  }
}
  let feed = fallback
  try {
    const response = await fetch('https://raw.githubusercontent.com/bestekucuk/portfolio-ai-agent/main/feed.json', {signal: AbortSignal.timeout(4500)})
    if (!response.ok) throw Error(response.status)
    const data = await response.json()
    if (data && typeof data === 'object' && !Array.isArray(data)) feed = data
  } catch (error) { console.warn('Using offline portfolio card', error) }

  const grid = document.querySelector('#projects .works, #projects .proj')
  const pixel = grid.classList.contains('works')
  const lab = document.querySelector('#ai-lab tbody, #labrows')
  function add(parent, tag, label = '', cls = '') {
    const el = document.createElement(tag)
    el.textContent = label
    el.className = cls
    parent.append(el)
    return el
  }
  function link(parent, label, url) {
    const a = add(parent, 'a', label + ' ↗')
    a.href = url
    a.target = '_blank'
    a.rel = 'noopener'
  }
  for (const [repo, c] of Object.entries(feed)) {
    if (!/^[\w.-]+$/.test(repo) || ['.', '..'].includes(repo) || !c?.sections?.includes) continue
    const url = 'https://github.com/bestekucuk/' + repo
    const existing = parent => Array.from(parent.querySelectorAll('a')).find(a => a.href.toLowerCase() === url.toLowerCase())
    if (c.sections.includes('AI Lab')) {
      const row = existing(lab)?.closest('tr') || lab.insertRow(0)
      row.replaceChildren()
      const cell = row.insertCell()
      link(add(cell, pixel ? 'strong' : 'b'), c.name, url)
      add(cell, pixel ? 'span' : 'small', c.description)
      row.insertCell().textContent = c.stack.join(' · ')
      row.insertCell().textContent = c.date
      add(row.insertCell(), 'span', c.status === 'building' ? 'building ♥' : c.status, pixel ? 'pub' : 'st on')
    }
    if (!c.sections.some(s => s.endsWith('Projects'))) continue
    let body, flow
    if (pixel) {
      const old = existing(document)?.closest('dialog.work') ||
        Array.from(document.querySelectorAll('dialog.work')).find(d => existing(d))
      const btn = (old && grid.querySelector('[onclick*="' + old.id + '\'"]')) || add(grid,'button','','card')
      btn.replaceChildren()
      add(btn,'small', c.sections.includes('Featured Projects') ? 'Featured / ' + c.status : c.stack.slice(0,2).join(' / '))
      add(btn,'strong',c.name + ' ↗')
      add(btn,'span',c.description)
      const dialog = old || add(document.body,'dialog','','work')
      dialog.replaceChildren()
      dialog.removeAttribute('aria-labelledby')
      dialog.setAttribute('aria-label',c.name)
      btn.onclick = () => { dialog.showModal(); dialog.scrollTop = 0 }
      const header = add(dialog,'header')
      add(header,'b',repo + '/')
      const close = add(header,'button','×')
      close.setAttribute('aria-label','Back to projects')
      close.onclick = () => dialog.close()
      const split = add(dialog,'div','','split')
      body = add(split,'div')
      flow = add(split,'aside','','flow')
    } else {
      const win = existing(grid)?.closest('.win') || add(grid,'div','','win wide')
      win.replaceChildren()
      add(add(win,'div','','bar'),'span',repo + '/')
      const split = add(win,'div','','body')
      body = add(split,'div','','txt')
      flow = add(split,'ol','','flow')
    }
    add(body,'small',c.status,'tag')
    add(body,pixel ? 'h2' : 'h3',c.name)
    add(body,'p',c.description)
    const list = add(body,'ul')
    for (const item of c.features) add(list,'li',item)
    if (c.roadmap.length) add(body,'p','Next: ' + c.roadmap.join(' · '))
    const tags = add(body,'div','','tags')
    for (const tech of c.stack) add(tags,'span',tech,'tag')
    link(body,'View on GitHub',url)
    for (const [i, step] of c.architecture.entries()) {
      if (!pixel) { add(flow,'li',step); continue }
      const b = add(flow,'button',step.includes(' — ') ? step.split(' — ')[0] : 'Step ' + (i+1))
      add(b,'em',step.split(' — ').pop())
      b.setAttribute('aria-pressed','false')
      const explain = () => {
        for (const node of flow.querySelectorAll('button')) node.setAttribute('aria-pressed',String(node === b))
        flow.querySelector('output').textContent = (i+1) + ' / ' + c.architecture.length + ' · ' + step
      }
      for (const event of ['click','focus','mouseenter']) b.addEventListener(event,explain)
    }
    if (pixel && c.architecture.length) add(flow,'output','Select a step to follow the workflow.')
  }
})()
