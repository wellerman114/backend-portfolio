import { useState } from 'react'
import type { Section } from '../CaseStudy'
import CaseTabs from '../CaseTabs'
import Figure from '../Figure'
import Lines from '../Lines'
import surveyMobile from '../assets/adaptos-survey-mobile.png'
import surveyPc from '../assets/adaptos-survey-pc.png'
import calendarMobile from '../assets/adaptos-calendar-mobile.png'
import calendarPc from '../assets/adaptos-calendar-pc.png'
import workoutMobile from '../assets/adaptos-workout-mobile.png'
import workoutPc from '../assets/adaptos-workout-pc.png'
import conditionMobile from '../assets/adaptos-condition-mobile.png'
import conditionPc from '../assets/adaptos-condition-pc.png'
import buttonsMobile from '../assets/adaptos-buttons-mobile.png'
import reasonMobile from '../assets/adaptos-reason-mobile.png'
import tallyWeek1 from '../assets/adaptos-tally-week1.png'
import tallyInconvenience from '../assets/adaptos-tally-q9.png'
import rules from './diagrams/rules.svg'
import system from './diagrams/system.svg'
import erd from './diagrams/erd.svg'
import '../eatlog/style.css'
import './style.css'

const role = [
  ['개인 개발', '서비스 기획 · 화면 개발 · 인증과 DB 설계 · 배포'],
  ['운동 일정', '초기 설문 기반 일정 생성 · 컨디션에 따른 운동 강도 안내 규칙'],
  ['베타 운영', '사용자 설문 운영 · 이용 중 겪은 불편과 개선 의견 반영'],
] as const

const features = [
  ['초기 설문', surveyMobile, surveyPc],
  ['캘린더', calendarMobile, calendarPc],
  ['운동 기록', workoutMobile, workoutPc],
  ['컨디션', conditionMobile, conditionPc],
] as const

function Screen({ label, src, caption }: { label: string, src: string, caption: string }) {
  return <div className="screen"><strong>{label}</strong><Figure src={src} caption={caption} showCaption={false} /></div>
}

function Overview() {
  const [index, select] = useState(0)
  const [name, mobile, pc] = features[index]
  return <>
    <p className="first"><strong>“실제로 서비스한 첫 번째 프로젝트”</strong>혼자 공부하며 처음으로 바이브코딩으로 만들고 배포해, 약 30명의 실사용자와 소통하며 개선</p>
    <h3>주요 화면</h3>
    <div className="switcher" role="group" aria-label="주요 화면 선택">
      {features.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className="devices" key={name}>
      <Screen label="모바일" src={mobile} caption={name + ' 모바일 화면'} />
      <Screen label="PC" src={pc} caption={name + ' PC 화면'} />
    </div>
    <h3>담당 업무</h3>
    <dl className="role">
      {role.map(([label, work]) => <div key={label}><dt>{label}</dt><dd>{work}</dd></div>)}
    </dl>
  </>
}

const steps = [
  ['배포', '베타 공개'], ['사용', '약 30명'], ['설문', '1~2주마다 Tally'], ['개선', '의견 반영'],
] as const

const results = [
  ['주 2회 이상 사용', 8, '2~3회 5명 · 4회 이상 3명'],
  ['오류 없이 사용', 6, '작은 오류 경험 3명'],
  ['프로그램 평가 4점 이상', 8, '5점 4명 · 4점 4명'],
] as const

const improvements = [
  {
    tab: '모바일 화면이 불편함',
    rows: [
      ['의견', '모바일 화면이 불편하다는 설문 응답 (9명 중 1명)'],
      ['판단', '오른손으로 폰을 잡고 보는 사람이 많다고 생각함'],
      ['개선', '캘린더에서 날짜를 보거나 운동을 누를 때 편하도록 버튼을 오른쪽에 배치'],
    ],
    images: [['설문 응답', tallyInconvenience], ['개선한 화면', buttonsMobile]],
  },
  {
    tab: '통증으로 운동을 못 함',
    rows: [
      ['의견', '통증으로 훈련 불가를 체크하면 다른 운동으로 바꿔주면 좋겠음'],
      ['상황', '같은 운동이 주 2회 나와 두 번 모두 하지 못함'],
      ['개선', '메인 · 서브 · 컨디셔닝 중 어떤 운동인지에 따라 알맞은 대체 운동으로 교체'],
    ],
    images: [['못 한 이유를 고르는 화면', reasonMobile]],
  },
] as const

function Feedback() {
  const [index, select] = useState(0)
  const { rows, images } = improvements[index]
  return <>
    <ol className="steps">
      {steps.map(([name, detail]) => <li key={name}><strong>{name}</strong>{detail}</li>)}
    </ol>
    <h3>사용자 의견으로 고친 것</h3>
    <CaseTabs label="사용자 의견 선택" cases={improvements} index={index} select={select} />
    <div className="opinion" aria-live="polite" key={index}>
      <dl className="role">
        {rows.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
      </dl>
      <div className={images.length > 1 ? 'evidence' : 'evidence single'}>
        {images.map(([label, src]) => <Screen key={label} label={label} src={src} caption={label} />)}
      </div>
    </div>
    <h3>1주차 설문 결과 <small>Tally · 방문 20회 · 응답 9명</small></h3>
    <dl className="results">
      {results.map(([label, count, detail]) => <div key={label}>
        <dt>{label}</dt><dd><b>{count}</b> / 9명</dd><dd>{detail}</dd>
      </div>)}
    </dl>
    <div className="screen"><Figure src={tallyWeek1} caption="1주차 Tally 설문 대시보드" showCaption={false} /></div>
  </>
}

const cases = [
  {
    tab: '일정 재생성', result: '운동 기록 보존', title: '설정을 바꿔도 그대로였던 오늘의 운동',
    rows: [
      ['재생성 기준', '설정을 바꿔도 오늘 일정은 운동 기록이 없어도 그대로 남음', '오늘부터 운동 기록이 없는 일정만 새 설정으로 교체'],
      ['기록 보존', '다시 만들 때 이미 한 운동 기록이 사라지면 안 됨', '지난 일정과 기록이 있는 일정은 그대로 유지'],
    ],
  },
  {
    tab: '첫 일정 생성', result: '설문과 바로 연결', title: '설문을 마쳐도 비어 있던 캘린더',
    rows: [
      ['생성 시점', '비시즌 설문을 저장한 뒤 일정을 따로 만들어야 함', '설문을 저장하면 첫 일정까지 자동으로 생성'],
      ['생성 실패', '일정 생성에 실패했을 때 설문까지 다시 입력할 위험', '설문은 남겨 두고 캘린더에서 일정만 다시 생성'],
    ],
  },
  {
    tab: '로그인 유지', result: '세션 쿠키 보존', title: '로그인 응답에서 덮어써지던 세션 쿠키',
    rows: [
      ['쿠키 순서', '기기 확인용 쿠키를 쓰면서 로그인 세션 쿠키가 사라질 수 있음', '기기 쿠키를 먼저 쓰고 세션 쿠키를 뒤에 추가해 둘 다 전달'],
    ],
  },
] as const

function Troubleshooting() {
  const [index, select] = useState(0)
  const { title, result, rows } = cases[index]
  return <>
    <CaseTabs label="해결한 문제 선택" cases={cases} index={index} select={select} />
    <div className="case" aria-live="polite">
      <h3>{title} <small>{result}</small></h3>
      <table className="fixes">
        <thead><tr><th scope="col">구분</th><th scope="col">겪은 문제</th><th scope="col">바꾼 방법</th></tr></thead>
        <tbody>{rows.map(([label, problem, fix]) => <tr key={label}><th scope="row">{label}</th><td>{problem}</td><td>{fix}</td></tr>)}</tbody>
      </table>
    </div>
  </>
}

const diagrams = [
  ['Rule Engine', rules, '초기 설문과 컨디션으로 운동 일정을 만드는 규칙', [
    'AI가 아닌 직접 정한 규칙으로 운동 일정 생성',
    '야구: 저장된 일정은 그대로 두고, 당일 컨디션에 맞춰 강도와 운동량 안내',
  ]],
  ['System', system, '프론트엔드 · 백엔드 · 데이터베이스 구성', [
    '프론트엔드와 API를 Google Cloud Run 서비스 하나에 배포',
    '데이터베이스: PostgreSQL · Neon 콘솔로 관리',
  ]],
  ['ERD', erd, '핵심 데이터 관계 · 계정, 선수, 설문, 컨디션, 일정, 운동 기록', [
    '일정과 실제 운동 결과를 나눠 저장해, 일정을 다시 만들어도 기록 보존',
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
  </>
}

export const adaptos: readonly Section[] = [
  ['overview', 'Overview', Overview],
  ['feedback', 'User Feedback', Feedback],
  ['troubleshooting', 'Troubleshooting', Troubleshooting],
  ['architecture', 'Architecture', Architecture],
]
