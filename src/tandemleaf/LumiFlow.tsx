import { ToolIcon } from '../App'
import tavily from '../assets/tavily.png'
import openalex from '../assets/openalex.png'
import pydantic from '../assets/pydantic-ai.svg'
import './lumi-flow.css'

const lines = {
  down: 'M180 1V28M175 23L180 28L185 23',
  split: 'M180 1V10H90V28M85 23L90 28L95 23M180 10H270V28M265 23L270 28L275 23',
  join: 'M90 1V13H270V1M180 13V28M175 23L180 28L185 23',
}

function Line({ to }: { to: keyof typeof lines }) {
  return <svg className="line" viewBox="0 0 360 30" preserveAspectRatio="none" aria-hidden="true"><path d={lines[to]} /></svg>
}

function Pair({ children }: { children: React.ReactNode }) {
  return <><Line to="split" /><div className="pair">{children}</div><Line to="join" /></>
}

export default function LumiFlow() {
  return <div className="lumi-flow" role="group" aria-label="루미가 사용자 지시를 처리하는 순서">
    <div className="top"><span className="tool"><ToolIcon name="LangGraph" /><strong>LangGraph</strong></span>작업 분기 · 병렬 처리 · 복구</div>

    <div className="box row">
      <strong className="start">사용자 지시</strong><span aria-hidden="true">→</span>
      <span className="tool"><ToolIcon name="Jev" /><strong>Jev</strong></span><strong>의도 분류</strong>
      <small>열린 화면 · 직전 대화 참고</small>
    </div>
    <Line to="split" />
    <div className="pair routes">
      <div className="box">
        <strong>요청에 따른 분기</strong>
        <div className="kinds">
          <span><strong>일반 대화</strong>바로 답변</span>
          <span className="hold"><strong>중단 요청</strong>실행 보류</span>
          <span><strong>작업 요청</strong>작업 진행</span>
        </div>
      </div>
      <div className="box model">
        <strong>확인이 필요할 때</strong>
        <span className="tool"><ToolIcon name="Jev" /><strong>Jev</strong>필요 시 선택지 검토</span>
        <span className="tool"><ToolIcon name="DeepSeek" /><strong>DeepSeek</strong>맥락에 맞게 질문 다듬기</span>
        <span className="tool"><ToolIcon name="Jev" /><strong>Jev</strong>사용자 답변 재분류 <span aria-hidden="true">↩</span></span>
      </div>
    </div>
    <Line to="down" />

    <div className="box">
      <strong className="start">자료가 필요할 때만 검색</strong>
      <div className="sources">
        <span><ToolIcon name="LlamaIndex" /><strong>LlamaIndex</strong>내부 자료</span>
        <span className="web"><img src={tavily} alt="" /><strong>Tavily</strong>웹 문서</span>
        <span className="paper"><img src={openalex} alt="" /><strong>OpenAlex</strong>논문 정보</span>
      </div>
      <div className="next-step"><span>검색만 → 결과 안내</span><strong>복합 요청 → 자료 전달</strong></div>
    </div>

    <Pair>
      <div className="box"><strong>단일 작업</strong>담당 에이전트로 연결</div>
      <div className="box model"><span className="tool"><ToolIcon name="DeepSeek" /><strong>DeepSeek</strong></span>복합 작업의 담당·목표·순서</div>
    </Pair>
    <small>↺ 필요 시 원문과 계획을 대조해 범위 조정</small>
    <Line to="down" />
    <div className="box row"><strong className="plain">루미 · 작업 배정</strong>담당별 목표와 입력 자료 전달</div>

    <Pair>
      <div className="box"><strong>독립 작업</strong>LangGraph로 병렬 분기</div>
      <div className="box"><strong>연결된 작업</strong>선행 결과를 순서대로 전달</div>
    </Pair>
    <div className="box row"><img className="pydantic" src={pydantic} alt="Pydantic AI" />담당별 도구 제한 · 실행안 검증</div>
    <Line to="down" />
    <div className="box row"><strong className="plain">서버 · 자체 하네스</strong>권한과 버전 확인 후 실행</div>

    <Pair>
      <div className="box"><strong>조회 · 계산</strong>결과와 근거 확인</div>
      <div className="box"><strong>변경 작업</strong><span className="tool save"><ToolIcon name="PostgreSQL" />승인 조건 확인&nbsp;· 순차 저장</span></div>
    </Pair>
    <div className="box row done"><strong>실행 기록 대조</strong>완료한 일과 남은 일 안내</div>
  </div>
}
