export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tags: string[]
  category: 'ml' | 'data' | 'backend' | 'all'
  metrics?: string[]
  github?: string
  demo?: string
  featured?: boolean
}

export interface SkillGroup {
  label: string
  icon: string
  skills: Skill[]
}

export interface Skill {
  name: string
  level?: number
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string[]
  tags: string[]
  logo?: string
  current?: boolean
}

export interface Education {
  id: string
  degree: string
  institution: string
  period: string
  grade?: string
  description?: string
}

export interface Certification {
  id: string
  title: string
  issuer: string
  year: string
  icon?: string
  link?: string
}

export interface NavItem {
  label: string
  href: string
}
