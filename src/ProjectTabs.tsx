import type { MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { infrastructureIcons } from './infrastructure'
import gemMark from './assets/gem-mark.png'
import adaptosMark from './assets/adaptos-mark.png'
import adaptosHome from './assets/adaptos-home.png'
import tripMark from './assets/trippalette-mark.png'
import tripHome from './assets/trippalette-home.jpg'
import { projectTools, projects, ToolIcon, type Project, type ToolName } from './App'
import type { Category } from './catalog'
import leaf from './assets/tandemleaf.svg'
import eat from './assets/eatlog.png'
import lumi from '../portfolio-tandemleaf/media/lumi-request.png'
import crm from './assets/eatlog-crm.png'
import customerHome from './assets/eatlog-home.png'
import gem from './assets/gem.png'
import './projects.css'

const previews = [
  {
    slug: 'tandemleaf',
    image: lumi,
    icon: <img className="leaf" src={leaf} alt="" />,
    summary: '연구 자료를 분석하고 보고서와 일정을 함께 만드는 AI 협업 공간',
  },
  {
    slug: 'eatlog',
    image: crm,
    icon: <img src={eat} alt="" />,
    summary: '예약과 웨이팅부터 입장, 주문, 가상 POS 결제까지 연결하는 매장 CRM',
  },
  {
    slug: 'gem',
    image: gem,
    icon: <img src={gemMark} alt="" />,
    summary: '화장품 수출 동향을 분석하고 분기별 수출을 예측하는 대시보드',
  },
  {
    slug: 'adaptos',
    image: adaptosHome,
    icon: <img src={adaptosMark} alt="" />,
    summary: '초기 설문과 컨디션을 바탕으로 운동 일정을 제안하는 규칙 기반 서비스',
  },
  {
    slug: 'trippalette',
    image: tripHome,
    icon: <img src={tripMark} alt="" />,
    summary: '취향에 맞는 여행지 추천부터 숙소 예약, 굿즈 주문까지 잇는 여행 서비스',
  },
]
  .map((item) => ({ ...item, project: projects.find((p) => p.slug === item.slug)! }))
  .sort((a, b) => projects.indexOf(a.project) - projects.indexOf(b.project))

function ProjectCover({ slug, image, alt = '' }: { slug: string; image: string; alt?: string }) {
  if (slug === 'eatlog') {
    return (
      <span
        className="project-cover eatlog-cover"
        data-cover={slug}
        role="img"
        aria-label="EatLog 매장 CRM 대시보드와 고객용 모바일 홈"
      >
        <img className="eatlog-crm" src={image} alt="" />
        <img className="eatlog-mobile" src={customerHome} alt="" />
      </span>
    )
  }
  return (
    <img
      className="project-cover"
      data-cover={slug}
      src={image}
      alt={alt}
      loading={!alt && ['gem', 'adaptos', 'trippalette'].includes(slug) ? 'lazy' : 'eager'}
    />
  )
}

function ProjectStack({ project }: { project: Project }) {
  const used = new Set<ToolName>(project.stack)
  const groups = projectTools
    .map(([label, tools]) => ({
      label,
      names: tools.filter((name) => used.has(name)),
    }))
    .filter((group) => group.names.length)
  const infraIndex = groups.filter((g) => g.label === 'Backend' || g.label === 'Database').length
  if (project.infrastructure.length) groups.splice(infraIndex, 0, { label: 'Infrastructure', names: [] })
  if (project.offline) groups.push({ label: 'Offline Experiments', names: project.offline })

  return (
    <table className="project-stack" aria-label={project.name + ' 기술 스택'}>
      <tbody>
        {groups.map(({ label, names }) =>
          label === 'Infrastructure' ? (
            <tr className="infrastructure" key={label}>
              <th scope="row">{label}</th>
              <td>
                <div>
                  {project.infrastructure.map(({ name, status }) => (
                    <span key={name}>
                      <img data-tool={name} src={infrastructureIcons[name]} alt="" />
                      <span>
                        {name}
                        {status && <em>{status}</em>}
                      </span>
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ) : (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                <div>
                  {names.map((name) => (
                    <span key={name}>
                      <ToolIcon name={name} />
                      {name}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  )
}

function clickPulse(event: MouseEvent) {
  if (
    !event.detail ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  const pulse = document.createElement('span')
  pulse.className = 'project-pulse'
  pulse.style.left = event.clientX - 35 + 'px'
  pulse.style.top = event.clientY - 35 + 'px'
  document.body.append(pulse)
  const animation = pulse.animate(
    Array.from({ length: 21 }, (_, i) => {
      const t = i / 20
      return { opacity: Math.sin(t * Math.PI) * (1 - t), transform: 'scale(' + (0.18 + 1.05 * t) + ')' }
    }),
    390,
  )
  animation.onfinish = animation.oncancel = () => pulse.remove()
}

export default function ProjectList({ category }: { category?: Category }) {
  const { pathname } = useLocation()
  return (
    <main className="project-index">
      <div className="titleline">
        <h1>Projects</h1>
        <nav className="filters" aria-label="프로젝트 분류">
          {(['', 'personal', 'team'] as const).map((key, i) => (
            <Link
              key={key}
              to={key ? '/projects/' + key : '/projects'}
              replace
              aria-current={key === (category ?? '') ? 'page' : undefined}
            >
              {['전체', 'Personal', 'Team'][i]}
            </Link>
          ))}
        </nav>
      </div>
      {previews
        .filter((p) => !category || p.project.category === category)
        .map(({ project, slug, image, icon, summary }) => (
          <Link
            key={slug}
            className="project-card"
            data-project={slug}
            onClick={clickPulse}
            to={project.href}
            state={{ listing: pathname }}
          >
            <div className="identity">
              <div className="mark" aria-hidden="true">
                {icon}
              </div>
              <div className="text">
                <div className="names">
                  <h2>{project.name}</h2>
                  <small className={project.category}>
                    {project.category === 'team' ? 'Team' : 'Personal'}
                  </small>
                </div>
                <p>{summary}</p>
              </div>
              <ProjectStack project={project} />
            </div>
            <ProjectCover slug={slug} image={image} />
            <svg
              className="go"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
            >
              <path d="M4 20 20 4M5 4h15v15" />
            </svg>
          </Link>
        ))}
    </main>
  )
}

export function ProjectIntro({ project }: { project: Project }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const preview = previews.find((p) => p.project === project)!
  return (
    <>
      <Link
        className="project-back"
        to={state?.listing ?? '/projects'}
        onClick={(event) => {
          clickPulse(event)
          if (
            state?.listing &&
            !event.button &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey
          ) {
            event.preventDefault()
            navigate(-1)
          }
        }}
      >
        <span>←</span> Projects
      </Link>
      <div className="project-intro" data-project={project.slug}>
        <div>
          <div className="intro-heading">
            <div className="mark" aria-hidden="true">
              {preview.icon}
            </div>
            <h1>{project.name}</h1>
          </div>
          <p>{preview.summary}</p>
          {project.url && (
            <a
              className="service"
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={project.name + ' 서비스 열기 (새 창)'}
            >
              서비스 열기 <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <ProjectCover slug={project.slug} image={preview.image} alt={project.name + ' 미리보기'} />
      </div>
    </>
  )
}
