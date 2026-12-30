import { useEffect, useRef, useState } from 'react'
import { profile as me, jobs, skills, education, stats } from './data.js'
import { projects, extra } from './projects.js'

const COLORS = ['#0f7a5f,#063a30', '#7a1f2b,#2a070c', '#d9772b,#6b2c08', '#1c6e9c,#072638', '#5638c9,#1a0f4d', '#a33a78,#3b0c2a']
const bg = i => `linear-gradient(135deg,${COLORS[i % COLORS.length]})`
const clamp = n => Math.min(1, Math.max(0, n))
// public/media/<name> daalo to dikhega, warna design hi rahega
const Img = ({ name }) => <img src={`media/${name}`} alt="" onError={e => (e.target.style.display = 'none')} />

// video badalni ho to public/media mein isi naam se apni file rakho
function Vid({ id, name }) {
  const ref = useRef()
  useEffect(() => {
    const v = ref.current; v.muted = true
    const o = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()))
    o.observe(v); return () => o.disconnect()
  }, [])
  return <div className="vbox"><span>{name}<small>media/{id}.mp4</small></span>
    <video ref={ref} src={`media/${id}.mp4`} muted loop playsInline preload="metadata" onError={e => (e.target.style.display = 'none')} /></div>
}
const REELS = ['customer', 'streakeye', 'vendor', 'crm', 'delivery', 'portal', 'admin']

function useScroll(fn) {
  useEffect(() => {
    addEventListener('scroll', fn, { passive: true }); addEventListener('resize', fn); fn()
    return () => { removeEventListener('scroll', fn); removeEventListener('resize', fn) }
  })
}

function Hero() {
  const row = useRef()
  useEffect(() => {
    let frame
    const tick = time => {
      const cards = [...row.current.children], W = innerWidth, gap = cards[0].offsetWidth * 1.12, total = gap * cards.length
      cards.forEach((c, i) => {
        const x = ((i * gap + time * .045) % total) - total / 2, n = x / (W / 2)
        c.style.transform = `translate3d(${x}px,0,${n * n * 230}px) rotateY(${-n * 40}deg)`
        c.style.filter = `brightness(${1 - Math.min(.45, Math.abs(n) * .3)})`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  const move = e => { row.current.style.rotate = `x ${(.5 - e.clientY / innerHeight) * 8}deg` }
  return <section id="hero" onPointerMove={move}>
    <div className="wall"><div ref={row}>
      {REELS.map(id => <div key={id} className="reel"><Vid id={id} name={id} /></div>)}
    </div></div>
    <div id="me"><img src="media/photo.png" alt="Avinash Singh" /></div>
    <div id="title"><p>Hi, I’m {me.name.join(' ')}</p><h1>Flutter &amp;<br />AI Developer</h1><a className="btn" href="#work">See my work</a></div>
  </section>
}

// 1) headline  2) page peeche jakar arch banta hai, 4 stats  3) gate khulta hai, summary nikalti hai
function Gate() {
  const sec = useRef(), [s, set] = useState({ t: 0, e: 0 })
  useScroll(() => {
    const r = sec.current.getBoundingClientRect()
    set({ t: clamp(-r.top / (r.height - innerHeight)), e: clamp((innerHeight - r.top) / innerHeight) })
  })
  const back = clamp((s.t - .12) / .28), open = clamp((s.t - .55) / .18), close = clamp((s.t - .86) / .12), shown = open * (1 - close), k = back * (1 - shown)
  const side = innerWidth < 760 ? 22 : 36, round = innerWidth < 760 ? 28 : 14
  return <section id="gate" ref={sec}><div className="pin">
    <div className="facts" style={{ opacity: clamp(back * 2 - 1) * (1 - open * 2) }}>
      {stats.map(([n, l, about], i) => <div key={l} className={`fact f${i}`} style={{ translate: `${(i % 2 ? 1 : -1) * (1 - back) * 200}px 0` }}>
        <b>{n}</b><span>{l}</span><p>{about}</p>
        <svg viewBox="0 0 120 60"><path d="M0 8H55L112 52" pathLength="1" style={{ strokeDashoffset: 1 - clamp(back * 2 - 1) }} /><circle cx="112" cy="52" r="4" /></svg>
      </div>)}
      <small>Scroll to open the gate</small>
    </div>
    <div className="door" style={{ opacity: 1 - close * .7, clipPath: `inset(${k * 13}% ${k * side}% ${k * 14}% ${k * side}% round ${k * round}vw ${k * round}vw ${k * 8}px ${k * 8}px)` }}>
      <p className="head" style={{ transform: `scale(${1 - k * (side === 22 ? .55 : .7)})`, opacity: 1 - open * 2 }}>
        {'Code that moves real orders to real doorsteps.'.split(' ').map((w, i) => <span key={i}><span className={s.e > .3 + i * .07 ? 'w on' : 'w'}>{w}</span> </span>)}</p>
      <div className="summary" style={{ opacity: clamp(shown * 2 - 1), transform: `translateY(${(1 - shown) * 40}vh) scale(${.6 + .4 * shown})`, pointerEvents: shown > .9 ? 'auto' : 'none' }}>
        <img className="face" src="media/photo.png" alt="Avinash Singh" />
        <div>
        <h2>My summary</h2>
        <p>Mobile app developer with 3+ years in Flutter, Dart, Kotlin and Java, with Android apps published on Google Play.</p>
        <p>I built GoGeneric, a healthcare commerce and delivery platform: customer, vendor and delivery apps, web apps, an admin panel and one Laravel backend.</p>
        <p>Razorpay and PayPal, Google Maps live tracking, Firebase, JWT, WebSocket and AI bill scanning. Now expanding into iOS with SwiftUI.</p>
        </div>
      </div>
    </div>
  </div></section>
}

function Rise({ children, className = '' }) {
  const ref = useRef()
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current.classList.add('in'); o.disconnect() } }, { threshold: .1 })
    o.observe(ref.current); return () => o.disconnect()
  }, [])
  return <div ref={ref} className={`rise ${className}`}>{children}</div>
}

const STEPS = ['Requirement analysis', 'UI/UX implementation', 'Flutter development', 'Backend API integration', 'Testing and optimisation', 'Deployment']

function Details() {
  return <section id="details">
    <h2>Everything I’ve built</h2>
    <div className="cases">{projects.map((p, i) => { const x = extra[p[0]] || {}; return <Rise key={p[0]} className="case">
      <header style={{ background: bg(i) }}><Vid id={p[0]} name={p[2]} /></header>
      <h3>{p[2]}</h3>
      <p>{p[3]}</p>
      {p[4].length > 0 && <ul>{p[4].map(f => <li key={f}>{f}</li>)}</ul>}
      {x.challenge && <p><b>Challenge: </b>{x.challenge}</p>}
      {x.how && <p><b>How: </b>{x.how}</p>}
      {p[5] && <small>{p[5]}</small>}
      {p[6] && <a className="btn" href={p[6]} target="_blank" rel="noreferrer">Open website</a>}
    </Rise> })}</div>
    <h2>How I work</h2>
    <ol className="steps">{STEPS.map(t => <li key={t}>{t}</li>)}</ol>
  </section>
}

function Reveal({ id, text, className, children }) {
  const ref = useRef()
  useScroll(() => {
    const top = ref.current.getBoundingClientRect().top
    ref.current.querySelectorAll('.w').forEach((w, i) => w.classList.toggle('on', top < innerHeight * .75 - i * innerHeight * .035))
  })
  const words = <p ref={ref} className={className}>{text.split(' ').map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}</p>
  return <section id={id}>{children ? children(words) : words}</section>
}

function Work() {
  const sec = useRef(), [a, setA] = useState(0), [w, setW] = useState(innerWidth)
  const step = 360 / projects.length, R = Math.max(w * .75, 520), active = Math.round(a / step)
  useScroll(() => {
    const r = sec.current.getBoundingClientRect()
    setA(clamp(-r.top / (r.height - innerHeight)) * step * (projects.length - 1)); setW(innerWidth)
  })
  const p = projects[active]
  const show = sec.current ? clamp(1 - sec.current.getBoundingClientRect().top / (innerHeight * .5)) : 0
  return <section id="work" ref={sec} style={{ height: `${projects.length * 70}vh`, opacity: show, pointerEvents: show ? 'auto' : 'none' }}><div className="pin">
    <div id="ring" style={{ transform: `translateZ(${-R}px) rotateY(${-a}deg)` }}>
      {projects.map((x, i) => <div key={x[0]} className="card" style={{ background: bg(i), transform: `rotateY(${i * step}deg) translateZ(${R}px)` }}>
        <Vid id={x[0]} name={x[2]} />
      </div>)}
    </div>
    <div id="info"><h3>{p[2]}</h3><p>{p[3]} {p[5]}</p></div>
  </div></section>
}

function Spotlight({ id, title, i }) {
  const p = projects.find(x => x[0] === id)
  return <section className="spot">
    <div><h2>{title}</h2><p>{p[3]}</p><ul>{p[4].map(f => <li key={f}>{f}</li>)}</ul>
      <a className="btn" href={p[6] || '#talk'} target={p[6] ? '_blank' : undefined} rel="noreferrer">{p[6] ? 'Visit website' : 'Ask me about it'}</a></div>
    <div className="shot" style={{ animationDelay: `-${i}s` }}><Vid id={id} name={p[2]} /></div>
  </section>
}

function Stack() {
  const box = useRef()
  useEffect(() => {
    const el = box.current, list = Object.values(skills).flat(), small = innerWidth < 760
    let frame, live = false
    const balls = list.map((name, i) => {
      const r = (small ? 25 : 38) + (i % 3) * (small ? 4 : 9), node = document.createElement('div')
      const b = { node, r, x: r + Math.random() * (el.clientWidth - 2 * r), y: -Math.random() * 500, vx: Math.random() * 4 - 2, vy: 0 }
      node.className = 'ball'; node.textContent = name.replace(' (learning)', '')
      node.style.cssText = `width:${2 * r}px;height:${2 * r}px;font-size:${small ? 9 : 12}px;background:${['#141c4a', '#a9ccf5', '#a9ccf5'][i % 3]};color:${i % 3 ? '#070a1c' : '#fff'}`
      node.onpointerdown = e => { node.setPointerCapture(e.pointerId); b.drag = [e.clientX, e.clientY]; b.vx = b.vy = 0 }
      node.onpointermove = e => { if (!b.drag) return; b.vx = e.clientX - b.drag[0]; b.vy = e.clientY - b.drag[1]; b.x += b.vx; b.y += b.vy; b.drag = [e.clientX, e.clientY] }
      node.onpointerup = node.onpointercancel = () => (b.drag = null)
      el.append(node); return b
    })
    const tick = () => {
      const W = el.clientWidth, H = el.clientHeight
      for (const b of balls) {
        if (live && !b.drag) { b.vy += .35; b.x += b.vx; b.y += b.vy; b.vx *= .99 }
        if (b.x < b.r) { b.x = b.r; b.vx *= -.7 }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -.7 }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -.5 }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const p = balls[i], q = balls[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, o = p.r + q.r - d
        if (o > 0) { const x = dx / d * o / 2, y = dy / d * o / 2; p.x -= x; p.y -= y; q.x += x; q.y += y; p.vx -= x * .15; p.vy -= y * .15; q.vx += x * .15; q.vy += y * .15 }
      }
      for (const b of balls) b.node.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`
      frame = requestAnimationFrame(tick)
    }
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) live = true }, { threshold: .4 })
    seen.observe(el); tick()
    return () => { cancelAnimationFrame(frame); seen.disconnect(); balls.forEach(b => b.node.remove()) }
  }, [])
  return <section id="stack" ref={box}><h2>The stack, <i>in your hands.</i></h2><p>Grab a ball and throw it.</p></section>
}

function Journey() {
  const list = useRef(), [on, set] = useState(0)
  const items = [...[...jobs].reverse().map(j => [j[0], `${j[1]}, ${j[2]}. ${j[3]}`, j[2].slice(4, 8)]), ...education.slice(0, 1).map(e => [e[0], `${e[1]}, ${e[2]}`, '2025'])]
  useScroll(() => { let n = 0; [...list.current.children].forEach((c, i) => { if (c.getBoundingClientRect().top < innerHeight * .65) n = i }); set(n) })
  return <section id="path">
    <div id="dial"><div id="hand" style={{ rotate: `${on * 90}deg` }} /><span>{items[on][2]}</span></div>
    <div><h2>Education and <i>experience</i></h2><div ref={list}>{items.map((x, i) => <div key={x[0]} className={i === on ? 'job on' : 'job'}><h3>{x[0]}</h3>{x[1]}</div>)}</div></div>
  </section>
}

// rassi khicho: jitna zyada khichoge utna tez neeche; halka tap = ek screen neeche
function Rope() {
  const [pull, set] = useState(0), d = useRef({ start: null, pull: 0, frame: 0 })
  const run = () => {
    if (d.current.pull > 12) scrollBy({ top: d.current.pull * .09, behavior: 'instant' })
    d.current.frame = requestAnimationFrame(run)
  }
  const down = e => { e.currentTarget.setPointerCapture(e.pointerId); d.current.start = e.clientY; d.current.frame = requestAnimationFrame(run) }
  const move = e => { if (d.current.start === null) return; d.current.pull = Math.min(220, Math.max(0, e.clientY - d.current.start)); set(d.current.pull) }
  const up = e => {
    if (d.current.start === null) return
    cancelAnimationFrame(d.current.frame)
    if (e.type === 'pointerup' && d.current.pull <= 12) scrollBy({ top: innerHeight * .8, behavior: 'smooth' })
    d.current.start = null; d.current.pull = 0; set(0)
  }
  useEffect(() => () => cancelAnimationFrame(d.current.frame), [])
  return <button className={pull ? 'rope held' : 'rope'} aria-label="Rassi khicho, page neeche jayega" style={{ height: 190 + pull }}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
    onClick={e => e.detail === 0 && scrollBy({ top: innerHeight * .8, behavior: 'smooth' })}>
    <i />
    <svg viewBox="0 0 70 80" width="62" aria-hidden="true">
      <rect x="28" y="0" width="14" height="16" rx="4" fill="#b9bec8" />
      <path d="M35 14 L8 62 M35 14 L62 62" stroke="#9aa0aa" strokeWidth="6" strokeLinecap="round" />
      <rect x="2" y="55" width="66" height="18" rx="9" fill="#08080a" stroke="#6d717b" strokeWidth="2" />
      <path d="M18 57v14M26 57v14M34 57v14M42 57v14M50 57v14" stroke="#34343a" strokeWidth="3" />
    </svg><small>Pull</small></button>
}

export default function App() {
  return <>
    <nav><b>{me.name[0]}.</b><div>{[['work', 'Work'], ['stack', 'Stack'], ['about', 'About'], ['path', 'Journey'], ['talk', 'Contact']].map(([h, t]) => <a key={h} href={`#${h}`}>{t}</a>)}</div></nav>
    <Rope />
    <Hero />
    <Gate />
    <Work />
    <Stack />
    <Details />
    <Reveal id="about" className="say2" text="I’m Avinash, a mobile app developer turning ideas into useful products, from the database to the last pixel.">
      {words => <><div className="photo"><Img name="photo.png" /></div><div>{words}<p>{me.intro}</p></div></>}
    </Reveal>
    <Spotlight id="portal" title="Vendor Web Portal" i={0} />
    <Spotlight id="streakeye" title="StreakEye" i={1} />
    <Spotlight id="crm" title="Med CRM" i={3} />
    <Spotlight id="website" title="GoGeneric" i={2} />
    <Journey />
    <section id="talk"><h2>Have an idea?<br /><i>Let’s build it calmly.</i></h2>
      <div><a className="btn" href={`mailto:${me.email}`}>Email me</a><a className="btn" href={me.linkedin}>LinkedIn</a><a className="btn" href={me.github}>GitHub</a><a className="btn" href="resume.pdf" download>Download resume</a></div>
      <p>{me.phone}</p></section>
  </>
}
