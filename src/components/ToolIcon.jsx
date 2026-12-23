import React from 'react';
import {
  siBlender, siDocker, siFastapi, siGithubactions, siGooglecloud, siGooglegemini, siHtml5, siHuggingface, siJavascript, siLangchain, siLanggraph, siNextdotjs,
  siNodedotjs, siPandas, siPostgresql, siPython, siPytorch, siReact, siRedis, siReplit, siScikitlearn, siSupabase, siTailwindcss, siThreedotjs, siTypescript, siVercel,
} from 'simple-icons';

const ICONS = {
  Python: siPython, TypeScript: siTypescript, JavaScript: siJavascript, 'HTML and CSS': siHtml5, React: siReact, 'Tailwind CSS': siTailwindcss, FastAPI: siFastapi,
  'Node.js': siNodedotjs, 'three.js': siThreedotjs, 'Next.js': siNextdotjs, pandas: siPandas, PyTorch: siPytorch, PostgreSQL: siPostgresql, 'scikit-learn': siScikitlearn,
  'Hugging Face': siHuggingface, LangChain: siLangchain, 'Gemini API': siGooglegemini, Supabase: siSupabase, Redis: siRedis, LangGraph: siLanggraph, Docker: siDocker,
  'GitHub Actions': siGithubactions, Replit: siReplit, 'Google Cloud': siGooglecloud, Vercel: siVercel, Blender: siBlender,
};
// Three marks are too light for a white tile
const DARKER = { JavaScript: '#d9b800', 'Hugging Face': '#e8a200', Docker: '#2496ED' };
const LETTERS = { SQL: 'SQL', pgvector: 'pgv', XGBoost: 'XGB', 'OpenAI API': 'AI', FAISS: 'FAI', Playwright: 'PW' };

export default function ToolIcon({ name }) {
  const icon = ICONS[name];
  if (!icon) return <b aria-hidden="true">{LETTERS[name]}</b>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill={DARKER[name] || `#${icon.hex}`} d={icon.path} /></svg>;
}
