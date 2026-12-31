import { useLayoutEffect, useRef, useState } from 'react'
import symbol0 from './assets/python.svg'
import symbol1 from './assets/fastapi-icon.svg'
import symbol2 from './assets/flask.svg'
import symbol3 from './assets/prisma.svg'
import symbol4 from './assets/postgresql.svg'
import symbol5 from './assets/mysql.svg'
import symbol6 from './assets/neon-icon.svg'
import symbol7 from './assets/supabase-icon.svg'
import symbol8 from './assets/react.svg'
import symbol9 from './assets/nextjs.svg'
import symbol10 from './assets/typescript.svg'
import symbol11 from './assets/javascript.svg'
import symbol12 from './assets/infra/docker-icon.svg'
import symbol13 from './assets/infra/google-cloud-run.svg'
import symbol14 from './assets/infra/vercel-icon.svg'
import symbol15 from './assets/infra/railway.svg'
import pytorch from './assets/pytorch.svg'
import scikit from './assets/scikit.svg'
import langgraph from './assets/langgraph.svg'
import llamaindex from './assets/llamaindex.svg'
import dspy from './assets/dspy.svg'
import gepa from './assets/gepa.svg'
import pydantic from './assets/pydantic-mark.svg'
import lumiPoster from '../portfolio-tandemleaf/media/lumi-poster.png'
import adaptosMark from './assets/adaptos-mark.png'
import adaptosApp from './assets/adaptos-home.png'
import tripMark from './assets/trippalette-mark.png'
import tripApp from './assets/trippalette-home.jpg'
import gemMark from './assets/gem-mark.png'
import eatlogCrm from './assets/eatlog-crm.png'
import eatlogHome from './assets/eatlog-home.png'
import gemApp from './assets/gem.png'
import eatlogLogo from './assets/eatlog.png'
import tandemleafLogo from './assets/tandemleaf.svg'
import cuda from './assets/cuda.png'
import xgboost from './assets/xgboost.png'
import lightgbm from './assets/lightgbm.svg'
import catboost from './assets/catboost.png'
import python from './assets/python.svg'
import fastapi from './assets/fastapi-icon.svg'
import postgres from './assets/postgresql.svg'
import supabase from './assets/supabase-icon.svg'
import streamlit from './assets/streamlit.svg'
import react from './assets/react.svg'
import javascript from './assets/javascript.svg'
import nextjs from './assets/nextjs.svg'
import typescript from './assets/typescript.svg'
import prisma from './assets/prisma.svg'
import flask from './assets/flask.svg'
import mysql from './assets/mysql.svg'
import typesafe from './assets/typesafe.png'
import deepseek from './assets/deepseek.svg'
import openai from './assets/openai.svg'
import manus from './assets/manus.svg'
import { Link } from 'react-router-dom'
import { catalog } from './catalog'
import './style.css'

const tools = [
  ['PyTorch', pytorch],
  ['scikit-learn', scikit],
  ['Pydantic AI', pydantic],
  ['DSPy', dspy],
  ['LangGraph', langgraph],
  ['LlamaIndex', llamaindex],
  ['GEPA', gepa],
  ['NVIDIA CUDA', cuda],
  ['XGBoost', xgboost],
  ['LightGBM', lightgbm],
  ['CatBoost', catboost],
] as const

const technologies = {
  Python: python,
  FastAPI: fastapi,
  PostgreSQL: postgres,
  Neon: symbol6,
  'Aiven MySQL': mysql,
  Supabase: supabase,
  Streamlit: streamlit,
  React: react,
  JavaScript: javascript,
  'Next.js': nextjs,
  TypeScript: typescript,
  Prisma: prisma,
  Flask: flask,
  MySQL: mysql,
  Jev: typesafe,
  DeepSeek: deepseek,
  OpenAI: openai,
  Manus: manus,
}

export type ToolName = (typeof tools)[number][0] | keyof typeof technologies

export const projectTools: [string, ToolName[]][] = [
  ['Backend', ['Python', 'FastAPI', 'Flask', 'Prisma']],
  ['Database', ['PostgreSQL', 'MySQL', 'Neon', 'Supabase', 'Aiven MySQL']],
  ['Frontend', ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Streamlit']],
  ['Model API', ['Jev', 'OpenAI', 'DeepSeek', 'Manus']],
  ['Agent & Retrieval', ['LangGraph', 'Pydantic AI', 'LlamaIndex']],
  ['Machine Learning', ['PyTorch', 'scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'NVIDIA CUDA']],
]

export function ToolIcon({ name }: { name: ToolName }) {
  const icon = tools.find(([key]) => key === name)?.[1]
  const src = icon ?? technologies[name as keyof typeof technologies]
  return (
    <img
      src={src}
      data-tool={name}
      alt=""
      className={src === cuda ? 'cuda' : src === xgboost ? 'wordmark' : undefined}
    />
  )
}

const images: Record<string, string> = {
  eatlog: eatlogCrm,
  tandemleaf: lumiPoster,
  gem: gemApp,
  adaptos: adaptosApp,
  trippalette: tripApp,
}

export const projects = catalog.map((project) => ({
  ...project,
  image: images[project.slug],
}))

export type Project = (typeof projects)[number]

import portrait from './assets/portrait.webp'
import { Process } from './Sketch'
const marks: Record<string, string> = {
  eatlog: eatlogLogo,
  tandemleaf: tandemleafLogo,
  adaptos: adaptosMark,
  trippalette: tripMark,
  gem: gemMark,
}
const stack = [
  {
    category: 'Backend',
    tools: [
      ['Python', symbol0],
      ['FastAPI', symbol1],
      ['Flask', symbol2],
      ['Prisma', symbol3],
    ],
  },
  {
    category: 'Database',
    tools: [
      ['PostgreSQL', symbol4],
      ['MySQL', symbol5],
      ['Neon', symbol6],
      ['Supabase', symbol7],
    ],
  },
  {
    category: 'Infrastructure',
    tools: [
      ['Docker', symbol12],
      ['Cloud Run', symbol13],
      ['Vercel', symbol14],
      ['Railway', symbol15],
    ],
  },
  {
    category: 'Frontend',
    tools: [
      ['React', symbol8],
      ['Next.js', symbol9],
      ['TypeScript', symbol10],
      ['JavaScript', symbol11],
    ],
  },
]
export default function Home() {
  const [active, setActive] = useState<Project>()
  const track = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<'start' | 'middle' | 'end'>('start')
  const locate = () => {
    const el = track.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setPlace(scrollLeft < 4 ? 'start' : scrollLeft > scrollWidth - clientWidth - 4 ? 'end' : 'middle')
  }
  const turn = (step: -1 | 1) => {
    const list = track.current
    if (!list) return
    const [first, second] = [...list.children] as HTMLElement[]
    if (!first || !second) return
    const width = second.offsetLeft - first.offsetLeft
    list.scrollBy({
      left: step * width * Math.max(1, Math.floor(list.clientWidth / width)),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }
  useLayoutEffect(() => {
    const parent = track.current?.parentElement
    if (!parent) return
    const [prev, next] = parent.querySelectorAll<HTMLElement>(':scope > button')
    if (place === 'start' && document.activeElement === prev) next?.focus()
    if (place === 'end' && document.activeElement === next) prev?.focus()
  }, [place])
  const clear = (project: Project) => setActive((now) => (now === project ? undefined : now))
  const used =
    active &&
    new Set<string>([
      ...active.stack.map((name) => name.replace(/^(?:NVIDIA|Google) /, '')),
      ...active.infrastructure.filter(({ status }) => !status).map(({ name }) => name.replace(/^Google /, '')),
    ])

  return (
    <main className={active ? 'notebook inspecting' : 'notebook'}>
      <div className="paper hero a">
        <img className="face" src={portrait} alt="" />
        <Process className="flow" />
        <svg
          aria-hidden="true"
          className="arrows"
          viewBox="0 0 1160 376"
          fill="none"
          stroke="#191e27"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path
            d="M117 196Q90 154 194 115M316 71Q339 48 365 55M470 50Q610 -27 814 80M949 106Q1085 113 1047 191"
            strokeDasharray="7 10"
          />
          <path d="M178 111l17 4-8 15M354 42l11 13-17 4M804 65l10 15-19 1M1039 173l7 19 14-15" />
        </svg>
        <h1 className="titleA">
          Backend <i>Developer</i>
        </h1>
        <Link to="/engineering" className="hero-link" viewTransition>
          <span className="cta">
            Engineering <span aria-hidden="true">↗</span>
          </span>
        </Link>
      </div>
      <section aria-label="기술 스택" className="tech">
        {stack.map(({ category, tools }) => (
          <div key={category}>
            <h2>{category}</h2>
            <div>
              {tools.map(([name, src]) => (
                <span key={name} className={used ? (used.has(name) ? 'lit' : 'muted') : ''}>
                  <img data-tool={name} alt="" src={src} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
      <h2 className="heading">Projects</h2>
      <div className="carousel">
        <div className="cards" id="projects" ref={track} onScroll={locate}>
          {projects.map((project) => (
            <Link
              to={project.href}
              key={project.slug}
              viewTransition
              className={active === project ? 'selected' : ''}
              onPointerMove={(e) => {
                if (e.pointerType === 'mouse') setActive(project)
              }}
              onPointerLeave={() => clear(project)}
              onFocus={(e) => {
                if (e.target.matches(':focus-visible')) setActive(project)
              }}
              onBlur={() => clear(project)}
            >
              <div className="pic">
                <img src={project.image} alt="" />
                {project.slug === 'eatlog' && <img className="mobi" src={eatlogHome} alt="" />}
              </div>
              <div className="nm">
                <img src={marks[project.slug]} alt="" data-mark={project.slug} />
                {project.name}
                <small aria-hidden="true">↗</small>
              </div>
            </Link>
          ))}
        </div>
        {([-1, 1] as const).map((step) => (
          <button
            key={step}
            type="button"
            aria-label={step < 0 ? '이전 프로젝트' : '다음 프로젝트'}
            aria-controls="projects"
            className={place === (step < 0 ? 'start' : 'end') ? 'gone' : undefined}
            onClick={() => turn(step)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={step < 0 ? 'M15.5 5l-7 7 7 7' : 'M8.5 5l7 7-7 7'} />
            </svg>
          </button>
        ))}
      </div>
    </main>
  )
}
