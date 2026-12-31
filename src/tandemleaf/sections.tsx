import { useState } from 'react'
import system from './diagrams/system.svg'
import data from './diagrams/data.svg'
import model from './diagrams/ml.svg'
import sequence from './diagrams/sequence.svg'
import erd from './diagrams/erd.svg'
import { ToolIcon, type ToolName } from '../App'
import CaseTabs from '../CaseTabs'
import Figure from '../Figure'
import Lines from '../Lines'
import LumiFlow from './LumiFlow'
import type { Section } from '../CaseStudy'
import workspace from '../../portfolio-tandemleaf/media/dark-map.png'
import calendar from '../../portfolio-tandemleaf/media/dark-cal.png'
import lab from '../../portfolio-tandemleaf/media/dark-lab.png'
import join from '../../portfolio-tandemleaf/media/dark-join.png'
import models from '../../portfolio-tandemleaf/media/dark-ml.png'
import lumi from '../../portfolio-tandemleaf/media/dark-lumi.png'
import screenMinutes from '../../portfolio-tandemleaf/media/screen-minutes.png'
import screenTone from '../../portfolio-tandemleaf/media/screen-tone.png'
import screenWeak from '../../portfolio-tandemleaf/media/screen-weak.png'
import screenZero from '../../portfolio-tandemleaf/media/screen-scope-zero.png'
import screenHold from '../../portfolio-tandemleaf/media/screen-scope-hold.png'

const screens = {
  join: { src: join, caption: '실험실 · 두 데이터셋을 조인한 결과' },
  models: { src: models, caption: '실험실 · 저장한 모델과 학습 이력' },
}

const features = [
  ['지식맵', workspace],
  ['실험실', lab],
  ['공용 캘린더', calendar],
  ['루미', lumi],
]

function Overview() {
  const [index, select] = useState(0)
  const [name, src] = features[index]
  return <>
    <p>연구 자료, 데이터 분석, 문서, 팀 일정을 한곳에서 다룹니다. 에이전트 루미에게 말로 부탁하면 분석부터 문서 작성, 일정 등록까지 실행합니다.</p>
    <div className="switcher" role="group" aria-label="주요 기능 선택">
      {features.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <div className="screen"><Figure key={name} src={src} caption={name} showCaption={false} /></div>
  </>
}

function AgentFlow() {
  return <>
    <div className="agent-flow">
      <LumiFlow />
      <div className="flow-offline">
        <span><ToolIcon name="DSPy" /><ToolIcon name="GEPA" /></span>
        <p><strong>DSPy · GEPA</strong>루미가 답할 때는 실행되지 않습니다. 문서 형식과 독자 수준을 고르는 규칙을 별도 실험으로 골랐고, 검토한 결과를 루미에 반영했습니다.</p>
      </div>
    </div>
  </>
}

const cases: { tab: string, result: string, title: string, problem: string, solution: string[], screens?: [src: string, caption: string][] }[] = [
  {
    tab:'문서 저장 충돌', result:'거절 후 버전 유지', title:'수정을 거절해도 자동 저장이 새 버전을 만들던 문제',
    problem:'빈 서식을 null, 빈 객체, 속성 생략으로 각각 표현해 같은 문서도 변경으로 감지',
    solution:['본문 비교 전에 빈 서식의 표현을 통일','실제로 바뀐 서식은 변경으로 인식해 보존'],
  },
  {
    tab: '대화 맥락', result: '계정 5개에서 확인', title: '사람의 언어를 이해하지 못하던 루미',
    problem: '열어 둔 문서와 앞 대화가 계획 단계에 전달되지 않아 자료를 다시 질문',
    solution: ['열린 문서와 직전 대화를 요청과 함께 전달', '앞서 쓴 도구와 데이터 버전으로 이어서 계산'],
    screens: [[screenMinutes, '회의록 요약과 다음 회의 일정을 함께 저장 · 실제 실행 기록을 앱 화면으로 재현']],
  },
  {
    tab: '말투 대응', result: '새 요청 27/30', title: '말투가 조금만 달라도 멈추던 루미',
    problem: '실수를 막으려고 늘린 단어 규칙이 다양한 표현까지 차단',
    solution: ['의도 판단은 모델', '권한 · 계산 · 저장 확인은 코드', '이후 시험에서 나온 실패 수정'],
    screens: [[screenTone, '오타가 섞인 요청을 알아듣고 계산 · 실제 대화를 앱 화면으로 재현']],
  },
  {
    tab: '단정 방지', result: '틀린 숫자 0건', title: '근거가 부족해도 단정할 수 있는 답변',
    problem: '통계 결과만 보고 원인을 단정할 위험',
    solution: ['전제가 맞지 않거나 계산할 수 없으면 이유와 함께 ‘모름’으로 답변'],
    screens: [[screenWeak, '관련이 약하면 단정하지 않고 근거를 함께 답변 · 실제 대화를 앱 화면으로 재현']],
  },
  {
    tab: '실행 범위', result: '보류 요청 변경 0건', title: '부탁하지 않은 일이 계획에 섞이는 문제',
    problem: '처음 분류에서 잘못 붙은 작업까지 계획이 그대로 따름',
    solution: ['여러 일을 부탁하면 원문과 작업 범위를 다시 대조', '부탁하지 않은 일은 빼고 나머지는 계속 실행', '멈추라는 말에는 실행 보류'],
    screens: [
      [screenZero, '빠진 점수를 0점으로 넣어 평균 계산 · 실제 실행 기록을 앱 화면으로 재현'],
      [screenHold, '“아니다 잠깐만”에 실행 보류 · 실제 실행 기록을 앱 화면으로 재현'],
    ],
  },
  {
    tab: 'DB 요청', result: '5,100 → 1,264', title: '열어만 둬도 쌓이던 DB 요청',
    problem: '바뀐 내용이 없어도 권한과 저장 상태를 반복 확인',
    solution: ['권한 변경은 즉시 알림', '저장 상태는 내용이 바뀔 때만 확인'],
  },
]

const results = [
  <p className="status"><strong>수정안 두 차례 거절 후에도 버전 1 유지 · 성공 기록 0건</strong>시험 계정으로 Edge와 개발 DB에서 확인 · 모델 응답은 테스트용으로 대체</p>,
  <p className="status"><strong>회의록 요약 문서와 다음 회의 일정을 각각 저장, 원문은 유지</strong>시험용 계정 5개에서 1번씩 실행 · 저장된 데이터로 확인</p>,
  <>
    <dl className="scores">
      <div><dt>수정 전</dt><dd>23/30</dd></div>
      <div><dt>수정 후 · 같은 요청</dt><dd>28/30</dd></div>
      <div className="key"><dt>새로운 요청</dt><dd>27/30</dd></div>
    </dl>
    <p className="note">요청마다 1번 실행 · 문제 출제와 채점에 Claude 활용</p>
  </>,
  <p className="status"><strong>틀린 숫자와 근거 없는 인과 주장 0건</strong>말투 시험의 요청에서 확인</p>,
  <>
    <dl className="scores">
      <div><dt>빠진 점수를 0점으로 넣은 반별 평균 요청</dt><dd>3번 모두 계산</dd></div>
      <div><dt>“아니다 잠깐만”으로 멈춘 요청</dt><dd>3번 모두 보류</dd></div>
    </dl>
    <p className="note">시험용 계정 3개에서 1번씩 실행 · 원본 표 변경 없음</p>
  </>,
  <>
    <dl className="scores">
      <div><dt>화면을 열어 둘 때</dt><dd>5,100 → 1,264</dd></div>
      <div><dt>화면을 모두 닫은 뒤</dt><dd>1,969 → 30</dd></div>
    </dl>
    <p className="note">1분간 SQL 수 · 검증용 계정 3개</p>
  </>,
]

function Troubleshooting() {
  const [index, select] = useState(0)
  const { tab, title, result, problem, solution, screens } = cases[index]
  return <>
    <CaseTabs label="해결한 문제 선택" cases={cases} index={index} select={select} />
    <div className="case" aria-live="polite">
      <h3>{title} <small>{result}</small></h3>
      <table className="fixes">
        <thead><tr><th scope="col">구분</th><th scope="col">겪은 문제</th><th scope="col">바꾼 방법</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">{tab}</th>
            <td>{problem}</td>
            <td>{solution.length === 1 ? solution[0] : <Lines items={solution} />}</td>
          </tr>
        </tbody>
      </table>
      {results[index]}
      {screens?.map(([src, caption]) => <div className="screen" key={src}><Figure src={src} caption={caption} /></div>)}
    </div>
  </>
}

const diagrams = [
  ['System', system, '웹 앱과 AI·ML 워커의 연결 구조', '오래 걸리는 AI 작업은 워커로 나누고 상태를 DB에 남겨, 화면 연결이 끊겨도 진행 상황이 사라지지 않습니다.', null],
  ['Sequence', sequence, '모델 조회부터 팀 일정 등록까지', '요청을 먼저 기록하고 단계마다 결과를 저장해, 어디까지 끝났는지 알 수 있습니다.', null],
  ['Data', data, '원본 데이터 결합과 정제', '두 표의 행 순서가 달라 같은 ID끼리 연결합니다. 순서대로 붙이면 다른 기록이 섞입니다.', screens.join],
  ['ML', model, '회귀 모델 학습과 군집 분석', '변환 규칙은 학습 데이터로만 정하고, 검증과 시험 데이터에는 그대로 적용합니다.', screens.models],
  ['ERD', erd, '실험 버전과 실행 이력의 관계', '결과마다 사용한 데이터 버전과 작업 단계를 남겨 다시 확인할 수 있습니다.', null],
] as const

function Architecture() {
  const [index, select] = useState(0)
  const [, src, caption, reason, screen] = diagrams[index]
  return <>
    <div className="switcher" role="group" aria-label="설계도 선택">
      {diagrams.map(([label], i) => <button key={label} aria-pressed={index === i} onClick={() => select(i)}>{label}</button>)}
    </div>
    <p className="reason">{reason}</p>
    <Figure src={src} caption={caption} />
    {screen && <details key={src} className="screen">
      <summary>실제 화면 보기 · {screen.caption}</summary>
      <Figure {...screen} />
    </details>}
  </>
}

const stack: [string, ToolName[]][] = [
  ['Model API', ['Jev', 'DeepSeek']],
  ['Agent & Retrieval', ['LangGraph', 'Pydantic AI', 'LlamaIndex']],
  ['Machine Learning', ['PyTorch', 'scikit-learn']],
  ['실험 · Offline', ['DSPy', 'GEPA']],
  ['Backend', ['Python', 'FastAPI']],
  ['Database', ['PostgreSQL', 'Supabase']],
]

export function Stack() {
  return <dl className="stack">
    {stack.map(([label, names]) => <div key={label}>
      <dt>{label}</dt>
      <dd>{names.map(name => <span key={name}><ToolIcon name={name} />{name}</span>)}</dd>
    </div>)}
  </dl>
}

export const tandemleaf: readonly Section[] = [
  ['overview', 'Overview', Overview],
  ['agent-flow', 'Agent Flow', AgentFlow],
  ['troubleshooting', 'Troubleshooting', Troubleshooting],
  ['architecture', 'Architecture', Architecture],
]
