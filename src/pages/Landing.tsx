import { units } from '../content'
import { Brand, Eyebrow, Icon, unitNo } from '../ui'

export const methods = [
  { name: 'Planning', label: 'Sebelum membaca', icon: 'compass', text: 'Amati judul dan visual. Buat prediksi tentang klaim dan alasan yang mungkin disampaikan penulis.' },
  { name: 'Monitoring', label: 'Saat membaca', icon: 'eye', text: 'Baca bagian demi bagian, periksa pemahamanmu, dan catat bagian yang perlu dibaca ulang.' },
  { name: 'Evaluating', label: 'Setelah membaca', icon: 'list', text: 'Uji hubungan antara klaim dan bukti, pelajari pembahasan, lalu refleksikan cara membacamu.' },
]

export function HeroArt() {
  return <div className="hero-art relative isolate overflow-hidden rounded-[22px] bg-[#102648] text-white" aria-hidden="true">
    <svg viewBox="0 0 560 368" className="block w-full" fill="none">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#53759e" opacity=".52"/></pattern>
        <pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#739acf" strokeWidth=".6"/></pattern>
      </defs>
      <path fill="url(#dots)" d="M0 0h560v368H0z"/>
      <circle cx="287" cy="180" r="125" stroke="#415f87" strokeDasharray="3 5"/>
      <circle cx="287" cy="180" r="97" stroke="#37577f"/>
      <path d="M0 303h560M448 0v368M100 0v368" stroke="#6285b0" opacity=".22"/>
      <path d="M100 96v29m-14-15h29m338 147v25m-12-12h24M410 46v15m-8-8h16" stroke="#9db9dc" strokeWidth="1.4"/>
      <circle cx="146" cy="261" r="4" fill="#c4daf9"/><circle cx="427" cy="107" r="5" stroke="#aecaff"/>
      <path d="M123 235c32 17 90 21 158 7 77-16 144-47 164-79" stroke="#77a2e3" strokeWidth="1.25" strokeDasharray="4 6"/>
      <path d="m154 136 12-8c39-16 81-13 121 10 44-25 84-25 121-11l13 10v120c-41-11-88-10-134 16-46-26-94-26-133-16z" fill="#6e9be0" stroke="#a8c7f8" strokeWidth="1.4"/>
      <path d="M166 121c39-13 83-5 121 17v124c-38-24-82-29-121-17zm242 0c-39-13-83-5-121 17v124c38-24 82-29 121-17z" fill="#ecf3ff" stroke="#c0d5f4" strokeWidth="1.5"/>
      <path d="M173 116c38-10 79-1 114 22v118c-34-23-76-30-114-18zm228 0c-38-10-79-1-114 22v118c34-23 76-30 114-18z" fill="#f9fbff"/>
      <path d="M287 139v116" stroke="#91afe0" strokeWidth="1.4"/>
      <path d="M190 143c24-3 50 2 77 16m-77-7c24-3 50 2 77 16m-77-7c20-3 43 1 66 11m-66 7c24-3 50 2 77 16m-77-7c24-3 50 2 77 16m-77-7c19-3 42 1 64 10m-64 6c15-2 34 0 53 6" stroke="#8fa6c7" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M188 176c27-3 51 2 73 13" stroke="#9bc3ff" strokeWidth="6" opacity=".65"/>
      <path d="M306 158c26-13 54-17 78-14m-78 23c22-11 45-16 66-15m-66 64c26-13 54-17 78-14m-78 23c21-10 42-15 63-15" stroke="#8fa6c7" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M316 186c17-7 43-12 60-11m-60 18c17-7 43-12 60-11m-60 18c15-7 32-10 46-10" stroke="#4e7ac2" strokeWidth="3" strokeLinecap="round"/>
      <path d="M356 115c8-2 16-3 24-2v34l-12-7-12 8z" fill="#4477c3"/>
      <path d="M136 82h53l37 36m154 62 45-41h23m-125 112 28 47h75" stroke="#84a8dc" strokeWidth="1.2"/>
      <circle cx="226" cy="118" r="3" fill="#c8dcfa"/><circle cx="380" cy="180" r="3" fill="#4477c3"/><circle cx="323" cy="251" r="3" fill="#c8dcfa"/>
      <g fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700" letterSpacing="1.15">
        <rect x="57" y="67" width="85" height="29" rx="5" fill="#213d65" stroke="#6284b4"/><text x="73" y="86" fill="#e0eeff">01 KLAIM</text>
        <rect x="437" y="125" width="98" height="29" rx="5" fill="#213d65" stroke="#6284b4"/><text x="450" y="144" fill="#e0eeff">02 ALASAN</text>
        <rect x="411" y="283" width="90" height="29" rx="5" fill="#213d65" stroke="#6284b4"/><text x="426" y="302" fill="#e0eeff">03 BUKTI</text>
      </g>
      <path d="M48 318h13l5-6m-18 18h33m-33 8h23" stroke="#7999c4" strokeWidth="1.2"/>
      <path d="M496 42h20v20h-20z" fill="url(#lines)" stroke="#739acf" opacity=".65"/>
    </svg>
    <span className="art-label absolute left-5 top-4 font-semibold tracking-[.17em] text-[#d2e4ff] sm:left-7 sm:top-6">LEKTUR / RUANG BACA</span>
    <span className="art-label absolute bottom-4 right-5 font-semibold tracking-[.17em] text-[#d2e4ff] sm:bottom-5 sm:right-7">FIG. 01</span>
  </div>
}

export function Landing({ student, teacher }: { student: boolean; teacher: boolean }) {
  const start = student ? '#/belajar' : '#/masuk'
  return <>
    <section className="border-b border-line bg-[#f0f5fb]">
      <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.015fr] lg:gap-16 lg:py-[72px]">
        <div>
          <div className="mb-5 inline-flex min-h-8 items-center gap-2 rounded-md border border-[#c9dbf1] bg-[#e5effc] px-3 text-xs font-extrabold tracking-[.115em] text-denim uppercase"><span className="size-1.5 rounded-full bg-denim"/> Bahasa Indonesia · Kelas XI SMA</div>
          <h1 className="text-[clamp(2.65rem,5.1vw,4.55rem)] leading-[1.025] font-extrabold tracking-[-.065em]">Baca lebih dalam,<br/>berpikir <span className="text-denim">lebih kritis.</span></h1>
          <p className="mt-5 max-w-[485px] text-base leading-[1.75] text-muted sm:text-[17px]">Lektur membantumu memahami teks argumentatif melalui tiga langkah: merencanakan, memantau, dan mengevaluasi cara membacamu.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className="btn btn-primary" href={start}>Mulai Belajar <Icon name="arrow" size={18}/></a>
            <a className="btn btn-outline" href="#/panduan"><Icon name="book" size={18}/> Panduan Belajar</a>
          </div>
        </div>
        <HeroArt/>
      </div>
    </section>
    <section id="metode" className="wrap scroll-mt-6 py-12 sm:py-[59px]">
      <Eyebrow>Strategi membaca</Eyebrow>
      <h2 className="section-title mt-2">Tiga langkah, satu pemahaman.</h2>
      <p className="mt-2 max-w-2xl text-muted">Kenali strategi PME untuk membantumu berpikir sebelum, saat, dan setelah membaca.</p>
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {methods.map((method, i) => <article className="panel relative p-5 sm:p-6" key={method.name}>
          <div className="flex items-center justify-between"><span className="icon-tile"><Icon name={method.icon} size={23}/></span><span className="text-sm font-bold tracking-[.1em] text-[#586f91]">{unitNo(i)} / 03</span></div>
          <h3 className="mt-4 text-[22px] font-bold tracking-tight">{method.name}</h3>
          <p className="mt-0.5 text-sm font-semibold text-denim">{method.label}</p><p className="mt-2.5 text-sm leading-relaxed text-muted">{method.text}</p>
        </article>)}
      </div>
    </section>
    <section id="unit" className="scroll-mt-6 border-y border-line bg-[#f7f9fc]">
      <div className="wrap py-12 sm:py-16"><Eyebrow>Jalur pembelajaran</Eyebrow><h2 className="section-title mt-2">Tiga unit, bertahap.</h2><p className="mt-2 text-muted">Mulai dari mengenali klaim hingga menilai kekuatan sebuah argumen.</p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{units.map((unit, i) => <article className="panel flex flex-col p-5 sm:p-6" key={unit.topic}><div className="flex flex-wrap items-center justify-between gap-2"><Eyebrow>Unit {unitNo(i)}</Eyebrow><span className="badge">{unit.level}</span></div><p className="mt-5 text-sm font-semibold text-muted">{unit.topic}</p><h3 className="mt-1 grow text-xl leading-snug font-bold tracking-tight">{unit.source.title}</h3><a className="btn btn-link mt-3 self-start" href={start}>Buka ruang belajar <Icon name="arrow" size={17}/></a></article>)}</div>
      </div>
    </section>
    <section id="tentang" className="wrap scroll-mt-6 py-12 sm:py-16">
      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]"><div><Eyebrow>Tentang Lektur</Eyebrow><h2 className="section-title mt-2">Ruang belajar, bukan ruang ujian.</h2></div><div><p className="leading-relaxed text-muted">Lektur adalah bahan ajar pendamping Bahasa Indonesia kelas XI. Gunakan teks, visual, pembahasan, dan refleksi untuk melihat bagaimana cara membacamu berkembang. Skor menjadi bahan tinjauan, bukan penentu kelulusan atau ketuntasan.</p><a className="btn btn-link mt-2" href={teacher ? '#/guru/dashboard' : '#/guru'}>Akses ruang guru <Icon name="arrow" size={17}/></a></div></div>
    </section>
    <footer className="border-t border-line bg-[#f6f8fb]"><div className="wrap flex flex-wrap items-center justify-between gap-3 py-5"><Brand/><p className="text-sm text-muted">Bahan ajar digital · Bahasa Indonesia kelas XI</p><span className="badge">DEMO · Penyimpanan lokal</span></div></footer>
  </>
}
