import { useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link, Navigate, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'motion/react'
import Home, { projects, type Project } from './App'
import CaseStudy from './CaseStudy'
import { adaptos } from './adaptos/sections'
import { eatlog } from './eatlog/sections'
import { gem } from './gem/sections'
import { tandemleaf } from './tandemleaf/sections'
import { trippalette } from './trippalette/sections'
import { categories } from './catalog'
import ProjectList, { ProjectIntro } from './ProjectTabs'
import ProjectTransition from './ProjectTransition'
import Engineering from './Engineering'
import './layout.css'
import './notebook.css'

function Header({ path }: { path: string }) {
  const contact = useRef<HTMLDialogElement>(null)
  const inProject = path.startsWith('/projects')
  const line = <motion.span className="indicator" layoutId="underline" transition={{ duration: .32 }} />
  return <>
    <header className="bar">
      <div className="bar-inner">
        <Link className="logo" to="/" viewTransition aria-label="Portfolio 홈">
          <i>{"{ }"}</i> Portfolio
        </Link>
        <nav aria-label="주 메뉴">
          <Link to="/" viewTransition aria-current={path === '/' ? 'page' : undefined}>Home{path === '/' && line}</Link>
          <Link to="/engineering" viewTransition aria-current={path === '/engineering' ? 'page' : undefined}>
            Engineering{path === '/engineering' && line}
          </Link>
          <Link to="/projects" viewTransition={!inProject} aria-current={inProject ? 'page' : undefined}>
            Projects{inProject && line}
          </Link>
          <button aria-haspopup="dialog" onClick={() => contact.current?.showModal()}>Contact ↗</button>
        </nav>
      </div>
    </header>
    <dialog className="contact" ref={contact} aria-labelledby="contact-heading"
      onClick={e => { if (e.target === contact.current) contact.current.close() }}>
      <div>
        <button aria-label="닫기" onClick={() => contact.current?.close()}>×</button>
        <h2 id="contact-heading">Contact</h2>
        <dl>
          <div><dt>Email</dt><dd><a href="mailto:kimdonggyu114@gmail.com">kimdonggyu114@gmail.com</a></dd></div>
          <div><dt>Phone</dt><dd><a href="tel:+821087983983">010-8798-3983</a></dd></div>
          <div><dt>GitHub</dt><dd><a href="https://github.com/wellerman114" target="_blank" rel="noreferrer">github.com/wellerman114</a></dd></div>
        </dl>
      </div>
    </dialog>
  </>
}

function ProjectBrowser() {
  const location = useLocation()
  const path = location.pathname.replace(/\/$/, '')
  const project = projects.find(p => p.href === path)
  return <ProjectTransition slug={project?.slug}><Outlet /></ProjectTransition>
}

const studies = { tandemleaf, eatlog, gem, adaptos, trippalette }

function ProjectPage({ project }: { project: Project }) {
  const title = <ProjectIntro project={project} />
  const sections = studies[project.slug as keyof typeof studies]
  return <div className="study">
    <CaseStudy title={title} sections={sections} />
  </div>
}

function Layout() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/$/, '') || '/'
  const ordered = categories.flatMap(category => projects.filter(p => p.category === category))
  const index = ordered.findIndex(p => p.href === path)
  const order = path === '/' ? 0 : path === '/engineering' ? 1 : index + 3
  const previous = useRef(order)
  const content = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    // On direct entry the browser looks for the fragment before React mounts it.
    if (location.hash && !window.scrollY) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])
  useLayoutEffect(() => {
    const page = ordered[index]?.name ?? (order === 1 ? 'Engineering' : order === 2 ? 'Projects' : '')
    document.title = page ? page + ' · 김동규 포트폴리오' : '김동규 · 백엔드 개발자 포트폴리오'
    document.documentElement.dataset.direction = order < previous.current ? 'back' : 'forward'
    if (order !== previous.current && !document.activeElement?.closest(".project-card")) content.current?.focus({ preventScroll: true })
    previous.current = order
  }, [order, index])
  return <MotionConfig reducedMotion="user">
    <Header path={path} />
    <ScrollRestoration />
    <div id="content" ref={content} tabIndex={-1}><Outlet /></div>
  </MotionConfig>
}

function LegacyProject({ href }: { href: string }) {
  const { hash, search } = useLocation()
  return <Navigate to={href + search + hash} replace />
}

const router = createBrowserRouter([{
  path: '/', element: <Layout />, children: [
    { index: true, element: <Home /> },
    { path: 'engineering', element: <Engineering /> },
    { path: 'projects', element: <ProjectBrowser />, children: [
      { index: true, element: <ProjectList /> },
      ...categories.map(category => ({ path: category, element: <ProjectList category={category} /> })),
      ...projects.map(project => ({
        path: project.category + '/' + project.slug,
        element: <ProjectPage key={project.slug} project={project} />,
      })),
    ] },
    ...projects.map(project => ({
      path: 'projects/' + project.slug,
      element: <LegacyProject href={project.href} />,
    })),
    { path: 'projects/*', element: <Navigate to="/projects" replace /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ],
}])

createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />)
