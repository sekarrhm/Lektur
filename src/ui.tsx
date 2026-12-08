import { useEffect, useRef, type ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  book: <><path d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Z"/><path d="M12 6v15"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
  eye: <><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  list: <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1m-6 7 2 2 4-4m-6 8h6"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></>,
  maximize: <path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  user: <><circle cx="12" cy="7.5" r="3.5"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></>,
  spark: <path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>,
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{icons[name]}</svg>
}
export function Brand() {
  return <a className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-[25px] font-extrabold tracking-[-.065em]" href="#/"><span className="grid size-9 place-items-center rounded-[9px] bg-denim text-white"><Icon name="book" size={21}/></span>Lektur<span className="-ml-2 text-denim">.</span></a>
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-bold tracking-[.12em] uppercase text-denim">{children}</p>
}
export function Notice({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-3 rounded-xl bg-ice p-4 text-sm leading-relaxed text-[#294a71]"><Icon name="info" size={19}/><div>{children}</div></div>
}
export function TextResponse({ label, value, onChange, locked, rows = 2, required = true }: { label: string; value: string; onChange: (s: string) => void; locked?: boolean; rows?: number; required?: boolean }) {
  return <label className="grid gap-2 font-semibold">{label}<textarea className="field resize-y font-normal" rows={rows} required={required} maxLength={3000} placeholder={locked ? undefined : 'Tulis jawabanmu di sini…'} value={value} readOnly={locked} onChange={e => onChange(e.target.value)}/></label>
}
export function Dialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close() }
  }, [])
  return <dialog ref={ref} onCancel={e => { e.preventDefault(); close() }} aria-label={title} className="fixed inset-0 m-auto max-h-[88dvh] w-[min(94%,760px)] overflow-y-auto rounded-2xl bg-white p-5 text-ink shadow-2xl backdrop:bg-ink/60 sm:p-7">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{title}</h2><button type="button" className="icon-btn" aria-label="Tutup" onClick={close} autoFocus><Icon name="close"/></button></div>{children}
  </dialog>
}
export const unitNo = (i: number) => String(i + 1).padStart(2, '0')
