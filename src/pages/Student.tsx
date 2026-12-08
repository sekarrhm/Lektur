import { useState, type FormEvent } from 'react'
import { finalReflection, units } from '../content'
import type { Answer } from '../content/types'
import { classroomCodes, completed, currentStage, isOpen, repository, status, teacherCode, type Session, type Student } from '../lib/repository'
import { Eyebrow, Icon, Notice, unitNo } from '../ui'
import { ReflectionForm, unitPath } from './Learning'
import { methods } from './Landing'

export function Login({ teacher, enter }: { teacher: boolean; enter: (session: Session) => void }) {
  const [name, setName] = useState('')
  const [classroom, setClassroom] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  function submit(e: FormEvent) {
    e.preventDefault()
    try {
      if (teacher) {
        if (code.trim().toUpperCase() !== teacherCode) throw new Error('Kode guru demo tidak sesuai.')
        enter({ role: 'teacher' })
      } else {
        const student = repository.register(name, classroom, code)
        enter({ role: 'student', id: student.id })
      }
    } catch (e) { setError(e instanceof Error ? e.message : 'Tidak dapat masuk. Coba lagi.') }
  }
  return <div className="wrap grid min-h-[calc(100dvh-75px)] content-center py-10">
    <div className="mx-auto grid w-full max-w-lg gap-4">
      <a className="btn btn-link justify-self-start" href="#/"><Icon name="back" size={18}/> Kembali ke beranda</a>
      <section className="panel p-5 sm:p-8">
        <div className="mb-5 flex items-center gap-3"><span className="icon-tile"><Icon name={teacher ? 'layers' : 'book'}/></span><span className="badge">DEMO · {teacher ? 'Guru' : 'Siswa'}</span></div>
        <h1 className="section-title">{teacher ? 'Masuk sebagai Guru' : 'Masuk ke Lektur'}</h1>
        <p className="mt-2 text-muted">{teacher ? 'Lihat rekap belajar yang tersimpan di browser ini.' : 'Gunakan identitas yang sama untuk melanjutkan progresmu.'}</p>
        <form className="mt-6 grid gap-4" onSubmit={submit} onChange={() => setError('')}>
          {!teacher && <><label className="grid gap-1.5 font-semibold">Nama lengkap<input autoComplete="name" className="field font-normal" placeholder="Tulis namamu" value={name} onChange={e => setName(e.target.value)} required maxLength={100}/></label>
            <label className="grid gap-1.5 font-semibold">Kelas<select className="field font-normal" value={classroom} onChange={e => setClassroom(e.target.value)} required><option value="">Pilih kelas</option>{Object.keys(classroomCodes).map(c => <option key={c}>{c}</option>)}</select></label></>}
          <label className="grid gap-1.5 font-semibold">{teacher ? 'Kode guru' : 'Kode akses kelas'}<input className="field font-normal" placeholder={teacher ? 'Masukkan kode guru' : 'Masukkan kode dari guru'} value={code} onChange={e => setCode(e.target.value)} required maxLength={30} autoCapitalize="characters" spellCheck={false}/></label>
          {error && <p className="rounded-lg bg-[#fff1ef] p-3 text-sm font-semibold text-[#822f2b]" role="alert">{error}</p>}
          <button className="btn btn-primary">Masuk <Icon name="arrow" size={18}/></button>
        </form>
        <div className="mt-5"><Notice>{teacher ? <>Kode uji: <b>{teacherCode}</b>. Akses ini bukan autentikasi produksi.</> : <>Kode kelas dibagikan guru. Untuk mencoba DEMO, gunakan nama samaran dan kode <b>{classroomCodes[classroom || 'XI-1']}</b> untuk kelas <b>{classroom || 'XI-1'}</b>.</>}</Notice></div>
      </section>
      <a className="btn btn-link justify-self-center" href={teacher ? '#/masuk' : '#/guru'}>{teacher ? 'Ke akses siswa' : 'Masuk sebagai guru'} <Icon name="arrow" size={17}/></a>
    </div>
  </div>
}

export function StudentDashboard({ student }: { student: Student }) {
  const count = completed(student)
  const next = Math.min(count, units.length - 1)
  const live = student.units[next]
  const destination = count === units.length ? '#/penyelesaian' : unitPath(next, live ? Math.min(currentStage(live, next), 4) : undefined)
  return <div className="wrap py-8 sm:py-12">
    <section className="grid gap-6 rounded-2xl border border-line bg-ice p-5 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
      <div><Eyebrow>Ruang belajar · {student.classroom}</Eyebrow><h1 className="mt-2 text-[clamp(2rem,5vw,3.4rem)] leading-tight font-extrabold tracking-[-.055em]">Halo, {student.name.split(' ')[0]}!</h1><p className="mt-2 max-w-lg text-muted">Baca teks argumentatif setahap demi setahap. Progresmu tersimpan di browser ini.</p><div className="mt-5 flex flex-wrap gap-2"><a href={destination} className="btn btn-primary">{count === 3 ? 'Lihat penyelesaian' : 'Lanjutkan belajar'} <Icon name="arrow" size={17}/></a><a href="#/panduan" className="btn btn-outline"><Icon name="book" size={17}/> Panduan</a></div></div>
      <div className="panel p-5"><p className="text-sm font-bold text-denim">PROGRES KESELURUHAN</p><p className="mt-2 text-4xl font-extrabold tracking-tight">{Math.round(count / units.length * 100)}%</p><progress className="my-3 h-2.5 w-full" value={count} max={units.length} aria-label="Unit selesai"/><p className="text-sm text-muted">{count} dari {units.length} unit selesai</p></div>
    </section>
    <section className="mt-9"><Eyebrow>Jalur pembelajaran</Eyebrow><h2 className="section-title mt-2">Unit belajarmu</h2><p className="mt-2 text-muted">Selesaikan unit secara berurutan. Unit yang sudah selesai tetap dapat ditinjau.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">{units.map((u, i) => {
        const open = isOpen(student, i)
        const p = student.units[i]
        return <article className="panel flex flex-col p-5" key={u.topic}>
          <div className="flex flex-wrap items-center justify-between gap-2"><span className="icon-tile">{open ? unitNo(i) : <Icon name="lock"/>}</span><span className={`badge ${p?.completedAt ? 'badge-success' : ''}`}>{status(student, i)}</span></div>
          <p className="mt-4 text-sm font-semibold text-denim">Unit {i + 1} · {u.level}</p><p className="mt-1 text-sm text-muted">{u.topic}</p><h3 className="mt-2 grow text-xl font-bold tracking-tight">{u.source.title}</h3>
          {open ? <a className="btn btn-outline mt-5 self-start" href={unitPath(i, p ? p.completedAt ? 3 : Math.min(currentStage(p, i), 4) : undefined)}>{p?.completedAt ? 'Tinjau unit' : p ? 'Lanjutkan unit' : 'Buka unit'} <Icon name="arrow" size={17}/></a> : <p className="mt-5 text-sm text-muted">Terbuka setelah Unit {i} selesai.</p>}
        </article>
      })}</div>
    </section>
  </div>
}

export function Guide({ student }: { student: boolean }) {
  return <div className="wrap py-10">
    <a href={student ? '#/belajar' : '#/'} className="btn btn-link"><Icon name="back" size={18}/> Kembali</a>
    <div className="mt-3 rounded-2xl border border-line bg-ice p-5 sm:p-8"><Eyebrow>Panduan Lektur</Eyebrow><h1 className="section-title mt-2">Cara belajar dengan Lektur</h1><p className="mt-2 max-w-2xl text-muted">Luangkan waktu untuk membaca, menguji hubungan klaim dan bukti, lalu memikirkan strategi yang paling membantumu.</p></div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{methods.map(m => <article className="panel p-5" key={m.name}><span className="icon-tile"><Icon name={m.icon}/></span><h2 className="mt-3 text-xl font-bold">{m.name}</h2><p className="text-sm font-semibold text-denim">{m.label}</p><p className="mt-2 text-muted">{m.text}</p></article>)}</div>
    <section className="panel mt-5 p-5 sm:p-7"><h2 className="text-xl font-bold">Sebelum mengirim jawaban</h2><ol className="mt-3 grid list-decimal gap-3 pl-6 leading-relaxed text-muted"><li>Buka unit yang tersedia. Amati visual; gunakan tombol perbesar bila perlu.</li><li>Isi prediksi, baca blok sesuai urutan, dan gunakan catatan untuk menandai kesulitanmu. Kamu dapat membaca kembali blok yang sudah dikirim.</li><li>Di Evaluating, kirim enam jawaban objektif lalu satu esai. Pilih satu jawaban, pilih beberapa pilihan, atau gunakan menu pencocokan sesuai instruksi.</li><li>Periksa jawaban sebelum mengirim. Jawaban yang sudah dikirim tetap bisa dibuka, tetapi tidak bisa diedit. Draf yang belum dikirim tidak disimpan.</li><li>Buka Hasil untuk melihat skor dan pembahasan, lalu simpan Refleksi untuk membuka unit berikutnya. Skor rendah tidak menghalangi kelanjutan belajar.</li><li>Setelah tiga unit, buka Penyelesaian untuk melihat Rata-rata Skor Evaluasi dan mengisi refleksi akhir. Refleksi dan esai tidak diberi skor otomatis.</li></ol></section>
    <a className="btn btn-primary mt-5" href={student ? '#/belajar' : '#/masuk'}>{student ? 'Ke ruang belajar' : 'Mulai Belajar'} <Icon name="arrow" size={17}/></a>
  </div>
}

export function Completion({ student, save, dirty }: { student: Student; save: (a: Answer[]) => void; dirty: () => void }) {
  if (completed(student) !== units.length) return <div className="wrap py-10"><Notice>Selesaikan ketiga unit untuk membuka halaman penyelesaian.</Notice><a className="btn btn-link" href="#/belajar">Kembali ke beranda</a></div>
  const average = student.units.reduce((sum, p) => sum + (p.score ?? 0), 0) / units.length
  const scale = ['1 = Belum mampu', '2 = Mulai mampu', '3 = Cukup mampu', '4 = Mampu']
  return <div className="wrap py-8 sm:py-12">
    <section className="rounded-2xl border border-line bg-ice p-5 sm:p-8"><Eyebrow>Penyelesaian · 100% Progres</Eyebrow><h1 className="section-title mt-2">Tiga unit telah selesai!</h1><p className="mt-2 text-muted">Gunakan ringkasan ini untuk meninjau perjalanan belajarmu. Skor bukan ukuran kelulusan atau klaim penguasaan kemampuan membaca.</p></section>
    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{student.units.map((p, i) => <article key={i} className="panel p-4"><a className="btn btn-link" href={unitPath(i, 3)}>Skor Unit {i + 1} <Icon name="arrow" size={16}/></a><p className="text-3xl font-bold">{p.score}</p><p className="mt-2 text-sm text-muted">Planning, Monitoring, Evaluating dan Refleksi selesai.</p></article>)}<article className="panel p-4"><p className="flex min-h-11 items-center font-bold text-denim">Rata-rata Skor Evaluasi</p><p className="text-3xl font-bold">{average.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</p></article></div>
    <section className="mx-auto mt-8 grid max-w-[780px] gap-4"><h2 className="section-title">Refleksi akhir</h2><p className="text-muted">{student.final ? 'Berikut ringkasan refleksi akhir yang sudah kamu simpan.' : 'Bandingkan kebiasaan membacamu sebelum dan sesudah mengikuti tiga unit.'}</p><ReflectionForm questions={finalReflection} fields={[{}, { options: scale }, { options: scale }, {}, {}]} stored={student.final} dirty={dirty} save={save} button="Simpan refleksi akhir"/></section>
    <a href="#/belajar" className="btn btn-outline mt-5"><Icon name="back" size={17}/> Kembali ke beranda</a>
  </div>
}
