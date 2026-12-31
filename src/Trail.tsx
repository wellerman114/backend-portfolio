import { useId, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

// The dashed arrow of the opening drawing carries on from section to section.
const routes = {
  about: 'M580 6C604 96 430 34 300 66S84 84 70 156',
  projects: 'M1000 6C1000 116 720 140 580 98C484 68 512 8 572 26C640 48 560 128 400 104C250 82 88 66 70 156',
  engineering: 'M580 6C650 108 420 124 330 72S92 56 70 156',
}
const short = 'M172 6C192 62 132 38 92 44S42 58 36 92'

type LineProps = { d: string; box: string; className: string; drawn: MotionValue<number> }

function Line({ d, box, className, drawn }: LineProps) {
  const id = useId()
  const still = useReducedMotion()
  // A round line end shows as a dot before anything is drawn.
  const begun = useTransform(drawn, [0, 0.03], [0, 1])
  const tip = useTransform(drawn, [0.95, 1], [0, 1])
  return (
    <svg className={className} viewBox={box} fill="none" stroke="#191e27" strokeWidth="3" strokeLinecap="round">
      <marker
        id={id + 'tip'}
        viewBox="0 0 12 16"
        refX="10"
        refY="8"
        markerWidth="16"
        markerHeight="16"
        markerUnits="userSpaceOnUse"
        orient="auto"
      >
        <path d="M2 2l8 6-8 6" strokeWidth="2.6" />
      </marker>
      {/* The mask is what grows, so the dashes themselves stay in place. */}
      <mask id={id + 'drawn'} maskUnits="userSpaceOnUse" x="-20" y="-20" width="1200" height="220">
        <motion.path d={d} stroke="#fff" strokeWidth="5" style={still ? undefined : { pathLength: drawn, opacity: begun }} />
      </mask>
      <path d={d} strokeDasharray="7 10" mask={`url(#${id}drawn)`} />
      <motion.path d={d} stroke="none" markerEnd={`url(#${id}tip)`} style={still ? undefined : { opacity: tip }} />
    </svg>
  )
}

export default function Trail({ to }: { to: keyof typeof routes }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.9', 'end 0.6'] })
  return (
    <div ref={box} className="trail" aria-hidden="true">
      <Line className="wide" d={routes[to]} box="0 0 1160 170" drawn={scrollYProgress} />
      <Line className="narrow" d={short} box="0 0 343 104" drawn={scrollYProgress} />
    </div>
  )
}
