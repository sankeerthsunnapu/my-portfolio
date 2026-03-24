import type { Experience, Education, Certification } from '@/types'

export const experiences: Experience[] = [
  {
    id: 'cisco',
    company: 'Cisco Systems',
    role: 'Software Engineering Trainee',
    period: 'Apr 2025 – Present',
    location: 'Hyderabad, India',
    current: true,
    description: [
      'Built Flask-based dashboards for large-scale log analytics, processing millions of log entries per day',
      'Developed intelligent ingestion pipelines with chunking, deduplication, and anomaly detection capabilities',
      'Designed and optimized MongoDB aggregation pipelines for high-volume data querying',
      'Engineered an LLM-powered chatbot using LangChain and RAG architecture for natural-language log querying',
      'Implemented semantic search using FAISS and Pinecone vector databases for sub-second retrieval',
      'Developed production-ready REST APIs for AI and data systems, integrated with CI/CD pipelines',
    ],
    tags: ['Flask', 'LangChain', 'MongoDB', 'FAISS', 'Pinecone', 'REST API', 'Python', 'Docker'],
  },
]

export const educationList: Education[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science and Engineering (Data Science)',
    institution: 'CMR Engineering College',
    period: '2020–2024',
    description:
      'Specialized in data science, machine learning, and statistical analysis. Completed projects in supervised learning, NLP, and data engineering.',
  },
]

export const certifications: Certification[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2023',
    icon: '📊',
  },
  {
    id: 'cisco-aitech',
    title: 'Cisco AI Technical Practitioner (AITECH)',
    issuer: 'Cisco U',
    year: '2025',
    icon: '🤖',
  },
  {
    id: 'vector-db',
    title: 'Vector Database Fundamentals',
    issuer: 'Udemy',
    year: '2025',
    icon: '🗄️',
  },
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA)',
    issuer: 'Cisco',
    year: '2025',
    icon: '🏅',
  },
  {
    id: 'build-local-llm',
    title: 'Build local LLM applications using Python and Ollama',
    issuer: 'Udemy',
    year: '2026',
    icon: '🐍',
  },
  {
    id: 'data-science-essentials',
    title: 'Data Science Essentials (with Python)',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    icon: '📈',
  }

]
