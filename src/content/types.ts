export type Answer = string | string[]
export type Question = {
  type: 'single' | 'check' | 'match'
  prompt: string
  skill: string
  options: string[]
  key: number[]
  pairs?: string[]
  explanation: string
}
export type Block = { title: string; from: number; to: number; check: string; feedback: string }
export type Unit = {
  topic: string; level: string; intro: string; goals: string[]; blocks: Block[]; questions: Question[]; essay: string
  source: { title: string; paragraphs: string[]; sources: { text: string; url: string }[]; attribution: string }
}
export const single = (skill: string, prompt: string, options: string[], correct: number, explanation: string): Question =>
  ({ type: 'single', skill, prompt, options, key: [correct], explanation })
export const check = (skill: string, prompt: string, options: string[], key: number[], explanation: string): Question =>
  ({ type: 'check', skill, prompt, options, key, explanation })
export const match = (skill: string, prompt: string, pairs: string[], options: string[], key: number[], explanation: string): Question =>
  ({ type: 'match', skill, prompt, pairs, options, key, explanation })
