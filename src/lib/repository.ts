import { units } from '../content'
import type { Answer } from '../content/types'
import { score } from './scoring'

export type Monitor = { response: string; checks: string[]; notes: string }
export type Progress = { planning?: string[]; monitoring: Monitor[]; answers: Answer[]; essay?: string; score?: number; reflection?: Answer[]; completedAt?: string }
export type Student = { id: string; name: string; classroom: string; units: Progress[]; registeredAt: string; final?: Answer[] }
export type Session = { role: 'teacher' } | { role: 'student'; id: string }
type Submission =
  | { type: 'start' }
  | { type: 'planning'; value: string[] }
  | { type: 'monitor'; index: number; value: Monitor }
  | { type: 'question'; index: number; value: Answer }
  | { type: 'essay'; value: string }
  | { type: 'reflection'; value: Answer[] }

interface Repository {
  list(): Student[]
  get(id: string): Student | undefined
  register(name: string, classroom: string, code: string): Student
  saveUnit(id: string, index: number, submission: Submission): Student
  saveFinal(id: string, value: Answer[]): Student
}

const key = 'lektur.demo.students.v1'
const sessionKey = 'lektur.demo.session.v1'
const list = (): Student[] => {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}
const get = (id: string) => list().find(student => student.id === id)
const put = (student: Student) => {
  const rows = list()
  const existing = rows.findIndex(row => row.id === student.id)
  if (existing < 0) rows.push(student)
  else rows[existing] = student
  localStorage.setItem(key, JSON.stringify(rows))
  return student
}
export const classroomCodes: Record<string, string> = { 'XI-1': 'LEKTUR11', 'XI-2': 'LEKTUR12', 'XI-3': 'LEKTUR13' }
export const teacherCode = 'GURUDEMO'
export const completed = (student: Student) => student.units.filter(unit => unit.completedAt).length
export const isOpen = (student: Student, i: number) => i === 0 || Boolean(student.units[i - 1]?.completedAt)
export const currentStage = (p: Progress | undefined, i: number) => !p?.planning ? 0 : p.monitoring.length < units[i].blocks.length ? 1 : p.score === undefined ? 2 : p.reflection ? 5 : 4
export const status = (student: Student, i: number) => !isOpen(student, i) ? 'Terkunci' : student.units[i]?.completedAt ? 'Selesai' : student.units[i] ? 'Sedang dikerjakan' : 'Belum dimulai'
const requireStudent = (id: string) => {
  const student = get(id)
  if (!student) throw new Error('Sesi tidak ditemukan. Silakan masuk kembali.')
  return student
}
export const repository: Repository = {
  list, get,
  register(name, classroom, code) {
    const clean = name.trim().replace(/\s+/g, ' ')
    if (!clean || !classroom || !code.trim()) throw new Error('Lengkapi nama, kelas, dan kode akses.')
    if (classroomCodes[classroom] !== code.trim().toUpperCase()) throw new Error('Kode akses tidak sesuai dengan kelas yang dipilih.')
    const existing = list().find(row => row.name.toLowerCase() === clean.toLowerCase() && row.classroom === classroom)
    return existing || put({ id: crypto.randomUUID(), name: clean, classroom, units: [], registeredAt: new Date().toISOString() })
  },
  saveUnit(id, i, action) {
    const student = requireStudent(id)
    const unit = units[i]
    if (!unit || !isOpen(student, i)) throw new Error('Unit belum terbuka.')
    const p = student.units[i] ||= { monitoring: [], answers: [] }
    const stage = currentStage(p, i)
    if (action.type === 'start') return put(student)
    if (action.type === 'planning' && stage === 0) p.planning = action.value
    else if (action.type === 'monitor' && stage === 1 && action.index === p.monitoring.length) p.monitoring.push(action.value)
    else if (action.type === 'question' && stage === 2 && action.index === p.answers.length && action.index < unit.questions.length) p.answers.push(action.value)
    else if (action.type === 'essay' && stage === 2 && p.answers.length === unit.questions.length) {
      p.essay = action.value; p.score = score(unit.questions, p.answers)
    } else if (action.type === 'reflection' && stage === 4) {
      p.reflection = action.value; p.completedAt = new Date().toISOString()
    } else throw new Error('Respons sudah terkunci atau tahap belum terbuka.')
    return put(student)
  },
  saveFinal(id, value) {
    const student = requireStudent(id)
    if (completed(student) !== units.length || student.final) throw new Error('Refleksi akhir belum terbuka atau sudah dikirim.')
    student.final = value
    return put(student)
  },
}
export const getSession = (): Session | null => {
  try { return JSON.parse(sessionStorage.getItem(sessionKey) || 'null') } catch { return null }
}
export const saveSession = (session: Session | null) => {
  if (session) sessionStorage.setItem(sessionKey, JSON.stringify(session))
  else sessionStorage.removeItem(sessionKey)
}
