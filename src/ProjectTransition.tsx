import { Component, type ReactNode } from 'react'

type Props = { slug?: string, children: ReactNode }
type Snapshot = ReturnType<typeof capture>

function capture(slug: string, detail: boolean) {
  const page = document.querySelector<HTMLElement>(detail ? '.study' : '.project-index')
  const item = page?.querySelector<HTMLElement>(detail ? '.project-intro' : '[data-project="' + slug + '"]')
  const title = item?.querySelector('h1,h2')
  const image = item?.querySelector('.project-cover')
  if (!page || !item || !title || !image) return
  const rect = page.getBoundingClientRect()
  const copy = page.cloneNode(true) as HTMLElement
  Object.assign(copy.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px' })
  copy.querySelectorAll('section:not(:first-child),video,dialog').forEach(el => el.remove())
  copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'))
  const selected = copy.querySelector<HTMLElement>(detail ? '.project-intro' : '[data-project="' + slug + '"]')!
  selected.querySelectorAll<HTMLElement>('h1,h2,.project-cover').forEach(el => el.style.visibility = 'hidden')
  return {
    copy, selected, card: item.getBoundingClientRect(), image: image.getBoundingClientRect(),
    title: title.getBoundingClientRect(), size: parseFloat(getComputedStyle(title).fontSize),
  }
}

function smooth(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

function expand(list: NonNullable<Snapshot>, detail: NonNullable<Snapshot>, opening: boolean) {
  const header = document.querySelector('.bar')!.getBoundingClientRect().bottom
  if (detail.title.bottom < header || list.card.bottom < header || list.card.top > innerHeight) return
  const layer = document.createElement('div')
  layer.inert = true
  layer.className = 'project-motion'
  const box = document.createElement('div')
  box.className = 'expansion'
  const image = list.selected.querySelector('.project-cover')!.cloneNode(true) as HTMLElement
  image.style.visibility = 'visible'
  const word = document.createElement('span')
  word.className = 'moving-title'
  word.textContent = list.selected.querySelector('h2')!.textContent
  word.style.fontSize = list.size + 'px'
  const heading = list.copy.querySelector<HTMLElement>('.titleline')!
  const others = [...list.copy.querySelectorAll<HTMLElement>('.project-card')].filter(el => el !== list.selected)
  const reading = detail.copy.querySelector<HTMLElement>('.reading')!
  layer.append(list.copy, box, detail.copy, image, word)
  document.body.append(layer)
  const viewport = new DOMRect(0, header, layer.clientWidth, innerHeight - header)
  let frame = 0
  const initialY = scrollY
  const onScroll = () => { if (scrollY !== initialY) stop() }
  const stop = () => {
    cancelAnimationFrame(frame)
    layer.remove()
    window.removeEventListener('resize', stop)
    window.removeEventListener('scroll', onScroll)
  }
  const start = performance.now()
  function tick(now: number) {
    const elapsed = Math.max(0, (now - start) / 580)
    if (elapsed >= 1) return stop()
    // A-expand uses the same timeline in reverse for the return trip.
    const r = opening ? elapsed : 1 - elapsed
    const v = smooth(r)
    const mix = (a: number, b: number) => a + (b - a) * v
    function place(el: HTMLElement, a: DOMRect, b: DOMRect, radius: number) {
      Object.assign(el.style, {
        left: mix(a.x,b.x) + 'px', top: mix(a.y,b.y) + 'px',
        width: mix(a.width,b.width) + 'px', height: mix(a.height,b.height) + 'px',
        borderRadius: radius + 'px',
      })
    }
    heading.style.transform = 'translateY(' + -56 * v + 'px)'
    heading.style.opacity = String(1 - smooth(r / .4))
    for (const card of others) {
      card.style.transform = 'translateY(' + 76 * v + 'px)'
      card.style.opacity = String(1 - smooth((r - .01) / .46))
    }
    list.selected.style.opacity = String(1 - smooth(r / .42))
    place(box, list.card, viewport, mix(14, 0))
    box.style.opacity = String(Math.sin(v * Math.PI) * .94)
    detail.copy.style.opacity = String(smooth((r - .47) / .53))
    reading.style.transform = 'translateY(' + 80 * (1 - v) + 'px)'
    reading.style.opacity = String(smooth((r - .45) / .55))
    place(image, list.image, detail.image, mix(10, 14))
    const a = list.title, b = detail.title
    word.style.left = mix(a.x, b.x) + 'px'
    word.style.top = mix(a.y + a.height/2, b.y + b.height/2) + 'px'
    word.style.transform = 'translateY(-50%) scale(' + mix(1, detail.size / list.size) + ')'
    word.style.letterSpacing = mix(-.04, -.055) + 'em'
    frame = requestAnimationFrame(tick)
  }
  tick(start)
  window.addEventListener('resize', stop)
  window.addEventListener('scroll', onScroll)
  return stop
}

// Capture before React removes the outgoing route. Measure the destination
// after React Router has restored its scroll position, including browser Back.
export default class ProjectTransition extends Component<Props> {
  cancel?: () => void

  getSnapshotBeforeUpdate(prev: Props) {
    const slug = prev.slug ?? this.props.slug
    if (slug && !!prev.slug !== !!this.props.slug && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return capture(slug, !!prev.slug) ?? null
    }
    return null
  }

  componentDidUpdate(prev: Props, _: unknown, before: Snapshot | null) {
    if (prev.slug === this.props.slug) return
    this.cancel?.()
    const slug = prev.slug ?? this.props.slug
    if (!slug) return
    const opening = !!this.props.slug
    if (!opening) document.querySelector<HTMLElement>('[data-project="' + slug + '"]')?.focus({ preventScroll: true })
    if (!before) return
    const after = capture(slug, opening)
    if (after) this.cancel = opening ? expand(before, after, true) : expand(after, before, false)
  }

  componentWillUnmount() { this.cancel?.() }
  render() { return this.props.children }
}
