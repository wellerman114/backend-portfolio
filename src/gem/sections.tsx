import { useState } from 'react'
import type { Section } from '../CaseStudy'
import CaseTabs from '../CaseTabs'
import Figure from '../Figure'
import Lines from '../Lines'
import countriesImg from '../assets/gem.png'
import demandImg from '../assets/gem-demand.png'
import productionImg from '../assets/gem-production.png'
import modelsImg from '../assets/gem-models.png'
import dataPipeline from './diagrams/data-pipeline.svg'
import evaluation from './diagrams/evaluation.svg'
import forecastEngine from './diagrams/forecast-engine.svg'
import '../eatlog/style.css'
import './style.css'

const role = [
  ['4인 팀 · 팀장', '서비스 기획 · 폴더/파일 범위 분배(병합 충돌 예방) · 통합 테스트'],
  ['데이터 파이프라인', '관세청 · UN Comtrade · World Bank 3개 출처 수집 · 전처리 · v002 공유 데이터셋 확정'],
  ['모델링 · 예측 엔진', 'K-means 국가 군집 · 학습/평가 재현 코드 · 2027년 공통 예측 엔진(engine.py)'],
  ['화면 연결 · 배포', '모델 비교 화면 및 데이터 연결 · Streamlit Community Cloud 배포 구성'],
] as const

const features = [
  ['모델 비교', modelsImg],
  ['품목별 수요', demandImg],
  ['생산 시나리오', productionImg],
  ['국가별 분석', countriesImg],
] as const

function Overview() {
  const [index, select] = useState(0)
  const [name, src] = features[index]
  return <>
    <p>처음으로 머신러닝 알고리즘을 다룬 4인 팀 프로젝트입니다. 실제 무역·거시 데이터를 직접 찾아 수집하고, 전처리부터 시계열 학습·평가·예측 엔진까지 설계했습니다.</p>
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

type Case = {
  tab: string
  result: string
  title: string
  rows: [string, string, string][]
  after: string
  diagram: string
  caption: string
}

const cases: Case[] = [
  {
    tab: '다출처 데이터 결합', result: '3개 기관 → v002', title: '결측이 섞인 3개 기관 데이터를 학습 가능한 구조로 통일했다',
    rows: [
      ['결측 구분', '관세청 오픈 API 결측을 실제 수출 0원·미조회와 섞을 위험', 'UN Comtrade로 보완하고 결측 · 실제 0 · 미조회를 분리 (최종 테스트 정답 결측 33행은 0 대체 없이 평가 제외)'],
      ['구조 통일', '기관별 국가 코드 · HS6 품목 · 분기 기준이 서로 다름', '20개국 × 8개 HS6 품목 × 분기 스키마로 통일해 Train 28,800 · Val 12,800 · Test 480 · Forecast 640행 구성'],
      ['팀 공유', '팀원마다 다른 전처리 파일을 쓰면 모델 비교가 무의미함', '공유 데이터셋(v002)과 감사 메타데이터(manifest.json)를 고정해 전 팀원이 동일 입력으로 실험'],
    ],
    after: '다출처 데이터 통합 흐름', diagram: dataPipeline, caption: '관세청 · UN Comtrade · World Bank 통합 전처리 및 v002 공유 데이터셋',
  },
  {
    tab: '시계열 분할 · 비교', result: '38개 모델 · WAPE 20.57%', title: '미래 누수를 막는 시간순 분할로 38개 모델을 같은 기준에서 비교했다',
    rows: [
      ['시간순 분할', '무작위 분할 시 미래 수출액 정보가 학습에 섞일 위험', 'shuffle=false 시간순 분할(2013Q1–2021Q4 학습 · 2022Q1–2025Q4 expanding-origin 검증 · 2026Q1–Q3 테스트)과 origin별 전처리 재적합'],
      ['공정 비교', '거시지표 포함 여부와 알고리즘별 성능 차이를 객관적으로 확인 필요', '트리 · 선형 · MLP 38개 구성을 WAPE · MAE · RMSE · R²로 비교 (상위 Extra Trees 20.57%, XGBoost 20.95% / R² 0.953)'],
      ['배포 모델', '테스트 점수만 보고 고르면 2027년 4분기 전망(h=2~5)과 어긋날 위험', '검증 구간(h=2~5) WAPE 최저인 xgboost_l2(with_macro, 24.44%)를 기본 배포 모델로 선정'],
    ],
    after: '시간순 분할과 모델 계열별 Test WAPE 비교', diagram: evaluation, caption: '시간순 분할 및 summary.json 38개 모델 Test WAPE 비교',
  },
]

function Troubleshooting() {
  const [index, select] = useState(0)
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
      <Figure key={caption} src={diagram} caption={caption} showCaption={false} />
    </div>
  </>
}

const diagrams = [
  ['Forecast Engine', forecastEngine, '저장 모델 기반 공통 예측 엔진과 Streamlit 화면 연결', [
    '서버 재학습 없이 저장된 pipeline.joblib과 2026Q3 입력으로 2027년 640행 추론',
    '국가별 분석 · 품목별 수요 · 생산 시나리오 · 모델 비교 화면이 동일 실행 결과를 조회',
  ]],
  ['Data Pipeline', dataPipeline, '3개 출처 수집 · 전처리 · v002 공유 데이터셋', [
    '관세청 · UN Comtrade · World Bank 자료를 20개국 × 8개 품목 × 분기 기준으로 통합',
    '결측 · 실제 0 · 미조회를 분리하고 origin별 전처리 재적합 규칙 적용',
  ]],
  ['Evaluation', evaluation, '시간순 분할과 모델별 WAPE 평가 구조', [
    '2013Q1–2021Q4 학습, 2022Q1–2025Q4 expanding-origin 검증, 2026Q1–Q3 최종 테스트',
    '38개 모델의 체크섬과 WAPE · MAE · RMSE · R² 결과를 summary.json에 고정',
  ]],
] as const

const statusReview = {
  solved: [
    '관세청 · UN Comtrade · World Bank 3개 출처 통합 및 결측 · 실제 0 · 미조회 분리(v002)',
    '시간순 분할(Expanding-Origin)과 origin별 전처리 재적합으로 시계열 학습 · 평가 기준 확립',
    '트리 · 선형 · MLP 38개 모델 동일 지표 비교 및 추론 전용 공통 예측 엔진(engine.py) 구현',
  ],
  unsolved: [
    '과거 공개시점 기준 재검증 미완료 (historical_asof_verified=false · test_labels_previously_shared=true)',
    '최종 테스트 정답 결측 33행 보완 및 입력 결측이 예측 오차에 미치는 영향 분석 미완료',
    '2027년 실측 확보 전 정확도 미확인 · MLP 원시 예측의 음수 0 보정 영향 미점검',
    '기업별 실제 판매 · 재고 데이터 미연계 (생산 시나리오는 사용자 가정 입력 기반 · 향후 개인 개편 대상)',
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
      <div>
        <h3>해결한 점</h3>
        <Lines items={statusReview.solved} />
      </div>
      <div className="open">
        <h3>해결하지 못한 점</h3>
        <Lines items={statusReview.unsolved} />
      </div>
    </div>
  </>
}

export const gem: readonly Section[] = [
  ['overview', 'Overview', Overview],
  ['troubleshooting', 'Troubleshooting', Troubleshooting],
  ['architecture', 'Architecture', Architecture],
]
