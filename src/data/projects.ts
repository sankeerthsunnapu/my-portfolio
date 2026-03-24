import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'medicare-fraud',
    title: 'Medicare Fraud Detection',
    description:
      'Supervised ML models on healthcare claims data to detect fraudulent provider behavior with high precision.',
    longDescription:
      'Built a comprehensive fraud detection system using ensemble machine learning models trained on Medicare claims data. Engineered features from inpatient, outpatient, and beneficiary datasets. The system accurately identifies anomalous provider billing patterns, reducing false positives significantly.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Feature Engineering', 'XGBoost', 'SMOTE'],
    category: 'ml',
    metrics: ['ROC-AUC: 0.94', 'F1-Score: 0.91', 'Precision: 0.93', 'Recall: 0.89'],
    github: 'https://github.com/sankeerth-sunnapu',
    featured: true,
  },
  {
    id: 'smart-home-window',
    title: 'Smart Home Window Detection',
    description:
      'ML classification system on IoT sensor data enabling energy-efficient HVAC automation for smart homes.',
    longDescription:
      'Developed a real-time ML classification pipeline that processes IoT sensor streams to detect window open/closed states. The model drives HVAC automation rules, resulting in measurable energy savings by preventing unnecessary heating or cooling when windows are open.',
    tags: ['Python', 'Scikit-learn', 'IoT', 'Time-Series', 'Classification', 'Edge ML'],
    category: 'ml',
    metrics: ['Accuracy: 96%', 'Latency: <50ms', 'Energy Savings: 18%'],
    github: 'https://github.com/sankeerth-sunnapu',
    featured: true,
  },
  {
    id: 'sales-analysis',
    title: 'Sales Data Analysis System',
    description:
      'Automated SQL + Python reporting pipeline that reduced manual analysis effort by 2 hours/day.',
    longDescription:
      'Engineered an end-to-end sales analytics system combining SQL queries, Python pandas transformations, and Excel automation (VLOOKUP, Pivot Tables). Automated weekly and monthly reporting workflows, freeing analysts from repetitive tasks and improving data accuracy.',
    tags: ['Python', 'SQL', 'Pandas', 'Excel', 'Data Visualization', 'Automation'],
    category: 'data',
    metrics: ['-2 hrs/day manual effort', '+30% performance gain', 'Automated reporting'],
    github: 'https://github.com/sankeerth-sunnapu',
    featured: false,
  },
  {
    id: 'log-analytics-chatbot',
    title: 'LLM-Powered Log Analytics Chatbot',
    description:
      'RAG-based chatbot for querying large-scale infrastructure logs using semantic search and vector databases.',
    longDescription:
      'Built at Cisco Systems — a full-stack LLM application that ingests, chunks, deduplicates, and indexes infrastructure logs into a vector database. Users query logs in natural language; the system retrieves semantically relevant chunks and generates precise answers using LLM completion.',
    tags: ['LangChain', 'OpenAI API', 'FAISS', 'Pinecone', 'Flask', 'MongoDB', 'RAG'],
    category: 'backend',
    metrics: ['~1M logs/day', 'Sub-second retrieval', 'Semantic accuracy: 92%'],
    github: 'https://github.com/sankeerth-sunnapu',
    featured: true,
  },
]
