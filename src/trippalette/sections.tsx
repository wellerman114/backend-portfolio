import { useState } from 'react'
import CaseTabs from '../CaseTabs'
import type { Section } from '../CaseStudy'
import Figure from '../Figure'
import Lines from '../Lines'
import destinations from '../assets/trippalette-dest.jpg'
import recommendation from '../assets/trippalette-result.jpg'
import reservation from '../assets/trippalette-reserve.jpg'
import cart from '../assets/trippalette-cart.jpg'
import flow from './diagrams/flow.svg'
import system from './diagrams/system.svg'
import erd from './diagrams/erd.svg'
import '../eatlog/style.css'
import '../gem/style.css'

const role = [
  ['팀장', '작업 분배 · 협업 규칙 작성 · 팀원 작업 통합'],
  ['백엔드', '회원 · 여행지 추천 · 숙소 예약 · 굿즈 주문 · 테스트 결제'],
  ['데이터베이스', '데이터 모델 설계 · 마이그레이션 · 기본 데이터 구성'],
  ['배포', '팀 프로젝트 당시 Docker · Render · Aiven MySQL'],
] as const

const features = [
  ['여행지 탐색', destinations],
  ['맞춤 추천', recommendation],
  ['숙소 예약', reservation],
  ['굿즈 장바구니', cart],
] as const

function Overview() {
  const [index, select] = useState(0)
  const [name, src] = features[index]
  return <>
    <p>취향에 맞는 여행지를 먼저 찾고, 숙소 예약과 굿즈 주문까지 이어지는 팀 프로젝트입니다. 여기서 느낀 부족함이 백엔드를 더 공부하는 계기가 되었습니다.</p>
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

const cases = [
  {
    tab: '결제 대기', result: '결제 유효시간 10분', title: '결제하지 않아도 묶일 수 있는 날짜와 재고',
    rows: [
      ['임시 확보', '결제 진행 중 다른 사용자의 동일 날짜·마지막 재고 선점 위험', '예약 날짜와 상품 재고를 10분 동안 먼저 확보'],
      ['되돌리기', '결제 중단 시 날짜와 재고가 해제되지 않고 잠긴 상태로 유지', '실패 · 취소되거나 만료가 확인되면 예약 날짜를 풀고 상품 재고를 복구'],
      ['중복 복구', '취소 중복 요청 시 재고 이중 복구 위험', '결제 대기 상태만 확인해 이미 취소된 주문의 중복 복구 차단'],
    ],
  },
  {
    tab: '공통 결제', result: '숙소와 굿즈를 한 흐름으로', title: '숙소와 굿즈에 따로 필요했던 결제',
    rows: [
      ['구조', '예약·주문 결제를 분리하면 승인·취소 처리 로직 중복', '하나의 결제 모델로 묶고, 예약과 주문 중 하나만 연결되도록 DB에서 제한'],
      ['금액', '클라이언트 전송 금액의 위변조 위험', '서버에 저장한 금액과 결제사가 돌려준 금액을 대조'],
      ['중복 승인', '동일 결제 건의 이중 승인 위험', '결제 건 잠금 후 기승인 건의 재처리 차단'],
    ],
  },
  {
    tab: '팀 DB 맞추기', result: '같은 구조와 기본 데이터', title: '팀원 PC마다 달라지기 쉬운 DB',
    rows: [
      ['DB 구조', '개별 테이블 수정 시 팀원 간 DB 스키마 불일치 발생', '변경 내용을 마이그레이션 파일로 남겨 같은 순서로 적용'],
      ['기본 데이터', '환경별 여행지·숙소 기본 데이터 불일치', '여러 번 실행해도 중복되지 않는 기본 데이터 명령으로 통일'],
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
        <thead><tr><th scope="col">구분</th><th scope="col">막아야 할 문제</th><th scope="col">바꾼 방법</th></tr></thead>
        <tbody>{rows.map(([label, problem, fix]) => <tr key={label}><th scope="row">{label}</th><td>{problem}</td><td>{fix}</td></tr>)}</tbody>
      </table>
    </div>
  </>
}

const diagrams = [
  ['Payment Flow', flow, '숙소 예약과 굿즈 주문의 공통 결제 흐름', [
    '숙소와 굿즈가 같은 승인 과정을 거친 뒤, 예약 확정 또는 주문 완료로 처리',
  ]],
  ['System', system, '팀 프로젝트 당시의 서버·DB·결제 구성', [
    '팀 배포는 Aiven MySQL 사용 · 현재 개인 배포는 Render · Neon PostgreSQL · Cloudflare R2 사용',
    '토스페이먼츠는 테스트 환경만 사용',
  ]],
  ['ERD', erd, '핵심 데이터 관계 · 회원, 여행지, 숙소, 예약, 주문, 결제', [
    '결제 하나는 숙소 예약이나 굿즈 주문 중 하나에만 연결',
  ]],
] as const

const review = {
  solved: [
    '여행지 추천부터 예약과 주문까지 하나의 서비스로 연결',
    '예약과 주문의 결제 · 취소 · 만료 처리를 하나로 통일',
    '자동 테스트 106개 통과',
  ],
  unsolved: [
    '두 사람이 동시에 같은 날짜를 예약하면 둘 다 통과할 가능성 (EatLog에서는 매장 단위 잠금으로 처리)',
    '실제 결제 및 배송 관리 기능 미구현',
    '무료 플랜 서버 특성상 첫 접속 지연',
  ],
}

function Architecture() {
  const [index, select] = useState(0)
  const [name, src, caption, reasons] = diagrams[index]
  return <>
    <div className="switcher" role="group" aria-label="설계도 선택">
      {diagrams.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className="reason"><Lines items={reasons} /></div>
    <Figure key={name} src={src} caption={caption} showCaption={false} />
    <div className="gem-status">
      <div><h3>해결한 점</h3><Lines items={review.solved} /></div>
      <div className="open"><h3>해결하지 못한 점</h3><Lines items={review.unsolved} /></div>
    </div>
  </>
}

export const trippalette: readonly Section[] = [
  ['overview', 'Overview', Overview],
  ['troubleshooting', 'Troubleshooting', Troubleshooting],
  ['architecture', 'Architecture', Architecture],
]
