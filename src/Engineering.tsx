import { useState } from 'react'
import { Process } from './Sketch'
import { Link } from 'react-router-dom'
import CaseTabs from './CaseTabs'

const cases = [
  {
    tab: '조기 입장',
    project: 'EatLog',
    title: '예약 고객이 일찍 오면 언제 방문을 만들까?',
    start: '예약 고객 도착',
    check: '도착할 때 좌석이 비었나?',
    paths: [
      ['빈 좌석', '입장 확인 → 방문 생성'],
      ['사용 중', '도착만 기록 → 대기'],
    ],
    problem: '이전 손님이 아직 식사 중인 경우',
    risk: '도착과 동시에 방문을 만들면 한 좌석에 두 방문이 겹칠 수 있습니다.',
    decision: '도착 기록과 입장 처리 분리',
    rule: '좌석을 사용 중이면 고객을 호출하지 않습니다. 중간에 자리가 비어도 예약을 위해 좌석을 확보하는 시각까지 입장을 보류합니다.',
    evidence: '자동 테스트의 기대 결과',
    checks: [
      ['빈 좌석', '조기 입장 성공 · 좌석에 같은 방문 ID 연결'],
      ['사용 중인 좌석', '입장 요청 거절 · 방문 생성과 고객 호출 없음'],
    ],
    note: 'tests/test_reservation_setup_window.py',
    href: '/projects/team/eatlog#troubleshooting',
  },
  {
    tab: '문서 저장 충돌',
    project: 'Tandemleaf',
    title: '수정을 거절했는데 문서 버전이 왜 올라갔을까?',
    start: '루미의 수정안 거절',
    check: '실제 내용이나 서식이 바뀌었나?',
    paths: [
      ['변경 없음', '기존 버전 유지'],
      ['변경 있음', '권한과 버전 확인'],
    ],
    problem: '같은 서식을 다른 값으로 저장',
    risk: '빈 서식을 null로 쓰거나 속성을 생략하면, 화면은 같아도 자동 저장이 변경으로 인식해 새 버전을 만들었습니다.',
    decision: '같은 서식은 같은 값으로 비교',
    rule: '비어 있는 서식은 같은 형태로 맞춰 비교하고 실제 서식 변경은 보존합니다. 루미가 문서를 고칠 때는 수정 권한과 최신 버전도 확인합니다.',
    evidence: 'Edge와 개발 DB에서 확인한 결과',
    checks: [
      ['두 차례 거절 후', '자동 저장과 재접속 뒤에도 문서 버전 1 유지'],
      ['저장 결과', '성공 기록 0건 · 표와 링크 유지'],
    ],
    note: '시험 계정 사용 · 모델 응답은 테스트용으로 대체',
    href: '/projects/personal/tandemleaf#troubleshooting',
  },
  {
    tab: '유휴 DB 조회',
    project: 'EatLog',
    title: '사용자가 없어도 DB를 계속 조회해야 할까?',
    start: '백그라운드 작업 대기',
    check: '최근에 API 요청이 있었나?',
    paths: [
      ['요청 없음', '주기적 조회 중지'],
      ['요청 발생', '조회 재개'],
    ],
    problem: '서비스 상태 확인만으로도 조회가 재개될 위험',
    risk: '예약 만료와 탈퇴 처리를 위해 주기적으로 DB를 조회하면 사용자가 없는 시간에도 연결이 이어집니다.',
    decision: '최근 요청에 따라 조회 제어',
    rule: '서버 시작 시에는 대기하고 일반 API 요청이 들어오면 조회를 시작합니다. 기본 설정은 3분간 요청이 없으면 다시 대기합니다.',
    evidence: '격리 테스트 5건 통과',
    checks: [
      ['상태 확인', '헬스 체크와 OPTIONS 요청만으로는 조회를 시작하지 않도록 차단'],
      ['일반 API 요청', '조회 재개 후 유휴 시간이 지나면 다시 중지'],
    ],
    note: 'DB 호출 대체 · 테스트에서는 대기 시간 단축',
    href: '/projects/team/eatlog?case=polling#troubleshooting',
  },
]

export default function Engineering() {
  const [index, select] = useState(0)
  const c = cases[index]
  return (
    <main className="notebook doc">
      <small>BACKEND / WORKFLOW</small>
      <h1>Engineering</h1>
      <Process className="paper process" />
      <p className="lead">
        목표와 구조를 정하고, 말로 설명하기 어려운 부분은 캡처와 스케치로 공유합니다. AI 에이전트의
        의견이 갈리면 근거를 되묻고, 예외 상황을 테스트한 뒤 반영 여부를 결정합니다.
      </p>
      <h2>
        <i>01</i> Decisions
      </h2>
      <CaseTabs label="설계 사례 선택" cases={cases} index={index} select={select} />
      <div aria-live="polite" aria-atomic="true">
        <h3 className="case-title">
          <small>{c.project}</small>
          {c.title}
        </h3>
        <div className="pair">
          <div className="paper sketch">
            <small>처리 흐름 · 재구성</small>
            <div className="branch">
              {c.start}
              <span aria-hidden="true">↓</span>
              <mark>{c.check}</mark>
              <span aria-hidden="true">↙　　　↘</span>
            </div>
            <div className="opts">
              {c.paths.map(([label, value]) => (
                <b key={label}>
                  {label}
                  <br />
                  <i>{value}</i>
                </b>
              ))}
            </div>
          </div>
          <div className="rules">
            <small>문제</small>
            <h3>{c.problem}</h3>
            <p>{c.risk}</p>
            <hr />
            <small>결정</small>
            <h3>{c.decision}</h3>
            <p>{c.rule}</p>
          </div>
        </div>
        <h2>
          <i>02</i> Verification
        </h2>
        <small>{c.evidence}</small>
        <div className="rows">
          {c.checks.map(([label, value]) => (
            <p key={label}>
              <b>{label}</b>
              {value}
            </p>
          ))}
        </div>
        <div className="evidence-note">{c.note}</div>
        <Link className="cta" to={c.href}>
          {c.project} 상세 보기 →
        </Link>
      </div>
    </main>
  )
}
