import type { SkillGroup } from '@/types'

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    icon: '💻',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'SQL', level: 88 },
    ],
  },
  {
    label: 'ML & AI',
    icon: '🧠',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'NLP', level: 85 },
      { name: 'Deep Learning', level: 72 },
      { name: 'Feature Engineering', level: 88 },
      { name: 'Model Evaluation', level: 87 },
    ],
  },
  {
    label: 'Frameworks & Tools',
    icon: '⚙️',
    skills: [
      { name: 'Flask', level: 85 },
      { name: 'LangChain', level: 82 },
      { name: 'Scikit-learn', level: 90 },
      { name: 'SentenceTransformers', level: 80 },
      { name: 'OpenAI API', level: 83 },
    ],
  },
  {
    label: 'Data Engineering',
    icon: '🔧',
    skills: [
      { name: 'Data Pipelines', level: 85 },
      { name: 'Log Parsing', level: 88 },
      { name: 'Chunking & Deduplication', level: 84 },
      { name: 'Anomaly Detection', level: 82 },
    ],
  },
  {
    label: 'Databases',
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 83 },
      { name: 'FAISS', level: 80 },
      { name: 'Pinecone', level: 78 },
    ],
  },
  {
    label: 'DevOps',
    icon: '🚀',
    skills: [
      { name: 'Docker', level: 75 },
      { name: 'CI/CD', level: 72 },
      { name: 'Azure DevOps', level: 68 },
    ],
  },
]
