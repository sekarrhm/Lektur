import { useState } from 'react'
import { Dialog, Icon } from '../ui'

const stats = [['42', 'penelitian'], ['46.912', 'peserta'], ['16,8', 'tahun · usia rata-rata']]
function Flow({ steps }: { steps: string[] }) {
  return <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">{steps.map((step, i) => <li className="flex grow flex-col items-stretch gap-2 sm:basis-0 sm:flex-row sm:items-center" key={step}>{i > 0 && <span className="flex justify-center text-denim sm:shrink-0"><span className="sm:hidden" aria-hidden="true">↓</span><span className="hidden sm:inline" aria-hidden="true">→</span></span>}<span className="flex min-h-14 grow items-center justify-center rounded-lg border border-[#c8d9f0] bg-white px-3 py-2 text-center text-sm font-semibold">{step}</span></li>)}</ol>
}
export function UnitVisual({ index }: { index: number }) {
  const [expanded, setExpanded] = useState(false)
  const title = ['Bentuk self-reward', 'Video pendek dan perhatian', 'Dua jalur menuju karier'][index]
  const content = index === 0 ? <>
    <ul className="grid gap-3">{[['Makanan atau pengalaman kuliner', '42%', '100%'], ['Barang', '33,5%', '79.76%'], ['Bentuk nonmaterial', '24,5%', '58.33%']].map(([label, value, width]) => <li key={label}><div className="mb-1.5 flex justify-between gap-3 text-sm font-semibold"><span>{label}</span><span>{value}</span></div><div className="h-3 rounded-sm bg-[#d6e3f4]"><div className="h-full rounded-sm bg-denim" style={{ width }}/></div></li>)}</ul>
    <figcaption className="mt-4 text-sm text-muted">Jumlah responden: 384 · Sumber: Tim PKM-RSH UGM Self-Reward (2026), FISIPOL UGM.</figcaption>
  </> : index === 1 ? <>
    <dl className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">{stats.map(([value, label]) => <div className="rounded-lg bg-white p-3 text-center" key={label}><dt className="text-sm font-semibold text-muted">{label}</dt><dd className="text-xl font-extrabold text-denim">{value}</dd></div>)}</dl>
    <p className="mb-3 text-sm text-muted">Penggunaan intens dalam uraian teks: sekitar empat jam atau lebih per hari. Sumber: Ebster dkk. (2026).</p>
    <Flow steps={['Pergantian konten digital terus-menerus', 'Imbalan instan', 'Perhatian lebih mudah berpindah']}/>
    <figcaption className="mt-3 text-sm text-muted">Diagram merupakan ilustrasi konseptual berdasarkan uraian teks, bukan bukti hubungan sebab-akibat.</figcaption>
  </> : <>
    <p className="mb-2 text-sm font-bold text-denim">Anggapan umum</p><Flow steps={['Menemukan passion', 'Memilih karier', 'Merasa bahagia']}/>
    <p className="mt-4 mb-2 text-sm font-bold text-denim">Gagasan teks</p><Flow steps={['Mengembangkan keahlian', 'Membangun kompetensi dan pengalaman', 'Passion dapat tumbuh']}/>
    <figcaption className="mt-3 text-sm text-muted">Ilustrasi konseptual berdasarkan teks, bukan data statistik.</figcaption>
  </>
  return <>
    <figure className="rounded-xl border border-[#d2e0f0] bg-[#edf4fc] p-4 sm:p-5"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="font-bold">{title}</h3><button className="icon-btn" type="button" aria-label={`Perbesar ${title}`} onClick={() => setExpanded(true)}><Icon name="maximize" size={19}/></button></div>{content}</figure>
    {expanded && <Dialog title={title} close={() => setExpanded(false)}><figure className="rounded-xl bg-ice p-4 sm:p-6">{content}</figure></Dialog>}
  </>
}
