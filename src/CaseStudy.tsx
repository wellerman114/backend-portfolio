import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Reveal from './Reveal'
import './tandemleaf/style.css'

export type Section = readonly [id: string, title: string, Panel: () => React.ReactNode]

function Contents({ sections, onJump }: { sections: readonly Section[], onJump: (index: number) => void }) {
  const location = useLocation()
  const [current, setCurrent] = useState(0)
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    const panels = sections.map(([id]) => document.getElementById(id)!)
    const sync = () => {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const cutoff = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 12
      const index = panels.filter(el => el.getBoundingClientRect().top <= cutoff).length - 1
      setCurrent(atEnd ? panels.length - 1 : Math.max(0, index))
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sections])
  useEffect(() => {
    const menu = nav.current!
    const link = menu.querySelectorAll('a')[current]
    menu.scrollLeft = link.offsetLeft - (menu.clientWidth - link.offsetWidth) / 2
  }, [current])
  return <nav className="contents" ref={nav} aria-label="상세 페이지 목차">
    <b>Contents</b>
    {sections.map(([id, title], i) =>
      <Link key={id} to={'#' + id} replace state={location.state} onClick={() => onJump(i)}
        aria-current={current === i ? 'location' : undefined}>
        <span>0{i+1}</span>{title}
      </Link>)}
  </nav>
}

export default function CaseStudy({ title, sections }: { title: React.ReactNode, sections: readonly Section[] }) {
  const { hash } = useLocation()
  const hashIndex = hash ? sections.findIndex(([id]) => id === hash.slice(1)) : -1
  const [forcedThrough, setForcedThrough] = useState(hashIndex)
  useEffect(() => {
    if (hashIndex > forcedThrough) setForcedThrough(hashIndex)
  }, [hashIndex, forcedThrough])

  return <main>
      {title}
      <div className="reading">
        <Contents sections={sections} onJump={i => setForcedThrough(prev => Math.max(prev, i))} />
        <div className="chapters">
          {sections.map(([id, title, Panel], i) => <section key={id} id={id}>
            {i === 0 ? <>
              <h2><span>0{i+1}</span>{title}</h2>
              <Panel />
            </> : <Reveal threshold={0.06} forceVisible={i <= forcedThrough}>
              <h2><span>0{i+1}</span>{title}</h2>
              <Panel />
            </Reveal>}
          </section>)}
        </div>
      </div>
    </main>
}
