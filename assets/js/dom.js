export const $ = selector => document.querySelector(selector)

// el('a', {className: 'x', href: '/'}, 'text', child) -> element. Strings always become text, never HTML.
export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}

export const externalLink = (label, href) => el('a', {href, target: '_blank', rel: 'noopener'}, label + ' ↗')

export function openWindow(dialog) {
  dialog.showModal()
  dialog.scrollTop = 0
}
