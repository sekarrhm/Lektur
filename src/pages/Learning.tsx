import { useState, type FormEvent, type ReactNode } from 'react'
import { checks, planning, reflection, stages, units } from '../content'
import type { Answer, Question } from '../content/types'
import { type Monitor, type Progress, type Student, repository, currentStage, isOpen } from '../lib/repository'
import { category, correct } from '../lib/scoring'
import { Eyebrow, Icon, Notice, TextResponse, unitNo } from '../ui'
import { UnitVisual } from './UnitVisual'

export const stageSlugs = ['planning', 'monitoring', 'evaluating', 'hasil', 'refleksi']
export const unitPath = (i: number, stage?: number, part?: number) => `#/unit/${i + 1}${stage === undefined ? '' : `/${stageSlugs[stage]}${part === undefined ? '' : `/${part + 1}`}`}`
export type LearningActions = { save: (action: Parameters<typeof repository.saveUnit>[2], destination?: string) => void; dirty: () => void }
const stop = (fn: () => void) => (e: FormEvent) => { e.preventDefault(); fn() }
const textChange = (answers: string[], i: number, value: string) => answers.map((a, j) => j === i ? value : a)
const filled = (answers: string[]) => answers.every(a => a.trim())

function Locked() { return <Notice>Respons ini sudah disimpan dan tidak dapat diubah.</Notice> }
function Continue({ href, children = 'Lanjutkan' }: { href: string; children?: ReactNode }) {
  return <a className="btn btn-primary self-start" href={href}>{children}<Icon name="arrow" size={17}/></a>
}
function StageTitle({ title, children }: { title: string; children: ReactNode }) {
  return <div><h2 className="section-title">{title}</h2><p className="mt-2 leading-relaxed text-muted">{children}</p></div>
}
function Sources({ i }: { i: number }) {
  const source = units[i].source
  return <details className="panel px-4 sm:px-5"><summary className="flex min-h-11 cursor-pointer items-center font-semibold">Sumber bacaan</summary><ul className="grid gap-2 pb-4 text-sm leading-relaxed text-muted">{source.sources.map(ref => <li key={ref.url}><a className="text-denim underline underline-offset-4" target="_blank" rel="noreferrer" href={ref.url}>{ref.text}</a></li>)}<li>{source.attribution}</li></ul></details>
}
function Planning({ i, p, actions }: { i: number; p?: Progress; actions: LearningActions }) {
  const [answers, setAnswers] = useState(p?.planning || ['', '', ''])
  return <div className="grid gap-5">
    <StageTitle title="Planning">Sebelum membaca, amati judul dan visual, lalu buat prediksi. Tidak ada jawaban benar atau salah.</StageTitle>
    <UnitVisual index={i}/>
    <form className="panel grid gap-5 p-4 sm:p-6" onChange={actions.dirty} onSubmit={stop(() => { if (filled(answers)) actions.save({ type: 'planning', value: answers.map(a => a.trim()) }, unitPath(i, 1)) })}>
      {p?.planning && <Locked/>}
      {planning.map((q, j) => <TextResponse key={q} label={`${j + 1}. ${q}`} value={answers[j]} locked={Boolean(p?.planning)} onChange={v => setAnswers(textChange(answers, j, v))}/>)}
      {p?.planning ? <Continue href={unitPath(i, 1)}>Ke Monitoring</Continue> : <button className="btn btn-primary justify-self-start" disabled={!filled(answers)}>Simpan dan Lanjutkan <Icon name="arrow" size={17}/></button>}
    </form>
  </div>
}
function Monitoring({ i, part, p, actions }: { i: number; part: number; p: Progress; actions: LearningActions }) {
  const unit = units[i]
  const block = unit.blocks[part]
  const stored = p.monitoring[part]
  const [response, setResponse] = useState<Monitor>(stored || { response: '', checks: [], notes: '' })
  const next = part + 1 < unit.blocks.length ? unitPath(i, 1, part + 1) : unitPath(i, 2)
  return <div className="grid gap-5">
    <StageTitle title="Monitoring">Baca sesuai urutan argumen. Berhenti sejenak untuk memeriksa pemahamanmu.</StageTitle>
    <nav aria-label="Blok bacaan" className="flex flex-wrap gap-2">{unit.blocks.map((b, j) => j <= p.monitoring.length ? <a aria-current={j === part ? 'step' : undefined} className={`btn ${j === part ? 'btn-primary' : 'btn-outline'}`} key={b.title} href={unitPath(i, 1, j)}>{p.monitoring[j] && <Icon name="check" size={15}/>} Blok {j + 1}</a> : <span className="btn btn-disabled" key={b.title}><Icon name="lock" size={15}/> Blok {j + 1}</span>)}</nav>
    <article className="panel p-4 sm:p-7"><Eyebrow>Blok {part + 1} dari {unit.blocks.length}</Eyebrow><h3 className="mt-2 text-xl font-bold">{block.title}</h3><div className="reading mt-4 grid gap-4">{unit.source.paragraphs.slice(block.from, block.to).map(p => <p key={p}>{p}</p>)}</div></article>
    <details className="panel p-4"><summary className="min-h-11 cursor-pointer py-2 font-semibold">Lihat visual pendamping</summary><UnitVisual index={i}/></details>
    <form className="panel grid gap-5 p-4 sm:p-6" onChange={actions.dirty} onSubmit={stop(() => { if (response.response.trim()) actions.save({ type: 'monitor', index: part, value: { ...response, response: response.response.trim(), notes: response.notes.trim() } }, unitPath(i, 1, part)) })}>
      {stored && <Locked/>}
      <TextResponse label={block.check} value={response.response} locked={Boolean(stored)} onChange={v => setResponse({ ...response, response: v })}/>
      {stored && <Notice><b>Pembanding jawabanmu:</b> {block.feedback}</Notice>}
      <fieldset disabled={Boolean(stored)}><legend className="mb-2 font-bold">Pantau pemahamanmu <span className="text-sm font-normal text-muted">(opsional)</span></legend>
        {checks.map(text => <label className="choice" key={text}><input type="checkbox" checked={response.checks.includes(text)} onChange={e => setResponse({ ...response, checks: e.target.checked ? [...response.checks, text] : response.checks.filter(item => item !== text) })}/>{text}</label>)}
      </fieldset>
      <TextResponse label="Catatan kesulitan (opsional)" value={response.notes} locked={Boolean(stored)} required={false} onChange={v => setResponse({ ...response, notes: v })}/>
      <div className="flex flex-wrap gap-2">{part > 0 && <a className="btn btn-outline" href={unitPath(i, 1, part - 1)}><Icon name="back" size={17}/> Blok sebelumnya</a>}{stored ? <Continue href={next}>{part + 1 < unit.blocks.length ? 'Blok berikutnya' : 'Ke Evaluating'}</Continue> : <button className="btn btn-primary" disabled={!response.response.trim()}>Simpan blok <Icon name="check" size={17}/></button>}</div>
    </form><Sources i={i}/>
  </div>
}
function Feedback({ question, answer }: { question: Question; answer: Answer }) {
  const ok = correct(question, answer)
  const formattedAnswer = (a: Answer) => (Array.isArray(a) ? a : [a]).map((v, j) => `${question.pairs ? `${question.pairs[j]} → ` : ''}${question.options[Number(v)]}`).join('; ')
  return <div role="status" className={`rounded-xl border p-4 text-sm leading-relaxed ${ok ? 'border-[#bbdfd3] bg-[#edf8f2] text-[#21583f]' : 'border-[#ecd0ce] bg-[#fff3f2] text-[#793834]'}`}>
    <p className="flex items-center gap-2 font-bold"><Icon name={ok ? 'check' : 'info'} size={17}/>{ok ? 'Tepat' : 'Belum tepat'}</p>
    {!ok && <><p className="mt-1"><b>Jawabanmu:</b> {formattedAnswer(answer)}</p><p className="mt-1"><b>Jawaban tepat:</b> {formattedAnswer(question.key.map(String))}</p></>}
    <p className="mt-1">{question.explanation}</p>
  </div>
}
function QuestionCard({ q, stored, position, actions, next, current }: { q: Question; stored?: Answer; position: number; actions: LearningActions; next: string; current: string }) {
  const [value, setValue] = useState<Answer>(stored ?? (q.type === 'single' ? '' : q.type === 'match' ? q.pairs!.map(() => '') : []))
  const locked = stored !== undefined
  const valid = typeof value === 'string' ? Boolean(value) : value.length > 0 && value.every(Boolean)
  return <form className="panel grid gap-4 p-4 sm:p-6" onChange={actions.dirty} onSubmit={stop(() => { if (valid) actions.save({ type: 'question', index: position, value }, current) })}>
    <div className="flex flex-wrap items-center gap-2"><Eyebrow>Soal {position + 1} / 7</Eyebrow><span className="badge">{q.skill}</span><span className="badge">{q.type === 'single' ? '15 poin' : '20 poin'}</span></div>
    <fieldset disabled={locked}><legend className="mb-3 text-lg font-bold">{q.prompt}</legend>
      {q.type === 'match' ? q.pairs!.map((pair, j) => <label key={pair} className="mb-3 grid gap-1 text-sm"><span className="font-semibold">{pair}</span><select className="field" value={(value as string[])[j]} onChange={e => setValue(textChange(value as string[], j, e.target.value))} required><option value="">Pilih pasangan</option>{q.options.map((option, k) => <option key={option} value={k}>{option}</option>)}</select></label>) : q.options.map((option, j) => {
        const val = String(j)
        const selected = typeof value === 'string' ? value === val : value.includes(val)
        return <label className="choice" key={option}><input type={q.type === 'single' ? 'radio' : 'checkbox'} name="objective" checked={selected} onChange={() => setValue(q.type === 'single' ? val : selected ? (value as string[]).filter(v => v !== val) : [...value, val])}/>{option}</label>
      })}
    </fieldset>
    {locked ? <><Feedback question={q} answer={stored}/><Continue href={next}>Soal berikutnya</Continue></> : <button className="btn btn-primary justify-self-start" disabled={!valid}>Kirim jawaban <Icon name="arrow" size={17}/></button>}
  </form>
}
function Evaluating({ i, part, p, actions }: { i: number; part: number; p: Progress; actions: LearningActions }) {
  const unit = units[i]
  const [essay, setEssay] = useState(p.essay || '')
  return <div className="grid gap-5">
    <StageTitle title="Evaluating">Jawab enam soal objektif dan satu esai. Setiap jawaban terkunci setelah dikirim.</StageTitle>
    <details className="panel px-4"><summary className="min-h-11 cursor-pointer py-3 font-semibold">Buka kembali prediksimu</summary><dl className="grid gap-3 pb-4">{planning.map((q, j) => <div key={q}><dt className="font-semibold">{q}</dt><dd className="whitespace-pre-wrap text-muted">{p.planning?.[j]}</dd></div>)}</dl></details>
    <details className="panel px-4"><summary className="min-h-11 cursor-pointer py-3 font-semibold">Buka teks dan visual pendamping</summary><div className="grid gap-4 pb-4"><div className="reading grid gap-4">{unit.source.paragraphs.map(text => <p key={text}>{text}</p>)}</div><UnitVisual index={i}/><Sources i={i}/></div></details>
    <nav aria-label="Nomor soal" className="flex flex-wrap gap-2">{Array.from({ length: 7 }, (_, j) => j <= p.answers.length ? <a className={`icon-btn ${j === part ? 'step-current' : ''}`} key={j} href={unitPath(i, 2, j)} aria-label={j === 6 ? 'Soal 7: esai' : `Soal ${j + 1}${p.answers[j] !== undefined ? ', sudah dijawab' : ''}`} aria-current={part === j ? 'step' : undefined}>{j + 1}</a> : <span key={j} className="icon-btn btn-disabled" aria-label={`Soal ${j + 1}, terkunci`}>{j + 1}</span>)}</nav>
    {part < unit.questions.length ? <QuestionCard q={unit.questions[part]} stored={p.answers[part]} position={part} actions={actions} current={unitPath(i, 2, part)} next={unitPath(i, 2, part + 1)}/> :
      <form className="panel grid gap-4 p-4 sm:p-6" onChange={actions.dirty} onSubmit={stop(() => { if (essay.trim()) actions.save({ type: 'essay', value: essay.trim() }, unitPath(i, 3)) })}>
        <Eyebrow>Soal 7 / 7 · Esai</Eyebrow><Notice>Esai disimpan untuk kamu dan guru tinjau. Esai tidak dinilai otomatis.</Notice>
        <TextResponse label={unit.essay} value={essay} locked={p.essay !== undefined} rows={6} onChange={setEssay}/>
        {p.essay !== undefined ? <><Locked/><Continue href={unitPath(i, 3)}>Lihat hasil</Continue></> : <button className="btn btn-primary justify-self-start" disabled={!essay.trim()}>Kirim esai dan lihat hasil <Icon name="arrow" size={17}/></button>}
      </form>}
  </div>
}
function Result({ i, p }: { i: number; p: Progress }) {
  const unit = units[i]
  const correctQuestions = unit.questions.filter((q, j) => correct(q, p.answers[j]))
  const review = unit.questions.filter(q => !correctQuestions.includes(q))
  return <div className="grid gap-5">
    <StageTitle title="Hasil Evaluasi">Gunakan hasil untuk memilih bagian yang perlu kamu baca kembali. Skor bukan batas kelulusan.</StageTitle>
    <div className="panel flex flex-wrap items-center gap-x-8 gap-y-3 bg-ice p-5"><div><p className="text-sm font-bold text-denim">SKOR UNIT {i + 1}</p><p className="text-5xl font-extrabold tracking-tight">{p.score}<span className="ml-1 text-xl text-muted">/ 100</span></p></div><div><p className="font-bold">{category(p.score!)}</p><p className="text-sm text-muted">{correctQuestions.length} dari {unit.questions.length} jawaban tepat</p></div></div>
    <div className="grid gap-3 sm:grid-cols-2">{[['Terjawab dengan tepat', correctQuestions], ['Perlu ditinjau kembali', review]].map(([label, questions]) => <section key={String(label)} className="panel p-4"><h3 className="font-bold">{String(label)}</h3><p className="mt-2 text-sm text-muted">{(questions as Question[]).map(q => q.skill).join(' · ') || '—'}</p></section>)}</div>
    <section className="grid gap-2"><h3 className="text-lg font-bold">Pembahasan soal</h3>{unit.questions.map((q, j) => <details className="panel px-4" key={q.prompt}><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">{j + 1}. {q.prompt}</summary><div className="pb-4"><Feedback question={q} answer={p.answers[j]}/></div></details>)}</section>
    <div className="flex flex-wrap gap-2"><a className="btn btn-outline" href={unitPath(i, 1, 0)}><Icon name="book" size={17}/> Baca kembali</a><Continue href={unitPath(i, 4)}>{p.reflection ? 'Buka refleksi' : 'Lanjut ke refleksi'}</Continue>{p.completedAt && <Continue href={i < units.length - 1 ? unitPath(i + 1) : '#/penyelesaian'}>{i < units.length - 1 ? 'Ke unit berikutnya' : 'Lihat penyelesaian'}</Continue>}</div>
  </div>
}

type ReflectionField = { options?: string[]; multiple?: boolean }
export function ReflectionForm({ questions, fields, stored, dirty, save, button }: { questions: string[]; fields: ReflectionField[]; stored?: Answer[]; dirty: () => void; save: (value: Answer[]) => void; button: string }) {
  const [value, setValue] = useState<Answer[]>(stored || questions.map((_, j) => fields[j]?.multiple ? [] : ''))
  const valid = value.every(a => Array.isArray(a) ? a.length > 0 : Boolean(a.trim()))
  const update = (i: number, a: Answer) => setValue(value.map((v, j) => j === i ? a : v))
  return <form className="panel grid gap-6 p-4 sm:p-6" onChange={dirty} onSubmit={stop(() => { if (valid) save(value.map(a => typeof a === 'string' ? a.trim() : a)) })}>
    {stored && <Locked/>}
    {questions.map((q, i) => {
      const field = fields[i]
      const label = `${i + 1}. ${q}`
      return field?.options ? <fieldset disabled={Boolean(stored)} key={q}><legend className="mb-2 font-semibold">{label}</legend>{field.options.map(o => {
        const a = value[i]
        const selected = Array.isArray(a) ? a.includes(o) : a === o
        return <label className="choice" key={o}><input type={field.multiple ? 'checkbox' : 'radio'} name={`reflection-${i}`} checked={selected} onChange={() => update(i, Array.isArray(a) ? selected ? a.filter(s => s !== o) : [...a, o] : o)}/>{o}</label>
      })}</fieldset> : <TextResponse key={q} label={label} value={String(value[i])} onChange={v => update(i, v)} locked={Boolean(stored)}/>
    })}
    {!stored && <button className="btn btn-primary justify-self-start" disabled={!valid}>{button}<Icon name="check" size={17}/></button>}
  </form>
}

export function Learning({ student, index: i, stage, segment, actions }: { student: Student; index: number; stage: number; segment?: number; actions: LearningActions }) {
  const unit = units[i]
  if (!unit || !isOpen(student, i)) return <div className="wrap py-12"><Notice>Unit belum terbuka. Selesaikan unit sebelumnya untuk melanjutkan.</Notice><a className="btn btn-link mt-3" href="#/belajar"><Icon name="back" size={17}/> Kembali ke beranda</a></div>
  const p = student.units[i]
  const active = currentStage(p, i)
  const available = stage === -1 || (stage >= 0 && stage < stages.length && stage <= active)
  const part = segment ?? (stage === 1 ? Math.min(p?.monitoring.length ?? 0, unit.blocks.length - 1) : stage === 2 ? p?.answers.length ?? 0 : 0)
  const validPart = part >= 0 && (stage === 1 ? part < unit.blocks.length && part <= (p?.monitoring.length ?? 0) : stage === 2 ? part <= (p?.answers.length ?? 0) : part === 0)
  return <div className="wrap py-6 sm:py-9">
    <a className="btn btn-link mb-3" href="#/belajar"><Icon name="back" size={17}/> Beranda belajar</a>
    <header className="mb-5 rounded-2xl border border-line bg-ice p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-3"><Eyebrow>Unit {unitNo(i)} · {unit.topic}</Eyebrow><span className="badge">{unit.level}</span></div>
      <h1 className="mt-2 text-[clamp(1.75rem,4vw,2.7rem)] leading-tight font-extrabold tracking-[-.045em]">{unit.source.title}</h1>
    </header>
    <nav aria-label="Tahap pembelajaran" className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-5">{stages.map((label, j) => j <= active ? <a className={`step ${stage === j ? 'step-current' : ''}`} aria-current={stage === j ? 'step' : undefined} key={label} href={unitPath(i, j)}><span>{j < active && j !== 3 ? <Icon name="check" size={15}/> : unitNo(j)}</span>{label}</a> : <span key={label} className="step text-muted"><Icon name="lock" size={15}/>{label}</span>)}</nav>
    <div className="mx-auto max-w-[780px]">
      {!available || !validPart ? <div className="grid gap-3"><Notice>Tahap atau bagian ini belum tersedia. Lanjutkan dari bagian yang sudah terbuka.</Notice><Continue href={unitPath(i, Math.min(active, 4))}/></div> :
        stage === -1 ? <div className="grid gap-5"><StageTitle title="Sebelum mulai">{unit.intro}</StageTitle><section className="panel p-5"><h3 className="text-lg font-bold">Tujuan pembelajaran</h3><ul className="mt-3 grid list-disc gap-2 pl-5 text-muted">{unit.goals.map(goal => <li key={goal}>{goal}</li>)}</ul></section><Sources i={i}/>{!p ? <button className="btn btn-primary justify-self-start" onClick={() => actions.save({ type: 'start' }, unitPath(i, 0))}>Mulai Planning <Icon name="arrow" size={17}/></button> : <Continue href={unitPath(i, p.completedAt ? 3 : Math.min(active, 4))}>{p.completedAt ? 'Lihat hasil' : 'Lanjutkan unit'}</Continue>}</div> :
        stage === 0 ? <Planning i={i} p={p} actions={actions}/> :
        stage === 1 ? <Monitoring key={`${i}-${part}`} i={i} part={part} p={p!} actions={actions}/> :
        stage === 2 ? <Evaluating key={`${i}-${part}`} i={i} part={part} p={p!} actions={actions}/> :
        stage === 3 ? <Result i={i} p={p!}/> :
        <div className="grid gap-5"><StageTitle title="Refleksi">Ambil waktu untuk melihat kembali prosesmu. Bagian ini tidak dinilai.</StageTitle><ReflectionForm questions={reflection} fields={[
          { multiple: true, options: ['Memprediksi dari judul dan visual', 'Membaca ulang', 'Menandai hubungan klaim dan bukti', 'Mencatat bagian sulit', 'Strategi lain'] },
          { options: ['Sesuai', 'Sebagian sesuai', 'Belum sesuai'] }, {},
          { options: ['Sudah bisa', 'Sebagian bisa', 'Masih perlu latihan'] }, {},
        ]} stored={p!.reflection} dirty={actions.dirty} save={value => actions.save({ type: 'reflection', value })} button="Simpan refleksi"/>
        {p!.completedAt && <Continue href={i < units.length - 1 ? unitPath(i + 1) : '#/penyelesaian'}>{i < units.length - 1 ? 'Mulai unit berikutnya' : 'Ke penyelesaian akhir'}</Continue>}</div>}
    </div>
  </div>
}
