export type Pillar = {
  title: string
  text: string
}

export type ProfileData = {
  _id?: string
  fullName: string
  shortName: string
  role: string
  tagline: string
  location: string
  remoteNote: string
  availabilityStatus: string
  availabilityLocation: string
  heroLeadBeforeName: string
  heroLeadName: string
  heroLeadMiddle: string
  heroLeadHighlight: string
  heroLeadAfter: string
  heroHighlights: string[]
  email: string
  github: string
  linkedin: string
  resumeUrl: string
  introEyebrow: string
  introHeadline: string
  introMutedHeadline: string
  introBadges: string[]
  introPillars: Pillar[]
  workSummary: string
  aboutEyebrow: string
  aboutHeadline: string
  aboutBio: string
  certifications: string[]
  contactEyebrow: string
  contactHeadline: string
  contactSubtext: string
}

export type ProjectItem = {
  _id?: string
  name: string
  type: string
  description: string
  tags: string[]
  url: string
  source?: string
  image?: string
  imageAlt?: string
  phoneImage?: string
  highlights?: string[]
  flow?: string[]
  panel?: string
  visualType?: 'image' | 'heartArt'
  order?: number
}

export type SkillItem = {
  _id?: string
  number: string
  title: string
  description: string
  order?: number
}

export type ExperienceItem = {
  _id?: string
  period: string
  role: string
  company: string
  description: string
  order?: number
}

export type EducationItem = {
  _id?: string
  period: string
  degree: string
  institution: string
  score: string
  order?: number
}

export type PortfolioData = {
  source?: 'mongodb' | 'fallback'
  profile: ProfileData
  projects: ProjectItem[]
  skills: SkillItem[]
  experience: ExperienceItem[]
  education: EducationItem[]
}

export type ContactMessageItem = {
  _id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied'
  createdAt: string
}

export type AdminUser = {
  id: string
  name: string
  email: string
}
