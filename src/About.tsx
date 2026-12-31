import { ToolIcon, type ToolName } from './App'
import { infrastructureIcons, type InfrastructureName } from './infrastructure'
import redis from './assets/redis.svg'
import celery from './assets/celery.svg'
import sqlalchemy from './assets/sqlalchemy.svg'

// Tools without a project table of their own.
const extra = { SQLAlchemy: sqlalchemy, Redis: redis, Celery: celery }

type Name = ToolName | InfrastructureName | keyof typeof extra

const stack: [string, Name[]][] = [
  ['Backend', ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'Prisma', 'Redis', 'Celery']],
  ['Database', ['PostgreSQL', 'MySQL', 'Neon', 'Supabase']],
  ['Infrastructure', ['Docker', 'Google Cloud Run', 'Vercel', 'Railway', 'Render', 'Cloudflare R2']],
  ['Frontend', ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Streamlit']],
  ['AI Agent', ['Jev', 'LangGraph', 'Pydantic AI', 'LlamaIndex', 'OpenAI', 'DeepSeek', 'Manus']],
  ['Machine Learning', ['PyTorch', 'scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost']],
]

function StackIcon({ name }: { name: Name }) {
  const src = { ...infrastructureIcons, ...extra }[name as InfrastructureName | keyof typeof extra]
  return src ? <img src={src} data-tool={name} alt="" /> : <ToolIcon name={name as ToolName} />
}

const habits = [
  ['구조부터 정리합니다', '요구사항과 작업의 관계를 먼저 정리하고, 바로 실행할 수 있는 단위로 나눕니다.'],
  ['짐작하지 않고 측정합니다', 'DB 연결 수와 SQL 요청 수를 먼저 재고, 근거가 있는 문제부터 해결합니다.'],
  ['사용자에게 확인합니다', '베타 사용자 30명과 매주 소통하며, 제 생각과 실제 필요가 다를 수 있다는 것을 배웠습니다.'],
]

const history = [
  { when: '2010 – 2026.07', what: '야구선수' },
  { when: '2019.02 – 2019.07', what: 'LG스포츠 운영팀' },
  { when: '2022년 말', what: '프로그래밍 독학 시작', detail: '데이터에 관심을 갖고 혼자 공부를 시작했습니다.' },
  {
    when: '2024.10 – 2026.04',
    what: '군 복무',
    detail: '복무 중에도 꾸준히 공부를 이어갔습니다.',
  },
  {
    when: '2026.06 – 2026.09',
    what: 'AdaptOS 개발과 배포',
    detail: '선수용 훈련 관리 서비스를 혼자 기획하고 만들어 배포했습니다.',
  },
  {
    when: '2026.08.10 – 2027.01.12',
    what: '수원MBC 아카데미 · AI+X 융복합 프로그램',
    detail: (
      <>
        TripPalette, GEM, EatLog <mark>팀 프로젝트 세 번 모두 팀장</mark>을 맡았습니다.
      </>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="notebook about" aria-labelledby="about-title">
      <div className="screen">
        <small>PROFILE</small>
        <h2 id="about-title">About Me</h2>
        <div className="profile">
          <div className="me">
            <b>김동규</b>
            <p>
              2010년부터 2026년 7월까지 야구선수로 활동하며 독학으로 개발을 시작했습니다. 사용자에게 필요한 것을 데이터 구조와 기능으로
              옮기는 백엔드 개발자입니다.
            </p>
            <a href="mailto:kimdonggyu114@gmail.com">kimdonggyu114@gmail.com</a>
            <a href="https://github.com/wellerman114" target="_blank" rel="noreferrer">
              github.com/wellerman114
            </a>
          </div>
          <div>
            <h3>일하는 방식</h3>
            <ol className="habits">
              {habits.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <h3>이력</h3>
            <ol className="history">
              {history.map(({ when, what, detail }) => (
                <li key={what}>
                  <span>{when}</span>
                  <div>
                    <b>{what}</b>
                    {detail && <p>{detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <div className="screen" id="stack">
        <h3 id="stack-title">Skills</h3>
        <div className="tech" role="group" aria-labelledby="stack-title">
          {stack.map(([category, names]) => (
            <div key={category}>
              <h4>{category}</h4>
              <ul>
                {names.map((name) => (
                  <li key={name}>
                    <StackIcon name={name} />
                    {name.replace(/^Google /, '')}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
