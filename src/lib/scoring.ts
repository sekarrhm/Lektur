import type { Answer, Question } from '../content/types'

export function correct(question: Question, answer: Answer | undefined) {
  if (answer === undefined) return false
  const actual = (Array.isArray(answer) ? answer : [answer]).map(Number)
  if (question.type === 'check') actual.sort((a, b) => a - b)
  const expected = question.type === 'check' ? [...question.key].sort((a, b) => a - b) : question.key
  return actual.length === expected.length && actual.every((value, i) => value === expected[i])
}

export function score(questions: Question[], answers: Answer[]) {
  return questions.reduce((sum, q, i) => sum + (correct(q, answers[i]) ? q.type === 'single' ? 15 : 20 : 0), 0)
}

export const category = (n: number) => n >= 86 ? 'Sangat baik' : n >= 71 ? 'Baik' : n >= 56 ? 'Berkembang' : 'Perlu ditinjau kembali'
