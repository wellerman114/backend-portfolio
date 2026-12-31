import { useEffect, useState } from 'react'

/** Sections of the home page in reading order. The header follows them while scrolling. */
const sections = [
  ['home', '.opening'],
  ['about', '#about'],
  ['projects', '#projects'],
  ['engineering', '#engineering'],
] as const

export type SectionName = (typeof sections)[number][0]

export function useCurrentSection(enabled: boolean) {
  const [current, setCurrent] = useState<SectionName>('home')
  useEffect(() => {
    if (!enabled) return
    const sync = () => {
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const passed = sections.filter(([, selector]) => {
        const top = document.querySelector(selector)?.getBoundingClientRect().top
        return top !== undefined && top <= innerHeight * 0.45
      })
      setCurrent(atEnd ? 'engineering' : (passed.at(-1)?.[0] ?? 'home'))
    }
    sync()
    addEventListener('scroll', sync, { passive: true })
    addEventListener('resize', sync)
    return () => {
      removeEventListener('scroll', sync)
      removeEventListener('resize', sync)
    }
  }, [enabled])
  return current
}

/** The router jumps to a fragment. Glide only for this click, so Back still restores at once. */
export function glide() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { style } = document.documentElement
  const stop = () => {
    style.scrollBehavior = ''
    clearTimeout(timer)
    removeEventListener('scrollend', stop)
  }
  const timer = setTimeout(stop, 1500)
  style.scrollBehavior = 'smooth'
  addEventListener('scrollend', stop)
}

const chapters = ['.opening', '#about', '#stack', '#projects', '#engineering']

/** On a computer, one turn of the wheel shows the next chapter. A chapter taller than the screen is read to its end first. */
export function useChapterWheel() {
  useEffect(() => {
    let frame = 0
    let at = 0
    let busyUntil = 0
    let lastWheel = 0
    let last = 0
    let moved = 0
    let used = false
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const go = (goal: number) => {
      const from = scrollY
      const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700
      busyUntil = performance.now() + Math.max(time, 300)
      if (!time) return scrollTo({ top: goal, behavior: 'instant' })
      let start = 0
      at = from
      const move = (now: number) => {
        // Something else moved the page, such as a menu link or the scroll bar.
        if (Math.abs(scrollY - at) > 2) return stop()
        start ||= now
        const t = Math.min(1, (now - start) / time)
        at = from + (goal - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
        scrollTo({ top: at, behavior: 'instant' })
        frame = t < 1 ? requestAnimationFrame(move) : 0
      }
      frame = requestAnimationFrame(move)
    }
    const find = (down: boolean) => {
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const max = document.documentElement.scrollHeight - innerHeight
      const all = chapters.flatMap((selector) => document.querySelector<HTMLElement>(selector) ?? [])
      const tops = all.map((el) => el.getBoundingClientRect().top + scrollY)
      const starts = all.map((el, i) =>
        Math.min(max, Math.max(0, tops[i] - padding - parseFloat(getComputedStyle(el).scrollMarginTop))))
      // Where the last part of each chapter is on screen.
      const ends = all.map((el, i) =>
        Math.min(max, Math.max(starts[i], Math.min(tops[i] + el.offsetHeight, tops[i + 1] ?? Infinity) - innerHeight)))
      const now = Math.max(0, starts.filter((start) => start <= scrollY + 4).length - 1)
      const page = (innerHeight - padding) * 0.85
      if (down) return ends[now] - scrollY > 40 ? Math.min(ends[now], scrollY + page) : (starts[now + 1] ?? max)
      if (scrollY - starts[now] > 4) return Math.max(starts[now], scrollY - page)
      return now ? (ends[now - 1] - starts[now - 1] > 40 ? ends[now - 1] : starts[now - 1]) : 0
    }
    const turn = (e: WheelEvent) => {
      const sideways = Math.abs(e.deltaX) >= Math.abs(e.deltaY)
      if (innerWidth <= 960 || sideways || !e.cancelable || e.defaultPrevented || e.ctrlKey || e.shiftKey) return
      if (document.querySelector('dialog[open]')) return
      e.preventDefault()
      const now = performance.now()
      // Some browsers count lines or pages instead of pixels.
      const step = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1)
      // A touchpad sends many small steps, and more after the fingers lift. Together they are one turn.
      const { wheelDeltaY = 0 } = e as WheelEvent & { wheelDeltaY?: number }
      const notch = Math.abs(step) >= 80 && wheelDeltaY % 120 === 0
      if (notch || e.timeStamp - lastWheel > 150 || step * last < 0 || Math.abs(step) > Math.abs(last) + 8) {
        moved = 0
        used = false
      }
      lastWheel = e.timeStamp
      last = step
      moved += Math.abs(step)
      // On a slow computer the move can outlast its planned time.
      if (frame || now < busyUntil) used = true
      if (used || moved < 4) return
      used = true
      const goal = find(e.deltaY > 0)
      if (Math.abs(goal - scrollY) > 1) go(goal)
    }
    addEventListener('wheel', turn, { passive: false })
    addEventListener('pointerdown', stop)
    addEventListener('keydown', stop)
    return () => {
      stop()
      removeEventListener('wheel', turn)
      removeEventListener('pointerdown', stop)
      removeEventListener('keydown', stop)
    }
  }, [])
}
