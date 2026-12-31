import { catalog, categories } from './src/catalog.ts'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SITE_URL = 'https://backend-portfolio-olive-delta.vercel.app'
const SITE_NAME = '김동규 · 백엔드 개발자 포트폴리오'
const DEFAULT_DESC = '데이터 모델·트랜잭션·격리 테스트·운영 배포까지 직접 설계한 프로젝트 — EatLog, Tandemleaf, AdaptOS, TripPalette'

function escapeAttr(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function withRouteMeta(html: string, routePath: string, title: string, description: string) {
  const url = `${SITE_URL}/${routePath}`
  const safeTitle = escapeAttr(title)
  const safeDesc = escapeAttr(description)
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
}

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'motion', test: /node_modules[\\/](?:framer-motion|motion-dom|motion-utils)[\\/]/ }],
        },
      },
    },
  },
  plugins: [
    react(),
    {
      name: 'static-route-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset') return
        const baseHtml = String(entry.source)
        const routeMeta = new Map<string, [string, string]>([
          ['engineering', [`Engineering · ${SITE_NAME}`, '목표 설정·구조 설계·반례 검토·격리 테스트·배포 과정']],
          ['projects', [`Projects · ${SITE_NAME}`, DEFAULT_DESC]],
          ...categories.map((group): [string, [string, string]] => [
            'projects/' + group,
            [`${group === 'personal' ? '개인 프로젝트' : '팀 프로젝트'} · ${SITE_NAME}`, DEFAULT_DESC],
          ]),
          ...catalog.flatMap((p): [string, [string, string]][] => {
            const title = `${p.name} · ${SITE_NAME}`
            const desc = p.summary ?? `${p.name} 상세 — ${p.tags.join(' · ')}`
            return [[p.href.slice(1), [title, desc]], ['projects/' + p.slug, [title, desc]]]
          }),
        ])
        for (const [path, [title, description]] of routeMeta) {
          this.emitFile({
            type: 'asset',
            fileName: path + '/index.html',
            source: withRouteMeta(baseHtml, path, title, description),
          })
        }
      },
    },
  ],
})
