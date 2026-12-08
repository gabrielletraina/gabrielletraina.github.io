import { useEffect, useState } from 'react'
import { profile, about, beyond, caseStudies, research, experiences, categories, media } from './data.js'

const asset = (p) => (p ? (/^(https?:|data:)/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, '')) : '')
const isPlaceholderId = (id) => !id || id.startsWith('YOUTUBE_ID')

const paths = {
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 2v.5l8 5 8-5V7l-8 5-8-5z',
  linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.6h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4V9.75z',
  github: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.9.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
  arrow: 'M5 12h12.2l-4.6-4.6L14 6l7 7-7 7-1.4-1.4 4.6-4.6H5z',
  back: 'M19 11H6.8l4.6-4.6L10 5l-7 7 7 7 1.4-1.4L6.8 13H19z',
  play: 'M8 5v14l11-7z',
}
const Icon = ({ name, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={paths[name]} /></svg>
)

const useRoute = () => {
  const get = () => (location.hash.startsWith('#/case/') ? location.hash.slice(7) : null)
  const [id, setId] = useState(get)
  useEffect(() => {
    const on = () => { setId(get()); if (get()) window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return id
}

const Tag = ({ children }) => <span className="rounded-full border border-ink/20 px-3 py-1 text-xs font-medium text-slate2">{children}</span>
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <h2 className="font-display text-5xl md:text-6xl">{title}</h2>
    {intro && <p className="mt-4 max-w-xl text-lg text-slate2">{intro}</p>}
    <div className="mt-12">{children}</div>
  </section>
)
const Btn = ({ href, onClick, children, solid }) => (
  <a href={href} onClick={onClick} {...(href && href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${solid ? 'bg-ink text-paper hover:bg-cobalt' : 'border border-ink/30 hover:border-cobalt hover:text-cobalt'}`}>{children}</a>
)
const hues = { 'Social Media': 'from-[#C9D6F2] to-[#9FB4EA]', 'Video Production': 'from-[#14181F] to-[#2B3FD6]', Campaigns: 'from-[#DCE0D8] to-[#B4BDB0]', 'Graphic Design': 'from-[#EFD9D2] to-[#D9A99B]' }

function goTo(id) {
  const run = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  if (location.hash.startsWith('#/case/')) { location.hash = ''; setTimeout(run, 60) } else run()
}

const links = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Creative Portfolio', 'creative'], ['Contact', 'contact']]
function Nav() {
  const [open, setOpen] = useState(false)
  const click = (id) => (e) => { e.preventDefault(); setOpen(false); goTo(id) }
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" onClick={click('home')} className="font-display text-2xl">GT</a>
        <button className="rounded-full border border-ink/30 px-4 py-1.5 text-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-1 border-b border-ink/10 bg-paper px-6 py-4 md:static md:flex md:w-auto md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(([label, id]) => (
            <li key={id}><a href={`#${id}`} onClick={click(id)} className="block py-2 text-sm font-medium text-slate2 transition hover:text-cobalt md:py-0">{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Social() {
  const items = [['Email', 'mail', `mailto:${profile.email}`], ['LinkedIn', 'linkedin', profile.linkedin], ['GitHub', 'github', profile.github]]
  return (
    <ul className="flex gap-2">
      {items.map(([label, icon, href]) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} target={icon === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 transition hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"><Icon name={icon} /></a>
        </li>
      ))}
    </ul>
  )
}

function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 md:grid-cols-[1.25fr_1fr] md:pt-24">
      <div>
        <p className="hero-in text-sm font-medium text-cobalt">University of Utah, Information Systems</p>
        <h1 className="hero-in mt-4 font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.92]">{profile.name}</h1>
        <p className="hero-in mt-6 text-lg font-medium">{profile.headline}</p>
        <p className="hero-in mt-4 max-w-xl leading-relaxed text-slate2">{profile.bio}</p>
        <div className="hero-in mt-8 flex flex-wrap items-center gap-4">
          <Btn solid href="#projects" onClick={(e) => { e.preventDefault(); goTo('projects') }}>Explore My Work <Icon name="arrow" className="h-4 w-4" /></Btn>
          <Social />
        </div>
      </div>
      <figure className="hero-in mx-auto w-full max-w-sm">
        <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-mist ring-1 ring-ink/10">
          {profile.headshot ? (
            <img src={asset(profile.headshot)} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover object-[50%_30%]" fetchPriority="high" />
          ) : (
            <div className="flex h-full items-end justify-center bg-gradient-to-b from-mist to-[#C9D6F2] p-8 text-center text-sm text-slate2">Add your headshot in src/data.js</div>
          )}
        </div>
      </figure>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <h2 className="font-display text-5xl md:text-6xl">About</h2>
          <div className="mt-8 space-y-5 leading-relaxed text-paper/80">{about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
        <div className="md:pt-24">
          <h3 className="font-display text-3xl">What I care about</h3>
          <ul className="mt-6 divide-y divide-paper/15 border-y border-paper/15">
            {about.interests.map((i) => <li key={i} className="py-4 text-lg">{i}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Beyond() {
  return (
    <section id="beyond" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <h2 className="font-display text-5xl md:text-6xl">Beyond the Resume</h2>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {beyond.map((b) => (
          <li key={b.title} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 transition hover:shadow-xl">
            <div className="aspect-[4/5] overflow-hidden"><img src={asset(b.image)} alt={b.alt} loading="lazy" style={{ objectPosition: b.pos }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="p-6"><h3 className="font-display text-3xl">{b.title}</h3><p className="mt-2 leading-relaxed text-slate2">{b.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Projects() {
  return (
    <Section id="projects" title="Selected Work" intro="Product thinking, research, and marketing, organized by the kind of problem I was solving.">
      <h3 className="font-display text-3xl">Product Management &amp; Innovation</h3>
      <div className="mt-6 grid gap-6">
        {caseStudies.map((c) => (
          <article key={c.id} className="grid overflow-hidden rounded-3xl border border-ink/10 bg-white transition hover:shadow-xl md:grid-cols-2">
            <div className="relative min-h-64 bg-gradient-to-br from-[#14181F] to-[#2B3FD6]">
              {c.cover && <img src={asset(c.cover)} alt={c.coverAlt || `${c.title} cover`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
            </div>
            <div className="p-8">
              <div className="flex flex-wrap gap-2">{c.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              <h4 className="mt-5 font-display text-4xl">{c.title}</h4>
              <p className="mt-4 leading-relaxed text-slate2">{c.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{c.features.map((f) => <li key={f.name}><Tag>{f.name}</Tag></li>)}</ul>
              <div className="mt-6"><Btn solid href={`#/case/${c.id}`}>View Case Study <Icon name="arrow" className="h-4 w-4" /></Btn></div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-20 font-display text-3xl">Information Systems Research</h3>
      <article className="mt-6 rounded-3xl border border-ink/10 bg-white p-8 md:p-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-cobalt/10 px-4 py-1.5 text-sm font-semibold text-cobalt">{research.status}</p>
        <h4 className="mt-5 max-w-3xl font-display text-4xl md:text-5xl">{research.title}</h4>
        <p className="mt-2 max-w-3xl text-lg text-slate2">{research.subtitle}</p>
        <p className="mt-2 text-sm font-medium text-cobalt">{research.team} | {research.program}</p>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate2">{research.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">{research.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {research.findings.map((f) => <li key={f.label} className="rounded-2xl bg-paper p-6"><p className="font-display text-5xl text-cobalt">{f.stat}</p><p className="mt-2 font-semibold">{f.label}</p><p className="mt-1 text-sm leading-relaxed text-slate2">{f.detail}</p></li>)}
        </ul>
        <a href={asset(research.poster)} target="_blank" rel="noopener noreferrer" className="mt-8 block overflow-hidden rounded-2xl ring-1 ring-ink/10 transition hover:shadow-xl"><img src={asset(research.poster)} alt={research.posterAlt} loading="lazy" className="w-full" /></a>
        <p className="mt-2 text-sm text-slate2">Select the poster to view it full size.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div><h5 className="font-semibold">Research objectives</h5>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate2">{research.objectives.map((o) => <li key={o}>{o}</li>)}</ol></div>
          <div><h5 className="font-semibold">Methods</h5>
            <dl className="mt-3 space-y-2 text-sm text-slate2">{research.methods.map(([k, v]) => <div key={k}><dt className="inline font-medium text-ink">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl></div>
        </div>
        <p className="mt-8 border-l-2 border-cobalt pl-4 text-sm text-slate2"><span className="font-semibold text-ink">Limitations: </span>{research.limits}</p>
      </article>

      <h3 className="mt-20 font-display text-3xl">Digital Marketing &amp; Creative Work</h3>
      <div className="mt-8 space-y-20">{experiences.map((e) => <Experience key={e.id} exp={e} />)}</div>
    </Section>
  )
}

function Experience({ exp }) {
  const items = media.filter((m) => m.expId === exp.id)
  const videoGrid = exp.id === 'isa-journal'
  return (
    <div id={`exp-${exp.id}`}>
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h4 className="font-display text-3xl leading-tight">{exp.role}</h4>
          <p className="mt-1 font-medium text-cobalt">{exp.org}{exp.date && `, ${exp.date}`}</p>
          {exp.tags && <div className="mt-4 flex flex-wrap gap-2">{exp.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>}
        </div>
        <div className="space-y-4 text-slate2">
          <p className="leading-relaxed">{exp.blurb}</p>
          {exp.highlight && <p className="rounded-2xl bg-cobalt p-5 font-medium text-paper">{exp.highlight}</p>}
          {exp.bullets && <ul className="list-disc space-y-2 pl-5 text-sm">{exp.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          {exp.note && <p className="rounded-2xl border border-dashed border-ink/25 p-4 text-sm">{exp.note}</p>}
          {exp.connection && <p className="border-l-2 border-cobalt pl-4 text-sm">{exp.connection} <a className="font-medium text-cobalt underline" href="#exp-la-peer-advisor" onClick={(e) => { e.preventDefault(); document.getElementById('exp-la-peer-advisor')?.scrollIntoView({ behavior: 'smooth' }) }}>See the peer advisor work</a></p>}
          {exp.link && <a href={exp.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-cobalt underline">{exp.link.label}</a>}
        </div>
      </div>
      <div className={`mt-8 grid items-start gap-5 ${videoGrid ? 'md:grid-cols-3' : 'grid-cols-2 md:grid-cols-3'}`}>
        {items.map((m) => <MediaCard key={m.id} m={m} showRole={videoGrid} />)}
      </div>
    </div>
  )
}

function MediaCard({ m, showRole }) {
  const [playing, setPlaying] = useState(false)
  const yt = !isPlaceholderId(m.youtube) ? m.youtube : null
  const thumb = m.image ? asset(m.image) : yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null
  const Wrap = !yt && m.link ? 'a' : 'div'
  const wrapProps = Wrap === 'a' ? { href: m.link, target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <article className="group">
      <Wrap {...wrapProps} className={`relative block overflow-hidden rounded-2xl bg-gradient-to-br ${hues[m.category] || hues.Campaigns} ${m.ratio || 'aspect-square'}`}>
        {playing && yt ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`} title={m.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <>
            {thumb && <img src={thumb} alt={m.alt || `${m.title}, ${m.org}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
            {!thumb && m.link && <span className="absolute left-3 top-3 rounded-full bg-paper/80 px-3 py-1 text-xs font-medium">{m.platform || 'External link'}</span>}
            {yt && <button onClick={() => setPlaying(true)} aria-label={`Play ${m.title}`} className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-paper/90 text-ink transition group-hover:scale-110"><Icon name="play" className="h-6 w-6" /></span></button>}
            {!yt && !thumb && m.type?.match(/Reel|TikTok video|video/i) && <span className="absolute inset-0 grid place-items-center text-paper/90"><Icon name="play" className="h-10 w-10" /></span>}
          </>
        )}
      </Wrap>
      <h5 className="mt-3 font-semibold">{m.title}</h5>
      <p className="text-sm text-slate2">{m.type}, {m.org}</p>
      {m.desc && <p className="mt-1 text-sm text-slate2">{m.desc}</p>}
      {showRole && m.role && <p className="mt-1 text-sm"><span className="font-semibold">My role:</span> {m.role}</p>}
      {m.link && <a href={m.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-cobalt underline">{m.platform ? `View on ${m.platform}` : 'View full content'}</a>}
    </article>
  )
}

function Creative() {
  const [cat, setCat] = useState('All Work')
  const shown = cat === 'All Work' ? media : media.filter((m) => m.category === cat)
  return (
    <section id="creative" className="bg-mist/60">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <h2 className="font-display text-5xl md:text-6xl">Creative Portfolio</h2>
        <p className="mt-4 max-w-xl text-lg text-slate2">Browse content from every role in one place.</p>
        <div role="group" aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${cat === c ? 'border-ink bg-ink text-paper' : 'border-ink/25 hover:border-cobalt hover:text-cobalt'}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {shown.map((m) => <div key={m.id} className="mb-8 break-inside-avoid"><MediaCard m={m} /></div>)}
        </div>
        {shown.length === 0 && <p className="mt-10 text-slate2">Nothing in this category yet. Add items in src/data.js.</p>}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <h2 className="font-display text-[clamp(3.5rem,9vw,7rem)] leading-none">Let&rsquo;s Connect</h2>
      <p className="mt-6 max-w-xl text-lg text-slate2">I&rsquo;m interested in opportunities in product management, business analytics, marketing operations, and related roles.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <a href={`mailto:${profile.email}`} className="font-display text-3xl underline decoration-cobalt underline-offset-8 transition hover:text-cobalt">{profile.email}</a>
        <Social />
      </div>
      <footer className="mt-24 border-t border-ink/10 pt-6 text-sm text-slate2">&copy; {new Date().getFullYear()} {profile.name}</footer>
    </section>
  )
}

function CaseStudy({ id }) {
  const c = caseStudies.find((x) => x.id === id)
  if (!c) return <div className="mx-auto max-w-3xl px-6 py-32"><p>Case study not found.</p><a className="underline" href="#">Back to portfolio</a></div>
    return (
    <article className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <a href="#" onClick={(e) => { e.preventDefault(); location.hash = ''; setTimeout(() => goTo('projects'), 60) }} className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt"><Icon name="back" className="h-4 w-4" /> Back to projects</a>
      <div className="mt-8 flex flex-wrap gap-2">{c.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <h1 className="mt-5 font-display text-5xl leading-tight md:text-7xl">{c.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate2">{c.summary}</p>
      {c.cover && <img src={asset(c.cover)} alt={c.coverAlt} className="mt-8 w-full rounded-3xl ring-1 ring-ink/10" />}
      {c.overview && <section className="mt-10"><h2 className="font-display text-3xl">Project overview</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate2">{c.overview}</p></section>}
      <div className="mt-6 flex flex-wrap gap-3">{c.presentationUrl && <Btn href={c.presentationUrl}>View presentation (PDF)</Btn>}{c.demoUrl ? <Btn solid href={c.demoUrl}>Explore the live Figma prototype</Btn>  : null}</div>

      {c.presentationNote && <p className="mt-4 max-w-2xl text-sm text-slate2">{c.presentationNote}</p>}
      <h2 className="mt-16 font-display text-3xl">Product features</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {c.features.map((f) => <li key={f.name} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h3 className="font-semibold">{f.name}</h3><p className="mt-1 text-sm text-slate2">{f.desc}</p></li>)}
      </ul>

      {c.screenshots.length > 0 && (<><h2 className="mt-16 font-display text-3xl">Screenshots</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {c.screenshots.map((x) => <img key={x.src} src={asset(x.src)} alt={x.alt} loading="lazy" className="rounded-2xl ring-1 ring-ink/10" />)}
      </div></>)}

      <div className="mt-16 space-y-10">
        {c.sections.map(([h, t]) => <section key={h}><h2 className="font-display text-3xl">{h}</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate2">{t}</p></section>)}
        <section><h2 className="font-display text-3xl">Tools and skills</h2>
          <div className="mt-3 flex flex-wrap gap-2">{[...c.tools, ...(c.skills || [])].map((t) => <Tag key={t}>{t}</Tag>)}</div>
        </section>
      </div>
    </article>
  )
}

export default function App() {
  const caseId = useRoute()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-paper focus:p-3">Skip to content</a>
      <Nav />
      <main id="main">{caseId ? <CaseStudy id={caseId} /> : (<><Hero /><About /><Beyond /><Projects /><Creative /><Contact /></>)}</main>
    </>
  )
}
