import {useLocation} from 'react-router-dom'
import { useState } from 'react'
import type { Section } from '../CaseStudy'
import CaseTabs from '../CaseTabs'
import Figure from '../Figure'
import Lines from '../Lines'
import customer from '../assets/eatlog-customer.png'
import booking from '../assets/eatlog-booking.png'
import pos from '../assets/eatlog-pos.png'
import ai from '../assets/eatlog-ai.png'
import before from '../assets/eatlog-before.png'
import after from '../assets/eatlog-after.png'
import system from './diagrams/system.svg'
import usecase from './diagrams/usecase.svg'
import transaction from './diagrams/transaction.svg'
import erd from './diagrams/erd.svg'
import agentBeforeAfter from './diagrams/agent-before-after.svg'
import transactionErd from './diagrams/transaction-erd.svg'
import './style.css'

const role = [
  ['4인 팀 · 팀장', '서비스 기획 · 역할 분담'],
  ['백엔드', '예약 · 웨이팅 · 방문 처리 로직'],
  ['데이터베이스', '개념 모델 · 논리 ERD · 마이그레이션'],
  ['에이전트 설계', '기획 · 도구 추천 · 8단계 작업 지시서 · 결과 검토'],
  ['에이전트 구현', '대화 저장 · 실행 기록 · 초기 조회 도구 (모델 호출과 대화 흐름은 팀원)'],
] as const

const features = [
  ['매장 예약 · 좌석', booking],
  ['고객 예약', customer],
  ['가상 POS', pos],
  ['매장 AI', ai],
] as const

function Overview() {
  const [index, select] = useState(0)
  const [name, src] = features[index]
  return <>
    <h3>주요 화면</h3>
    <div className="switcher" role="group" aria-label="주요 화면 선택">
      {features.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className="screen"><Figure key={name} src={src} caption={name} showCaption={false} /></div>
    <h3>담당 업무</h3>
    <dl className="role">
      {role.map(([label, work]) => <div key={label}><dt>{label}</dt><dd>{work}</dd></div>)}
    </dl>
  </>
}

type Case = { tab: string, result: string, title: string, rows: [string, string, string][], after: string, diagram?: string, caption: string }

const cases: Case[] = [
  {
    tab: '예약 · 좌석 · POS', result: '방문 기준으로 연결', title: '예약 고객이 일찍 오면 어느 시점에 방문을 만들까?',
    rows: [
      ['좌석 확보', '예약 전 준비 시간 없이 착석을 받으면 예약 시각에 테이블이 비지 않음', '매장 정책(reservation_setup_minutes, 15~60분)을 예약에 스냅샷해, 새 손님 예상 종료가 확보 시작 시각에 닿으면 워크인 착석 차단'],
      ['조기 도착', '예약 고객이 일찍 왔을 때 점유 중인 테이블에 성급히 호출·입장 처리될 위험', '빈 테이블은 즉시 입장·방문 연결, 사용 중이면 도착만 기록. 중간에 자리가 비어도 확보 시각까지 입장 보류'],
      ['방문 · 결제', '호출 유예·좌석 해제·추가 주문이 따로 돌아가 배치도 발행과 결제가 어긋남', '매장 단위 잠금 안에서 입장을 확인한 뒤 방문 생성. 주문과 결제는 각각 별도 요청으로 처리해 해당 방문에 연결'],
    ],
    after: '고객 · 매장 · POS 트랜잭션 ERD', diagram: transactionErd, caption: '고객 · 매장 · POS 트랜잭션 ERD',
  },
  {
    tab: '유휴 DB 조회', result:'요청 기반 폴링', title:'서버에 요청이 없을 때 반복 조회를 멈추는 방법',
    rows:[
     ['시작','서버가 켜지면 예약 만료와 탈퇴 처리를 위해 반복 조회','첫 일반 API 요청이 들어올 때까지 대기'],
     ['상태 확인','서버 상태 확인 요청만으로도 DB가 깨어날 위험','/health 및 OPTIONS 요청은 활동으로 집계하지 않음'],
     ['유휴 전환','사용자가 떠나도 계속 조회','기본 3분간 요청이 없으면 조회 중지 · 다음 일반 요청에 재개'],
    ],
    after:'격리 테스트 5건 통과', caption:'DB 호출을 대체하고 대기 시간을 줄여 시작, 재개, 유휴 전환과 비활성화 조건을 확인했습니다.',
  },
  {
    tab: '에이전트 병목', result: 'Jev · Pydantic AI 도입', title: '잡담까지 업무로 처리하던 에이전트를 바꿨다',
    rows: [
      ['대화', '키워드로 판단해 잡담도 업무로 분류', 'Jev가 문장의 뜻으로 일반 대화와 업무 구분'],
      ['흐름', '반복문 하나에서 조회 · 분석 · 답변을 모두 처리', 'Pydantic Graph로 단계를 나누고, 모델 호출은 Pydantic AI로 역할별 분리'],
      ['토큰', '많은 컨텍스트를 읽어 토큰 낭비', '업무에 맞는 도구만 보내고, 지난 분석은 최신 결과만 유지'],
    ],
    after: '바뀌기 전 · 후 비교', diagram: agentBeforeAfter, caption: '에이전트 병목 개선 전후 비교',
  },
]

function Troubleshooting() {
  const {search}=useLocation()
  const [index, select] = useState(()=>new URLSearchParams(search).get('case')==='polling'?1:0)
  const { title, result, rows, after, diagram, caption } = cases[index]
  return <>
    <CaseTabs label="해결한 문제 선택" cases={cases} index={index} select={select} />
    <div className="case" aria-live="polite">
      <h3>{title} <small>{result}</small></h3>
      <table className="fixes">
        <thead><tr><th scope="col">구분</th><th scope="col">겪은 문제</th><th scope="col">바꾼 방법</th></tr></thead>
        <tbody>{rows.map(([label, problem, fix]) => <tr key={label}><th scope="row">{label}</th><td>{problem}</td><td>{fix}</td></tr>)}</tbody>
      </table>
      <h3>{after}</h3>
      {diagram?<Figure key={caption} src={diagram} caption={caption} showCaption={false} />:<p>{caption}</p>}
    </div>
  </>
}

const diagrams = [
  ['System', system, '고객 앱, 매장 CRM, 매장 AI의 연결 구조', [
    '고객과 매장이 같은 서버 · DB 사용',
    '매장 AI도 API에서 소속과 권한 확인',
    '사진 저장소: Cloudflare R2',
  ]],
  ['Use Case', usecase, 'EatLog 전체 유스케이스 · 고객(C01~C13)과 매장 운영·CRM(M01~M17)', [
    '한 계정으로 고객 기능(C01~C13)과 매장 운영·CRM(M01~M17) 모드 전환',
    '고객·매장 AI 역할 분리와 익명 방문·노쇼 집계 원칙을 설계 단계에서 정리',
  ]],
  ['Transaction', transaction, '예약부터 방문, 결제까지의 처리 순서', [
    '입장을 확인할 때만 방문을 만들고 주문 · 결제 연결',
    '좌석은 매장 단위로 잠근 뒤 겹치는 시간 검사',
  ]],
  ['ERD', erd, '핵심 엔티티 ERD · 계정, 매장, 예약, 웨이팅, 방문, 좌석, 주문, 결제 관계', [
    'visits를 중심으로 예약 · 웨이팅 · 좌석 · 주문 · 결제 연결',
    '앱 계정(accounts)과 매장 고객(store_customers)을 나눠 비회원 방문과 개인별 메뉴 귀속까지 기록',
  ]],
] as const

function Architecture() {
  const [index, select] = useState(0)
  const [name, src, caption, reasons] = diagrams[index]
  return <>
    <div className="switcher" role="group" aria-label="설계도 선택">
      {diagrams.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className="reason"><Lines items={reasons} /></div>
    <Figure key={name} src={src} caption={caption} showCaption={false} />
    {name === 'Transaction' && ([['입장 처리 전', before], ['입장 처리 후 · 방문 생성', after]] as const).map(([label, src]) =>
      <div key={label} className="screen strip">
        <strong>{label}</strong><Figure src={src} caption={label + ' 예약 목록'} showCaption={false} />
      </div>)}
  </>
}

export const eatlog: readonly Section[] = [
  ['overview', 'Overview', Overview],
  ['troubleshooting', 'Troubleshooting', Troubleshooting],
  ['architecture', 'Architecture', Architecture],
]
