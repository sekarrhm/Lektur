import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Brand, Icon } from './ui'
import { getSession, repository, saveSession, type Session } from './lib/repository'
import { Landing } from './pages/Landing'
import { Completion, Guide, Login, StudentDashboard } from './pages/Student'
import { Learning, stageSlugs } from './pages/Learning'
import { TeacherDashboard } from './pages/Teacher'

const getRoute = () => location.hash || '#/'
const leaveMessage = 'Ada jawaban yang belum disimpan. Tinggalkan halaman ini?'

function Header({ session, name, section, logout }: { session: Session | null; name?: string; section: boolean; logout: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const student = session?.role === 'student'
  const teacher = session?.role === 'teacher'
  const links = section ? [{ href: '#metode', label: 'Strategi PME' }, { href: '#unit', label: 'Unit Pembelajaran' }, { href: '#tentang', label: 'Tentang' }] :
    [{ href: student ? '#/belajar' : teacher ? '#/guru/dashboard' : '#/', label: student ? 'Beranda Belajar' : teacher ? 'Dashboard Guru' : 'Beranda' }, { href: '#/panduan', label: 'Panduan' }]
  return <header className="relative z-10 border-b border-line bg-white">
    <div className="wrap grid min-h-[74px] grid-cols-[auto_1fr_auto] items-center gap-2 lg:gap-8">
      <Brand/>
      <nav className={`${expanded ? 'flex' : 'hidden'} absolute top-full right-0 left-0 flex-col gap-1 border-b border-line bg-white px-5 py-4 shadow-sm md:static md:flex md:flex-row md:items-center md:justify-center md:gap-3 md:border-0 md:p-0 md:shadow-none lg:gap-6`} id="main-nav" aria-label="Navigasi utama">
        {links.map(link => <a href={link.href} key={link.href} onClick={() => setExpanded(false)} className="flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-[#40516a] hover:text-denim">{link.label}</a>)}
        {!session && <a href="#/guru" onClick={() => setExpanded(false)} className="btn btn-outline justify-start md:hidden"><Icon name="user" size={17}/> Masuk Guru</a>}
      </nav>
      <div className="col-start-3 flex items-center gap-2">
        {!session ? <>
          <a href="#/guru" className="btn btn-outline hidden md:inline-flex">Masuk Guru</a>
          <a href="#/masuk" className="btn btn-primary whitespace-nowrap">Masuk Siswa</a>
        </> : <>
          <span className="hidden max-w-36 truncate text-sm font-semibold text-denim lg:block" title={name || 'Guru Demo'}>{name || 'Guru Demo'}</span>
          <button className="btn btn-outline" onClick={logout}>Keluar</button>
        </>}
        <button className="icon-btn md:hidden" onClick={() => setExpanded(!expanded)} aria-label={expanded ? 'Tutup menu' : 'Buka menu'} aria-expanded={expanded} aria-controls="main-nav"><Icon name={expanded ? 'close' : 'menu'}/></button>
      </div>
    </div>
  </header>
}

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [session, setSession] = useState(getSession)
  const [student, setStudent] = useState(() => session?.role === 'student' ? repository.get(session.id) : undefined)
  const [error, setError] = useState('')
  const page = useRef<HTMLElement>(null)
  const current = useRef(route)
  const dirty = useRef(false)
  const first = useRef(true)
  const landing = route === '#/' || ['#metode', '#unit', '#tentang'].includes(route)

  function change(next: string) {
    if (next === current.current) return
    current.current = next
    dirty.current = false
    setError('')
    setRoute(next)
  }
  function go(next: string) {
    if (current.current === next) return
    history.pushState(null, '', next)
    change(next)
  }
  useEffect(() => {
    const handle = () => {
      const next = getRoute()
      if (next !== current.current && dirty.current && !window.confirm(leaveMessage)) {
        history.replaceState(null, '', current.current)
        return
      }
      change(next)
    }
    const unload = (event: BeforeUnloadEvent) => {
      if (dirty.current) { event.preventDefault(); event.returnValue = '' }
    }
    window.addEventListener('hashchange', handle)
    window.addEventListener('beforeunload', unload)
    return () => {
      window.removeEventListener('hashchange', handle)
      window.removeEventListener('beforeunload', unload)
    }
  }, [])
  useEffect(() => {
    if (landing && route !== '#/') {
      const section = document.getElementById(route.slice(1))
      section?.setAttribute('tabindex', '-1')
      section?.focus({ preventScroll: true })
      section?.scrollIntoView({ block: 'start' })
    } else if (!first.current) {
      page.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    first.current = false
  }, [route, landing])

  function follow(e: MouseEvent<HTMLDivElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return
    const anchor = e.target.closest('a')
    const to = anchor?.getAttribute('href')
    if (!to?.startsWith('#') || anchor?.target) return
    e.preventDefault()
    if (to === current.current) {
      if (to === '#/') window.scrollTo(0, 0)
      else if (!to.startsWith('#/')) document.getElementById(to.slice(1))?.scrollIntoView()
    } else if (!dirty.current || window.confirm(leaveMessage)) go(to)
  }
  function enter(value: Session) {
    saveSession(value)
    setSession(value)
    setStudent(value.role === 'student' ? repository.get(value.id) : undefined)
    go(value.role === 'student' ? '#/belajar' : '#/guru/dashboard')
  }
  function logout() {
    if (dirty.current && !window.confirm(leaveMessage)) return
    saveSession(null)
    setSession(null)
    setStudent(undefined)
    go('#/')
  }
  const indicateDraft = () => { dirty.current = true }
  const attempt = (save: () => ReturnType<typeof repository.saveFinal>, next?: string) => {
    try {
      setStudent(save())
      dirty.current = false
      setError('')
      if (next) go(next)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Jawaban tidak tersimpan. Coba lagi.')
      window.scrollTo(0, 0)
    }
  }
  let content
  if (landing) content = <Landing student={Boolean(student)} teacher={session?.role === 'teacher'}/>
  else if (route === '#/panduan') content = <Guide student={Boolean(student)}/>
  else if (route === '#/guru' || route === '#/guru/dashboard') content = session?.role === 'teacher' ? <TeacherDashboard rows={repository.list()}/> : <Login key="teacher-login" teacher enter={enter}/>
  else if (route === '#/belajar' || route === '#/masuk' || route === '#/penyelesaian' || route.startsWith('#/unit/')) {
    if (!student) content = <Login key="student-login" teacher={false} enter={enter}/>
    else if (route === '#/penyelesaian') content = <Completion student={student} dirty={indicateDraft} save={value => attempt(() => repository.saveFinal(student.id, value))}/>
    else if (route.startsWith('#/unit/')) {
      const [, , unit, slug, part] = route.split('/')
      const index = Number(unit) - 1
      content = <Learning key={route} student={student} index={index} stage={slug ? (stageSlugs.includes(slug) ? stageSlugs.indexOf(slug) : -2) : -1} segment={part ? Number(part) - 1 : undefined} actions={{ dirty: indicateDraft, save: (action, next) => attempt(() => repository.saveUnit(student.id, index, action), next) }}/>
    } else content = <StudentDashboard student={student}/>
  } else content = <div className="wrap py-14"><h1 className="section-title">Halaman tidak ditemukan</h1><a href="#/" className="btn btn-primary mt-4">Ke beranda <Icon name="arrow" size={17}/></a></div>

  return <div className="min-h-screen" onClick={follow}>
    <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:p-3" onClick={e => { e.preventDefault(); page.current?.focus() }}>Lewati ke konten</a>
    <Header key={landing ? 'landing' : route} session={session} name={student?.name} section={landing} logout={logout}/>
    <main id="konten" tabIndex={-1} ref={page} className="outline-none">
      {error && <div className="wrap py-2"><p className="rounded-lg bg-[#fff1ef] p-3 text-sm font-semibold text-[#822f2b]" role="alert">{error}</p></div>}
      {content}
    </main>
  </div>
}
