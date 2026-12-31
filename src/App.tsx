import { useLayoutEffect, useRef, useState } from 'react'
import neon from './assets/neon-icon.svg'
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
import { Link, useLocation } from 'react-router-dom'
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
  Neon: neon,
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

import About from './About'
import Engineering from './Engineering'
import { Process } from './Sketch'
import Trail from './Trail'
import { glide, useChapterWheel } from './onePage'

const cards: Record<string, { mark: string; about: string; role: string }> = {
  eatlog: { mark: eatlogLogo, about: '식당 예약과 웨이팅, 주문, 결제를 잇는 매장 CRM', role: '4인 팀 · 팀장' },
  tandemleaf: {
    mark: tandemleafLogo,
    about: 'AI 에이전트 루미가 함께 일하는 연구·협업 공간',
    role: '개인 프로젝트',
  },
  adaptos: {
    mark: adaptosMark,
    about: '설문과 컨디션에 맞춰 운동 일정을 제안하는 서비스',
    role: '개인 프로젝트',
  },
  trippalette: {
    mark: tripMark,
    about: '여행지 추천부터 숙소 예약, 굿즈 주문까지 잇는 서비스',
    role: '3인 팀 · 팀장',
  },
  gem: { mark: gemMark, about: '화장품 수출을 분석하고 예측하는 대시보드', role: '4인 팀 · 팀장' },
}

const arrows = [
  'M100 298Q92 208 170 160',
  'M290 120Q318 84 366 78',
  'M494 66Q640 8 784 98',
  'M910 120Q1030 142 1046 276',
]

// Where each visit left the project cards, so that Back shows the card that was opened.
const cardsLeft = new Map<string, number>()

export default function Home() {
  useChapterWheel()
  const { key } = useLocation()
  const track = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<'start' | 'middle' | 'end'>('start')
  const locate = () => {
    const el = track.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    cardsLeft.set(key, scrollLeft)
    setPlace(scrollLeft < 4 ? 'start' : scrollLeft > scrollWidth - clientWidth - 4 ? 'end' : 'middle')
  }
  useLayoutEffect(() => {
    if (track.current) track.current.scrollLeft = cardsLeft.get(key) ?? 0
  }, [])
  useLayoutEffect(locate, [key])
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
  return (
    <main>
      <div className="notebook home">
        <section className="opening" aria-label="소개">
          <div className="paper hero a">
            <Process className="flow" />
            <svg
              aria-hidden="true"
              className="arrows"
              viewBox="0 0 1160 600"
              fill="none"
              stroke="#191e27"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <marker
                id="tip"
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
              {arrows.map((d) => (
                <path key={d} d={d} strokeDasharray="7 10" markerEnd="url(#tip)" />
              ))}
            </svg>
            <p className="hero-tagline">
              AI와 함께 <strong>설계하고 검증하는</strong>
              <br />
              개발자, 김동규입니다.
            </p>
            <h1 className="titleA">
              Backend <i>Developer</i>
            </h1>
          </div>
          <Link to="/#about" className="next" onClick={glide}>
            아래로 더 보기
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8.5l7 7 7-7" />
            </svg>
          </Link>
        </section>
      </div>
      <Trail to="about" />
      <About />
      <Trail to="projects" />
      <section id="projects" className="notebook work" aria-labelledby="projects-title">
        <small>SELECTED WORK</small>
        <h2 id="projects-title">Projects</h2>
        <div className="carousel">
          <div className="cards" id="project-cards" ref={track} onScroll={locate}>
            {projects.map((project) => (
              <Link
                to={project.href}
                state={{ listing: '/' }}
                key={project.slug}
                viewTransition
              >
                <div className="pic">
                  <img src={project.image} alt="" />
                  {project.slug === 'eatlog' && <img className="mobi" src={eatlogHome} alt="" />}
                </div>
                <div className="nm">
                  <img src={cards[project.slug].mark} alt="" data-mark={project.slug} />
                  {project.name}
                </div>
                <p>{cards[project.slug].about}</p>
                <small className="part">{cards[project.slug].role}</small>
              </Link>
            ))}
          </div>
          {([-1, 1] as const).map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? '이전 프로젝트' : '다음 프로젝트'}
              aria-controls="project-cards"
              className={place === (step < 0 ? 'start' : 'end') ? 'gone' : undefined}
              onClick={() => turn(step)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={step < 0 ? 'M15.5 5l-7 7 7 7' : 'M8.5 5l7 7-7 7'} />
              </svg>
            </button>
          ))}
        </div>
      </section>
      <Trail to="engineering" />
      <Engineering />
    </main>
  )
}
