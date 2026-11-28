import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile, skills, education, experiences, projects } from './data'
import './kontak.css'

const SECTIONS = [
  ['home', 'Home'],
  ['tentang', 'Tentang'],
  ['pendidikan', 'Pendidikan'],
  ['pengalaman', 'Pengalaman'],
  ['proyek', 'Proyek'],
  ['skill', 'Skill'],
  ['kontak', 'Kontak'],
]
const pad = (n) => String(n).padStart(2, '0')

const CV = { href: '/cv-ega.pdf', name: 'CV-Ega-Adinda-Putra-Hambali.pdf' }
/* ---------- hook dan komponen kecil ---------- */
function useInView(ref, threshold = 0.4) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, threshold])
  return seen
}

/* kode batang dibuat dari teks (hiasan, selalu sama untuk teks yang sama) */
function Barcode({ seed = 'x', bars = 36 }) {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const rects = []
  let x = 0
  for (let i = 0; i < bars; i++) {
    h = (h * 1664525 + 1013904223) >>> 0
    const w = 1 + (h % 3)
    if (i % 2 === 0) rects.push(<rect key={i} x={x} y="0" width={w} height="20" />)
    x += w + 1
  }
  return <svg className="barcode" viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" aria-hidden="true">{rects}</svg>
}

/* pola titik yang membesar mengikuti kursor */
function DotGrid({ rows = 6, cols = 6 }) {
  const box = useRef(null)
  const onMove = (e) => {
    box.current.querySelectorAll('i').forEach((d) => {
      const b = d.getBoundingClientRect()
      const dist = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2))
      d.style.transform = `scale(${Math.max(0.4, 2.1 - dist / 60)})`
    })
  }
  const reset = () => box.current.querySelectorAll('i').forEach((d) => (d.style.transform = ''))
  return (
    <div ref={box} className="dots" style={{ '--c': cols }} onPointerMove={onMove} onPointerLeave={reset} aria-hidden="true">
      {Array.from({ length: rows * cols }, (_, k) => <i key={k} />)}
    </div>
  )
}

function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' })
      .format(new Date()).replace('.', ':')
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000)
    return () => clearInterval(id)
  }, [])
  return <span>WIB {t}</span>
}

function Roles({ roles }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [roles.length, i])
  return (
    <div className="roles">
      <div className="roles-win">
        <div className="roles-track" style={{ transform: `translateY(-${(100 / roles.length) * i}%)` }}>
          {roles.map((r) => <span key={r}>{r}</span>)}
        </div>
      </div>
      <div className="roles-dots">
        {roles.map((r, k) => <button key={r} aria-label={r} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
      </div>
    </div>
  )
}

function Section({ id, title, children }) {
  const ref = useRef(null)
  const seen = useInView(ref, 0.06)
  const idx = SECTIONS.findIndex(([s]) => s === id)
  return (
    <section id={id} ref={ref} className={seen ? 'sec in' : 'sec'}>
      <header className="sec-head">
        <span className="sec-num">{pad(idx)}</span>
        <h2 className="sec-title">{title}</h2>
      </header>
      {children}
    </section>
  )
}

/* ---------- navigasi ---------- */
function Nav({ active, theme, onTheme }) {
  return (
    <nav className="nav">
      <a href="#home" className="nav-logo" aria-label="Home">EH</a>
      <div className="nav-links">
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
        ))}
      </div>
      <div className="nav-tools">
        <span className="clock"><Clock /></span>
        <button className="theme-btn" onClick={onTheme} aria-label={theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'} title="Ganti tema">◐</button>
      </div>
    </nav>
  )
}

function SideIndex({ active }) {
  const i = Math.max(0, SECTIONS.findIndex(([id]) => id === active))
  return (
    <div className="side" aria-hidden="true">
      <b>{pad(i)}</b> / {pad(SECTIONS.length - 1)} — {SECTIONS[i][1].toUpperCase()}
    </div>
  )
}

/* mata Baymax: dua titik dan satu garis. Mengikuti kursor, berkedip, klik untuk tos tinju */
function Eyes() {
  const ref = useRef(null)
  const [o, setO] = useState({ x: 0, y: 0 })
  const [say, setSay] = useState('')
  useEffect(() => {
    const mv = (e) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260)
      setO({ x: (dx / d) * k * 6, y: (dy / d) * k * 6 })
    }
    window.addEventListener('pointermove', mv)
    return () => window.removeEventListener('pointermove', mv)
  }, [])
  const t = { translate: `${o.x}px ${o.y}px` }
  const hit = () => { setSay('Ba-la-la-la-la'); setTimeout(() => setSay(''), 1600) }
  return (
    <button ref={ref} className="eyes" onClick={hit} aria-label="Baymax: klik untuk tos tinju">
      <i style={t} /><b /><i style={t} />
      {say && <em className="bubble" role="status">{say}</em>}
    </button>
  )
}


/* ---------- hero ---------- */
function Hero() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    e.currentTarget.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--px', 0)
    e.currentTarget.style.setProperty('--py', 0)
  }
  return (
    <header id="home" className="hero">
      <div className="hero-copy">
        <p className="status-pill"><i className="live" /> Open to Discussion</p>
        <h1 className="hero-title">Ega Adinda<br />Putra Hambali</h1>
        <Roles roles={profile.roles} />
        <p className="hero-lead">
          {profile.summary || 'Halaman ini memuat Portofolio.'}
        </p>
        <div className="hero-cta">
          <a href="#proyek" className="btn">Lihat proyek <span aria-hidden="true">→</span></a>
          <a href={CV.href} download={CV.name} className="btn ghost">Unduh CV</a>
          <a href="#kontak" className="btn ghost">Hubungi saya</a>
        </div>
      </div>

      <div className="hv" onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="hv-photo cut">
          <img src={profile.photo} alt={profile.name} onError={(e) => (e.currentTarget.style.display = 'none')} />
        </div>
        <div className="tag tag-circle">
          <Eyes />
        </div>
        <div className="tag tag-label">
          <div className="tl-top" aria-hidden="true">↓</div>
          <div className="tl-body">
            <Barcode seed={profile.handle} />
            <strong>PORTOFOLIO<br /></strong>
            <small>EGA AP HAMBALI / 2026</small>
          </div>
        </div>
        <div className="tag tag-dots">
          <DotGrid />
          <small>PATTERN VERIFIED <span>[x]</span></small>
        </div>
        <div className="tag tag-pill"><i className="live" /> Informatics Engineering</div>
      </div>
    </header>
  )
}

/* ---------- tentang ---------- */
function About() {
  return (
    <Section id="tentang" title="Summary">
      <div className="sum">
        <p className="sum-text">{profile.about}</p>
        <figure className="sum-fig">
          <div className="sum-photo cut">
            <img src={profile.photoFormal || '/foto-wisuda.jpg'} alt={`Foto formal ${profile.name}`} onError={(e) => (e.currentTarget.style.display = 'none')} />
          </div>
          <figcaption><span></span><Barcode seed={profile.name} bars={22} /></figcaption>
        </figure>
      </div>
    </Section>
  )
}

/* ---------- pendidikan ---------- */
function EduCard({ e }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const year = e.year || e.period.split(/[–-]/).pop().trim()
  const level = e.level || (/^S\d/.test(e.major) ? e.major.slice(0, 2) : 'SMK')
  const [g, m] = e.gpa ? e.gpa.split('/').map((x) => parseFloat(x.replace(',', '.'))) : []
  const pct = g && m ? Math.min((g / m) * 100, 100) : 0
  return (
    <article className="edu nophoto" ref={ref}>
      <div className="edu-tab"><b>{level}</b><span>{e.period}</span></div>
      <div className="edu-main">
      <div className="edu-head">
        {e.logo && <img className="edu-logo" src={e.logo} alt="" onError={(ev) => (ev.currentTarget.style.display = 'none')} />}
        <div>
          <h3>{e.school}</h3>
          <p className="edu-major">{e.major}</p>
        </div>
      </div>
        <dl className="kv">
          <div><dt>Tahun</dt><dd>{e.period} · lulus {year}</dd></div>
          {e.gpa && (
            <div>
              <dt>IPK</dt>
              <dd>{e.gpa}<span className="gauge" aria-hidden="true"><i style={{ width: seen ? `${pct}%` : '0%' }} /></span></dd>
            </div>
          )}
        </dl>
        {e.thesis && (
          <div className="thesis"><span>SKRIPSI</span><p>{e.thesis}</p></div>
        )}
      </div>
    </article>
  )
}

function Education() {
  const list = Array.isArray(education) ? education : [education]
  return (
    <Section id="pendidikan" title="Pendidikan">
      <div className="edu-list">
        {list.map((e) => <EduCard key={e.school} e={e} />)}
      </div>
    </Section>
  )
}

/* ---------- galeri gambar (dipakai di pengalaman dan proyek) ---------- */
function Gallery({ images, global }) {
  const list = (images || []).map((x) => (typeof x === 'string' ? { src: x } : x))
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [bad, setBad] = useState({})
  const [active, setActive] = useState(false)
  const n = list.length

  useEffect(() => {
    if (!n || !(global || active || zoom)) return
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % n)
      if (e.key === 'Escape' && zoom) { e.stopImmediatePropagation(); setZoom(false) }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [n, zoom, active, global])

  if (!n) return null
  const cur = list[i]
  return (
    <div className="gallery" onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)} onFocus={() => setActive(true)} onBlur={() => setActive(false)}>
      <div className="g-main">
        <div className="g-frame">
          {bad[cur.src] && <p className="g-miss">Gambar belum ditemukan:<br />{cur.src}</p>}
          <img key={cur.src} src={cur.src} alt={cur.caption || `Gambar ${i + 1}`} title="Klik untuk memperbesar" decoding="async"
            style={bad[cur.src] ? { display: 'none' } : undefined}
            onClick={() => setZoom(true)}
            onLoad={() => bad[cur.src] && setBad((b) => ({ ...b, [cur.src]: false }))}
            onError={() => setBad((b) => ({ ...b, [cur.src]: true }))} />
          {n > 1 && (
            <>
              <button className="g-arrow l" aria-label="Gambar sebelumnya" onClick={() => setI((i - 1 + n) % n)}>‹</button>
              <button className="g-arrow r" aria-label="Gambar berikutnya" onClick={() => setI((i + 1) % n)}>›</button>
              <span className="g-count">{i + 1} / {n}</span>
            </>
          )}
        </div>
      </div>
      {cur.caption && <p className="g-cap">{cur.caption}</p>}
      {n > 1 && (
        <div className="g-thumbs">
          {list.map((x, k) => (
            <button key={x.src} className={k === i ? 'g-thumb on' : 'g-thumb'} aria-label={`Gambar ${k + 1}`} onClick={() => setI(k)}>
              <img src={x.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
      {zoom && !bad[cur.src] && createPortal(
        <div className="lightbox" onClick={() => setZoom(false)}>
          <img src={cur.src} alt={cur.caption || ''} />
        </div>,
        document.body,
      )}
    </div>
  )
}

/* ---------- pengalaman ---------- */
function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="pengalaman" title="Pengalaman">
      <ol className="exp">
        {experiences.map((e, i) => (
          <li key={e.role} className={open === i ? 'exp-row open' : 'exp-row'}>
            <button className="exp-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="code">E-{pad(i + 1)}</span>
              <span className="exp-period">{e.period}</span>
              <span className="exp-title"><strong>{e.role}</strong><small>{e.company}</small></span>
              <span className="plus" aria-hidden="true" />
            </button>
            <div className="exp-body">
              <div className="exp-inner">
                <div className={e.images?.length ? 'exp-cols has-img' : 'exp-cols'}>
                  <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {e.images?.length > 0 && <Gallery images={e.images} />}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ---------- proyek ---------- */
function Desc({ text }) {
  if (!text) return null
  const LABEL = /^([^:.]{2,28}):\s+(.*)$/
  const label = (str) => {
    const m = str.match(LABEL)
    return m ? <><strong>{m[1]}:</strong> {m[2]}</> : str
  }
  const blocks = []
  text.trim().split('\n').forEach((raw) => {
    const line = raw.trim()
    if (!line) return
    if (line.startsWith('## ')) blocks.push({ t: 'h', v: line.slice(3) })
    else if (/^[*-]\s/.test(line)) {
      const last = blocks[blocks.length - 1]
      if (last && last.t === 'ul') last.v.push(line.slice(2).trim())
      else blocks.push({ t: 'ul', v: [line.slice(2).trim()] })
    } else if (line.length <= 30 && !/[.:!?]$/.test(line)) blocks.push({ t: 'h', v: line })
    else blocks.push({ t: 'p', v: line })
  })
  return (
    <div className="desc">
      {blocks.map((b, i) =>
        b.t === 'h' ? <h4 key={i}>{b.v}</h4>
        : b.t === 'ul' ? <ul key={i}>{b.v.map((x, k) => <li key={k}>{label(x)}</li>)}</ul>
        : <p key={i}>{label(b.v)}</p>,
      )}
    </div>
  )
}

function Projects() {
  const [si, setSi] = useState(-1)
  const n = projects.length
  const sel = projects[si]

  useEffect(() => {
    if (si < 0) return
    const onKey = (e) => e.key === 'Escape' && setSi(-1)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [si])

  return (
    <Section id="proyek" title="Proyek">
      <div className="pgrid">
        {projects.map((p, i) => (
          <button key={p.title} className="pcard" onClick={() => setSi(i)}>
            <span className="pc-top"><b>P-{pad(i + 1)}</b><span>{[p.type, p.tag].filter(Boolean).join(' / ') || 'Proyek'}</span></span>
            <span className="pc-img">{p.images?.[0] && <img src={p.images[0]} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />}</span>
            <span className="pc-body">
              <strong>{p.title}</strong>
              <span className="pc-foot"><span>Lihat detail</span><span className="arr" aria-hidden="true">→</span></span>
            </span>
          </button>
        ))}
      </div>

      {sel && (
        <div className="modal-bg" onClick={() => setSi(-1)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={sel.title} onClick={(e) => e.stopPropagation()}>
            <div className="modal-bar">
              <span>PROJECT / P-{pad(si + 1)}</span>
              <span className="modal-nav">
                <button aria-label="Proyek sebelumnya" onClick={() => setSi((si - 1 + n) % n)}>←</button>
                <button aria-label="Proyek berikutnya" onClick={() => setSi((si + 1) % n)}>→</button>
                <button aria-label="Tutup" onClick={() => setSi(-1)}>×</button>
              </span>
            </div>
            <div className="modal-body">
              <p className="meta">{[sel.tag, sel.type].filter(Boolean).join(' · ')}</p>
              <h3>{sel.title}</h3>
              {sel.company && <p className="muted">{sel.company}</p>}
              <Gallery key={sel.title} images={sel.images} global />
              <Desc text={sel.desc} />
              {sel.features && (
                <>
                  <h4 className="sub">Project Description and Features</h4>
                  <ul className="feat">
                    {sel.features.map((f) => <li key={f.name}><b>{f.name}:</b> {f.text}</li>)}
                  </ul>
                </>
              )}
              {sel.impact && <div className="impact"><span></span><p>{sel.impact}</p></div>}
              {sel.tools?.length > 0 && <div className="chips">{sel.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>}
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}

/* ---------- skill ---------- */
function Skills() {
  const tabs = Object.keys(skills)
  const [tab, setTab] = useState(tabs[0])
  return (
    <Section id="skill" title="Skill dan Tools">
      <div className="stabs" role="tablist">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'stab on' : 'stab'} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="chips" key={tab}>
        {skills[tab].map((s, k) => {
          const it = typeof s === 'string' ? { name: s } : s
          const style = { animationDelay: `${k * 45}ms` }
          return it.icon ? (
            <span className="tile pop" style={style} key={it.name}>
              <span className="ic"><img src={it.icon} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} /></span>
              <span>{it.name}</span>
            </span>
          ) : (
            <span className="chip pill pop" style={style} key={it.name}>{it.name}</span>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- kontak (footer) ---------- */
function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    if (fd.get('website')) return // kolom jebakan untuk bot
    setStatus('sending'); setMsg('')
    try {
      const payload = { name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), message: fd.get('message') }
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.status === 404) throw new Error('Form baru aktif setelah website di-deploy ke Vercel (atau jalankan "vercel dev").')
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Pesan gagal dikirim.')
      setStatus('ok'); setMsg('Pesan terkirim. Terima kasih, saya akan segera membalas.')
      form.reset()
    } catch (err) {
      setStatus('error'); setMsg(err.message || 'Pesan gagal dikirim. Coba lagi atau hubungi lewat email.')
    }
  }

  return (
    <div className="ct-card">
      <p className="ct-card-top">FORMULIR KONTAK</p>
      <form className="ct-form" onSubmit={submit}>
        <label className="ct-field"><span>Nama</span><input name="name" required maxLength={100} autoComplete="name" /></label>
        <label className="ct-field"><span>Email</span><input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
        <label className="ct-field"><span>Telepon <small>(opsional)</small></span><input name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
        <label className="ct-field"><span>Pesan</span><textarea name="message" rows={4} required maxLength={5000} /></label>
        <input className="ct-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="ct-row">
          <button className="ct-send" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Mengirim...' : 'Kirim pesan'} <span aria-hidden="true">—</span>
          </button>
        </div>
        {msg && <p className={`ct-msg ${status}`} role="status">{msg}</p>}
      </form>
    </div>
  )
}

function Contact() {
  const [toast, setToast] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setToast('Email disalin') }
    catch { setToast('Salin manual: ' + profile.email) }
    setTimeout(() => setToast(''), 2200)
  }
  const rows = [
    ['EMAIL', profile.email, `mailto:${profile.email}`],
    ['WHATSAPP', profile.phone, profile.wa],
    ['LINKEDIN', profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), profile.linkedin],
    ['INSTAGRAM', profile.handle, profile.instagram],
  ]
  return (
    <footer id="kontak" className="ct" style={{ '--bg-img': `url(${profile.contactBg || '/kontak-bg.webp'})` }}>
      <div className="ct-inner">
        <div className="ct-head">
          <h2 className="ct-title">Hubungi saya</h2>
        </div>
        <div className="ct-form-wrap"><ContactForm /></div>
        <div className="ct-info">
          <dl className="ct-list">
            {rows.map(([label, text, href]) => (
              <div className="ct-item" key={label}>
                <dt>{label}</dt>
                <dd>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {text}<span aria-hidden="true"> ↗</span>
                  </a>
                </dd>
                {label === 'EMAIL' && <button className="ct-copy" onClick={copy} title="Salin alamat email">Salin</button>}
              </div>
            ))}
            <div className="ct-item">
              <dt>CV</dt>
              <dd><a href={CV.href} download={CV.name}>Unduh CV (PDF)<span aria-hidden="true"> ↓</span></a></dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="ct-bottom"><span>© 2026 {profile.name}</span><span>{profile.handle}</span></div>
      <div className={toast ? 'toast show' : 'toast'} role="status">{toast}</div>
    </footer>
  )
}

/* ---------- aplikasi ---------- */
export default function App() {
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* abaikan */ }
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    const onScroll = () => setProgress((root.scrollTop / (root.scrollHeight - root.clientHeight)) * 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(([id]) => io.observe(document.getElementById(id)))
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <div className="progress" style={{ width: progress + '%' }} />
      <Nav active={active} theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <SideIndex active={active} />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
