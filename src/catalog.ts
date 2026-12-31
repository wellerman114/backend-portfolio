import type { InfrastructureName } from './infrastructure'
import type { ToolName } from './App'

export const categories = ['personal', 'team'] as const
export type Category = (typeof categories)[number]

type Entry = {
  name: string
  category: Category
  featured: boolean
  summary?: string
  url?: string
  accent: string
  tags: string[]
  stack: ToolName[]
  offline?: ToolName[]
  infrastructure: { name: InfrastructureName; status?: '예정' | '준비' | '구성' }[]
}

const entries = [
  {
    name: 'EatLog',
    url: 'https://eatlog-team.vercel.app',
    category: 'team',
    featured: true,
    accent: '#ffb46b',
    summary: '식당 예약과 매장 운영을 한 서비스로 묶은 4인 팀 프로젝트',
    tags: ['Team Lead', 'Backend', 'Database'],
    stack: [
      'Jev',
      'OpenAI',
      'DeepSeek',
      'Manus',
      'Pydantic AI',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Neon',
    ],
    infrastructure: [
      { name: 'Docker' },
      { name: 'Vercel' },
      { name: 'Railway' },
      { name: 'Cloudflare R2' },
    ],
  },
  {
    name: 'Tandemleaf',
    category: 'personal',
    featured: true,
    accent: '#b5f760',
    summary: 'AI 에이전트 루미가 함께 일하는 연구·협업 워크스페이스',
    tags: ['AI Workspace', 'LLM Agent', 'Full Stack'],
    stack: [
      'Jev',
      'DeepSeek',
      'LangGraph',
      'Pydantic AI',
      'LlamaIndex',
      'PyTorch',
      'scikit-learn',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
    ],
    offline: ['DSPy', 'GEPA'],
    infrastructure: [{ name: 'Docker' }, { name: 'Google Cloud Run', status: '예정' }],
  },
  {
    name: 'AdaptOS',
    category: 'personal',
    featured: true,
    accent: '#86c5ff',
    tags: ['Full Stack', 'Rule Engine', 'Beta Service'],
    stack: ['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Neon'],
    infrastructure: [{ name: 'Google Cloud Run' }, { name: 'Docker' }],
  },
  {
    name: 'TripPalette',
    category: 'team',
    featured: true,
    accent: '#ff9b7d',
    url: 'https://trippalette-web.onrender.com',
    tags: ['Team Lead', 'Backend', 'Database'],
    stack: ['JavaScript', 'Python', 'Flask', 'MySQL', 'PostgreSQL', 'Neon'],
    infrastructure: [{ name: 'Docker' }, { name: 'Render' }, { name: 'Cloudflare R2' }],
  },
  {
    name: 'GEM',
    url: 'https://gem-export-management.streamlit.app',
    category: 'team',
    featured: true,
    accent: '#c7adff',
    tags: ['Machine Learning', 'Streamlit'],
    stack: ['scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'Streamlit', 'Python'],
    infrastructure: [{ name: 'Streamlit Community Cloud' }],
  },
] satisfies Entry[]

export const catalog = entries.map((entry: Entry) => {
  const slug = entry.name.toLowerCase()
  return { ...entry, slug, href: `/projects/${entry.category}/${slug}` }
})
