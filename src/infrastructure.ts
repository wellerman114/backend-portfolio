import docker from './assets/infra/docker-icon.svg'
import vercel from './assets/infra/vercel-icon.svg'
import railway from './assets/infra/railway.svg'
import cloudflare from './assets/infra/cloudflare-icon.svg'
import cloudRun from './assets/infra/google-cloud-run.svg'
import huggingFace from './assets/infra/hugging-face-icon.svg'
import streamlit from './assets/streamlit.svg'
import neon from './assets/neon-icon.svg'
import render from './assets/infra/render.svg'
import mysql from './assets/mysql.svg'
import supabase from './assets/supabase-icon.svg'

// Infrastructure SVGs from SVG Logos by Gil Barbara (CC0), via Iconify.
export const infrastructureIcons = {
  Docker: docker,
  Vercel: vercel,
  Railway: railway,
  Neon: neon,
  'Cloudflare R2': cloudflare,
  Supabase: supabase,
  Render: render,
  'Aiven MySQL': mysql,
  'Google Cloud Run': cloudRun,
  'Hugging Face': huggingFace,
  'Docker Spaces': docker,
  'Streamlit Community Cloud': streamlit,
}
export type InfrastructureName = keyof typeof infrastructureIcons
