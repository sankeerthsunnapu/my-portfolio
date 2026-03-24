export interface ChatQA {
  keywords: string[]
  response: string
}

export const chatQA: ChatQA[] = [
  // Identity
  {
    keywords: ['who are you', 'who is sankeerth', 'tell me about yourself', 'introduce yourself', 'about sankeerth', 'about you'],
    response:
      "I'm Sankeerth Sunnapu — an AI/ML Engineer and Data Scientist based in Hyderabad, India. I build production-grade machine learning systems, NLP pipelines, and LLM-powered applications. Currently working at Cisco Systems as a Software Engineering Trainee.",
  },

  // Current role / Cisco
  {
    keywords: ['cisco', 'current job', 'current role', 'work experience', 'where do you work', 'job', 'company'],
    response:
      "Sankeerth is currently a Software Engineering Trainee at Cisco Systems (Apr 2025 – Present) in Hyderabad. He builds Flask-based dashboards for large-scale log analytics, LLM-powered chatbots using LangChain and RAG, semantic search systems with FAISS and Pinecone, and production REST APIs — processing ~1M logs per day.",
  },

  // Skills / tech stack
  {
    keywords: ['skills', 'tech stack', 'technologies', 'tools', 'what do you know', 'expertise', 'languages', 'frameworks'],
    response:
      "Sankeerth's core skills include:\n\n• **Languages**: Python (95%), SQL (88%)\n• **ML & AI**: Machine Learning, NLP, Deep Learning, Feature Engineering\n• **Frameworks**: Flask, LangChain, Scikit-learn, SentenceTransformers\n• **Databases**: MongoDB, FAISS, Pinecone, PostgreSQL\n• **Tools**: Docker, Git, REST APIs, Jupyter\n• **Cloud**: AWS basics, CI/CD pipelines",
  },

  // Python
  {
    keywords: ['python'],
    response:
      "Python is Sankeerth's primary language (95% proficiency). He uses it for ML model building, data pipelines, Flask APIs, LangChain applications, and automation scripts.",
  },

  // ML / Machine Learning
  {
    keywords: ['machine learning', 'ml', 'model', 'deep learning', 'neural network', 'ai'],
    response:
      "Sankeerth has strong ML expertise — 90% proficiency in machine learning, 85% in NLP, and 72% in deep learning. He's built fraud detection systems (ROC-AUC: 0.94), IoT classification pipelines (96% accuracy), and LLM-powered applications at Cisco.",
  },

  // NLP
  {
    keywords: ['nlp', 'natural language', 'text', 'language processing'],
    response:
      "NLP is one of Sankeerth's core strengths (85% proficiency). He's used SentenceTransformers for semantic embeddings, built RAG pipelines for natural-language log querying, and worked with LangChain for LLM orchestration at Cisco.",
  },

  // Projects general
  {
    keywords: ['projects', 'what have you built', 'portfolio projects', 'your work'],
    response:
      "Sankeerth has 4 key projects:\n\n1. **Medicare Fraud Detection** — ML fraud detection (ROC-AUC: 0.94)\n2. **Smart Home Window Detection** — IoT sensor classification (96% accuracy)\n3. **LLM-Powered Log Analytics Chatbot** — RAG chatbot at Cisco (~1M logs/day)\n4. **Sales Data Analysis System** — Automated SQL/Python reporting (-2 hrs/day)\n\nAsk me about any specific project for more details!",
  },

  // Medicare fraud
  {
    keywords: ['medicare', 'fraud', 'fraud detection', 'healthcare'],
    response:
      "**Medicare Fraud Detection** — Sankeerth built supervised ML models on healthcare claims data (inpatient, outpatient, beneficiary datasets) to detect fraudulent provider billing patterns. Tech: Python, XGBoost, Scikit-learn, SMOTE, Pandas. Results: ROC-AUC: 0.94, F1-Score: 0.91, Precision: 0.93.",
  },

  // Smart home / IoT
  {
    keywords: ['smart home', 'window', 'iot', 'sensor', 'hvac', 'energy'],
    response:
      "**Smart Home Window Detection** — A real-time ML classification pipeline on IoT sensor streams that detects window open/closed states to automate HVAC systems. Tech: Python, Scikit-learn, Edge ML, Time-Series analysis. Results: 96% accuracy, <50ms latency, 18% energy savings.",
  },

  // Log analytics chatbot / RAG
  {
    keywords: ['log analytics', 'chatbot', 'rag', 'llm', 'langchain', 'faiss', 'pinecone', 'vector', 'log'],
    response:
      "**LLM-Powered Log Analytics Chatbot** — Built at Cisco Systems. Ingests ~1M logs/day, chunks and indexes them into FAISS/Pinecone vector databases, then allows natural-language querying via LangChain + RAG. Tech: LangChain, OpenAI API, FAISS, Pinecone, Flask, MongoDB. Semantic accuracy: 92%.",
  },

  // Sales analysis
  {
    keywords: ['sales', 'reporting', 'sql', 'automation', 'excel'],
    response:
      "**Sales Data Analysis System** — Automated SQL + Python reporting pipeline combining pandas transformations and Excel automation (VLOOKUP, Pivot Tables). Reduced manual analysis effort by 2 hours/day and improved data accuracy by 30%.",
  },

  // Education
  {
    keywords: ['education', 'college', 'university', 'degree', 'btech', 'b.tech', 'cmr', 'studied', 'study'],
    response:
      "Sankeerth holds a **B.Tech in Computer Science & Engineering (Data Science)** from CMR Engineering College, Hyderabad (2020–2024). He specialized in data science, machine learning, and statistical analysis, completing projects in supervised learning, NLP, and data engineering.",
  },

  // Certifications
  {
    keywords: ['certification', 'certifications', 'certified', 'certificate', 'ccna', 'aitech'],
    response:
      "Sankeerth's certifications:\n\n📊 Data Analytics Essentials — Cisco Networking Academy (2023)\n🤖 Cisco AI Technical Practitioner (AITECH) — Cisco U (2025)\n🗄️ Vector Database Fundamentals — Udemy (2025)\n🏅 CCNA — Cisco (2025)\n🐍 Build Local LLM Apps with Python & Ollama — Udemy (2026)\n📈 Data Science Essentials (Python) — Cisco Networking Academy (2026)",
  },

  // Contact / email
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'hiring'],
    response:
      "You can reach Sankeerth at:\n\n📧 sankeerthsunnapu@gmail.com\n📍 Hyderabad, India\n💼 linkedin.com/in/sankeerth-sunnapu\n🐙 github.com/sankeerthsunnapu",
  },

  // LinkedIn
  {
    keywords: ['linkedin'],
    response:
      "Sankeerth's LinkedIn: linkedin.com/in/sankeerth-sunnapu",
  },

  // GitHub
  {
    keywords: ['github'],
    response:
      "Sankeerth's GitHub: github.com/sankeerthsunnapu",
  },

  // Location
  {
    keywords: ['location', 'where', 'based', 'city', 'country', 'hyderabad', 'india'],
    response:
      "Sankeerth is based in Hyderabad, India.",
  },

  // Phone
  {
    keywords: ['phone', 'number', 'call', 'mobile'],
    response:
      "Sankeerth's phone number is +91 7032218926.",
  },

  // Resume
  {
    keywords: ['resume', 'cv', 'download'],
    response:
      "You can download Sankeerth's resume from the portfolio — look for the 'Download Resume' button in the hero or contact section.",
  },

  // Availability / hire
  {
    keywords: ['available', 'availability', 'open to work', 'freelance', 'opportunity', 'opportunit'],
    response:
      "Sankeerth is currently working at Cisco Systems. For new opportunities or collaborations, reach out at sankeerthsunnapu@gmail.com.",
  },

  // Flask
  {
    keywords: ['flask', 'api', 'backend', 'rest'],
    response:
      "Sankeerth has 85% proficiency in Flask and builds production REST APIs. At Cisco, he developed Flask-based dashboards for log analytics and integrated APIs with CI/CD pipelines.",
  },

  // MongoDB
  {
    keywords: ['mongodb', 'database', 'db'],
    response:
      "Sankeerth works with MongoDB at Cisco, designing and optimizing aggregation pipelines for high-volume data querying. He also has experience with FAISS and Pinecone vector databases.",
  },

  // Hello / hi
  {
    keywords: ['hello', 'hi', 'hey', 'greet', 'good morning', 'good afternoon', 'good evening'],
    response:
      "Hi there! 👋 I'm Sankeerth's portfolio assistant. Ask me anything about his skills, projects, experience, education, or how to get in touch!",
  },

  // Thanks
  {
    keywords: ['thank', 'thanks', 'thank you', 'thx'],
    response:
      "You're welcome! Feel free to ask anything else about Sankeerth's work or background.",
  },

  // Help
  {
    keywords: ['help', 'what can you do', 'what can i ask', 'topics'],
    response:
      "I can answer questions about:\n\n• **About** Sankeerth\n• **Skills** & tech stack\n• **Projects** (fraud detection, smart home, log chatbot, sales analysis)\n• **Work experience** at Cisco\n• **Education** & certifications\n• **Contact** details\n\nJust ask naturally!",
  },
]

export const fallbackResponses = [
  "I'm not sure about that. Try asking about Sankeerth's skills, projects, experience, education, or contact info!",
  "Hmm, I don't have that info. Ask me about his tech stack, projects, or how to reach him!",
  "I didn't catch that. I can help with questions about Sankeerth's background, skills, or projects.",
]

export function getBotResponse(input: string): string {
  const normalized = input.toLowerCase().trim()

  for (const qa of chatQA) {
    if (qa.keywords.some((kw) => normalized.includes(kw))) {
      return qa.response
    }
  }

  // Fallback
  const idx = Math.floor(Math.random() * fallbackResponses.length)
  return fallbackResponses[idx]
}
