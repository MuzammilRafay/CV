export interface Link { label: string; href: string }
export interface SkillGroup { category: string; items: string[] }
export interface Role {
  title: string; company: string; context?: string; period: string
  /** Optional one-line framing shown under the role in the portfolio. */
  focus?: string
  bullets: string[]
}
export interface EarlierRole { title: string; company: string; period: string; summary: string }
export interface DiagramNode { label: string; detail?: string; /** exploratory (not production-proven) nodes render dashed */ exploratory?: boolean }
export interface DiagramLayer { name: string; nodes: DiagramNode[] }
export interface CaseStudy {
  id: string; name: string; tagline: string; category: string
  problem: string; solution: string
  /** One-line context shown under the title, e.g. "Independent project". */
  context: string
  capabilities: { title: string; detail: string; status: 'implemented' | 'exploratory' }[]
  decisions: { decision: string; rationale: string }[]
  safeguards: { title: string; detail: string }[]
  /** Qualitative, verifiable deliverables. No metrics are claimed. */
  delivered: string[]
  diagram: { title: string; layers: DiagramLayer[] }
  stack: string[]
  /** Short bullets used by the print resume. */
  resumeBullets: string[]
  resumeStack: string
}
export interface Profile {
  name: string; headline: string; location: string; availability: string
  phone: { display: string; href: string }
  email: string
  linkedin: Link
  /** Leave undefined until a real GitHub profile URL is confirmed; the UI hides it. */
  github?: Link
  summary: string
  heroSummary: string
  /** Spec-sheet rows in the hero (a 'Current' row is derived from experience[0]). */
  heroPanel: { label: string; value: string }[]
  /** Areas of practice shown under the hero. */
  practice: { title: string; detail: string }[]
  privacy: { phoneOnWeb: boolean; phoneOnResume: boolean }
  skills: SkillGroup[]
  experience: Role[]
  earlier: EarlierRole[]
  projects: CaseStudy[]
  ai: { intro: string; pillars: { title: string; detail: string }[] }
  architecture: { title: string; detail: string }[]
  leadership: { title: string; detail: string }[]
  education: { degree: string; school: string; period?: string }[]
  languages: string[]
}
