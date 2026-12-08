import { useState } from 'react'
import { finalReflection, reflection, units } from '../content'
import type { Answer } from '../content/types'
import { classroomCodes, completed, status, type Student } from '../lib/repository'
import { Dialog, Eyebrow, Icon, Notice } from '../ui'

const format = (value: number) => value.toLocaleString('id-ID', { maximumFractionDigits: 1 })
const average = (values: number[]) => values.length ? format(values.reduce((a, b) => a + b, 0) / values.length) : '—'
function Responses({ questions, answers }: { questions: string[]; answers: Answer[] }) {
  return <dl className="grid gap-3">{questions.map((q, i) => <div key={q}><dt className="font-semibold">{q}</dt><dd className="whitespace-pre-wrap text-muted">{Array.isArray(answers[i]) ? (answers[i] as string[]).join('; ') : answers[i]}</dd></div>)}</dl>
}
function StudentDetail({ row, close }: { row: Student; close: () => void }) {
  return <Dialog title="Detail siswa" close={close}><div className="grid gap-4">
    <div><Eyebrow>DEMO · {row.classroom}</Eyebrow><p className="mt-1 text-xl font-bold">{row.name}</p><p className="text-sm text-muted">{completed(row)} dari 3 unit selesai · Rata-rata Skor Evaluasi: {average(row.units.flatMap(p => p.score ?? []))}</p></div>
    {units.map((u, i) => { const p = row.units[i]; return <section key={u.topic} className="panel grid gap-3 p-4"><h3 className="font-bold">Unit {i + 1} · {status(row, i)}</h3><p className="text-sm text-muted">Planning: {p?.planning ? 'selesai' : 'belum selesai'} · Monitoring: {p?.monitoring.length || 0}/{u.blocks.length} blok · Evaluating: {p?.score !== undefined ? 'selesai' : `${p?.answers.length || 0}/6 soal objektif`} · Refleksi: {p?.reflection ? 'selesai' : 'belum selesai'}</p><p className="text-sm">Skor: <b>{p?.score ?? '—'}</b>{p?.completedAt && <> · Selesai {new Date(p.completedAt).toLocaleString('id-ID')}</>}</p>
      {p?.essay && <details><summary className="min-h-11 cursor-pointer py-2 font-semibold">Jawaban esai</summary><Responses questions={[u.essay]} answers={[p.essay]}/></details>}
      {p?.reflection && <details><summary className="min-h-11 cursor-pointer py-2 font-semibold">Jawaban refleksi</summary><Responses questions={reflection} answers={p.reflection}/></details>}
    </section> })}
    {row.final && <details className="panel p-4"><summary className="min-h-11 cursor-pointer py-2 font-semibold">Refleksi akhir</summary><Responses questions={finalReflection} answers={row.final}/></details>}
  </div></Dialog>
}

export function TeacherDashboard({ rows }: { rows: Student[] }) {
  const [classroom, setClassroom] = useState('')
  const [query, setQuery] = useState('')
  const [progress, setProgress] = useState('')
  const [done, setDone] = useState('')
  const [selected, setSelected] = useState<Student>()
  const started = (row: Student) => row.units.length > 0
  const finished = (row: Student) => completed(row) === units.length
  const group = rows.filter(row => !classroom || row.classroom === classroom)
  const filtered = group.filter(row => row.name.toLowerCase().includes(query.trim().toLowerCase()) && (!progress || (progress === 'started' ? started(row) : !started(row))) && (!done || (done === 'done' ? finished(row) : !finished(row))))
  const full = group.filter(finished).length
  const metrics = [['Siswa terdaftar', group.length], ['Sudah memulai', group.filter(started).length], ['Semua unit selesai', full], ['Persentase penyelesaian', `${group.length ? Math.round(full / group.length * 100) : 0}%`]]
  return <div className="wrap py-8 sm:py-12">
    <Eyebrow>Ruang guru · Demo</Eyebrow><h1 className="section-title mt-2">Dashboard Guru</h1><p className="mt-2 mb-5 text-muted">Pantau aktivitas dan hasil evaluasi membaca per kelas.</p>
    <Notice>Hanya aktivitas DEMO pada browser ini yang terlihat. Tidak ada sinkronisasi antarperangkat atau perlindungan akun produksi.</Notice>
    <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">{metrics.map(([label, value]) => <article className="panel p-4" key={label}><p className="text-sm font-semibold text-muted">{label}</p><p className="mt-2 text-3xl font-extrabold">{value}</p></article>)}</div>
    <section className="panel mt-4 p-4"><h2 className="font-bold">Rata-rata skor per unit</h2><div className="mt-3 grid grid-cols-3 gap-2">{units.map((u, i) => <div className="rounded-lg bg-ice p-3" key={u.topic}><p className="text-sm text-muted">Unit {i + 1}</p><p className="mt-1 text-xl font-bold">{average(group.flatMap(row => row.units[i]?.score ?? []))}</p></div>)}</div><p className="mt-3 text-sm text-muted">Ringkasan mengikuti filter kelas. Rata-rata hanya menghitung skor yang sudah tersedia.</p></section>
    <section className="mt-8"><h2 className="section-title">Daftar siswa</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1 font-semibold">Cari nama<input className="field font-normal" placeholder="Nama siswa" value={query} onChange={e => setQuery(e.target.value)}/></label>
        <label className="grid gap-1 font-semibold">Kelas<select className="field font-normal" value={classroom} onChange={e => setClassroom(e.target.value)}><option value="">Semua kelas</option>{Object.keys(classroomCodes).map(c => <option key={c}>{c}</option>)}</select></label>
        <label className="grid gap-1 font-semibold">Status progres<select className="field font-normal" value={progress} onChange={e => setProgress(e.target.value)}><option value="">Semua progres</option><option value="started">Sudah memulai</option><option value="unstarted">Belum memulai</option></select></label>
        <label className="grid gap-1 font-semibold">Penyelesaian<select className="field font-normal" value={done} onChange={e => setDone(e.target.value)}><option value="">Semua status</option><option value="done">Selesai</option><option value="incomplete">Belum selesai</option></select></label>
      </div>
      <p className="my-3 text-sm text-muted" aria-live="polite">{filtered.length} siswa ditemukan</p>
      {!filtered.length ? <div className="panel grid justify-items-center gap-3 p-8 text-center"><span className="icon-tile"><Icon name="user"/></span><p className="font-bold">{rows.length ? 'Tidak ada siswa yang sesuai filter' : 'Belum ada siswa di browser ini'}</p><p className="text-sm text-muted">Daftar akan terisi setelah siswa masuk di browser ini dalam mode DEMO.</p></div> : <>
        <div className="panel hidden overflow-hidden lg:block"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">Progres dan skor tiap siswa</caption><thead className="bg-ice"><tr>{['No.', 'Nama siswa', 'Kelas', 'Progres U1', 'Skor U1', 'Progres U2', 'Skor U2', 'Progres U3', 'Skor U3', 'Penyelesaian'].map(h => <th key={h} scope="col" className="px-2 py-3">{h}</th>)}</tr></thead><tbody>{filtered.map((row, k) => <tr className="border-t border-line" key={row.id}><td className="px-2">{k + 1}</td><th scope="row" className="px-2 text-left"><button className="btn btn-link text-left" onClick={() => setSelected(row)}>{row.name}</button></th><td className="px-2">{row.classroom}</td>{units.flatMap((_, i) => [<td key={`p${i}`} className="px-2">{status(row, i)}</td>, <td key={`s${i}`} className="px-2">{row.units[i]?.score ?? '—'}</td>])}<td className="px-2">{completed(row)}/3 unit</td></tr>)}</tbody></table></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:hidden">{filtered.map((row, k) => <article className="panel p-4" key={row.id}><button className="btn btn-link text-left" onClick={() => setSelected(row)}>{k + 1}. {row.name} <Icon name="arrow" size={16}/></button><p className="text-sm text-muted">{row.classroom} · {completed(row)}/3 unit selesai</p><dl className="mt-3 grid gap-1 text-sm">{units.map((_, i) => <div key={i} className="flex justify-between gap-2"><dt className="font-semibold">Unit {i + 1}</dt><dd>{status(row, i)} · {row.units[i]?.score ?? '—'}</dd></div>)}</dl></article>)}</div>
      </>}
    </section>
    {selected && <StudentDetail row={selected} close={() => setSelected(undefined)}/>}
  </div>
}
