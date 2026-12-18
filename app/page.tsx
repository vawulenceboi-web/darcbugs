'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  ChevronRight,
  Cpu,
  FlaskConical,
  Mail,
  Menu,
  Plane,
  PersonStanding,
  Rocket,
  Search,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react'

const domains = [
  {
    id: 'robotics',
    title: 'Robotics',
    tagline: 'Embodied intelligence',
    icon: Bot,
    description:
      'Manipulation, locomotion and perception systems engineered to work safely alongside people in the real world.',
    points: ['Dexterous manipulation', 'Sensor fusion', 'Real-time control'],
  },
  {
    id: 'autonomy',
    title: 'Autonomous systems',
    tagline: 'Machines with agency',
    icon: Cpu,
    description:
      'Decision-making stacks that let machines plan, adapt and act on their own — with humans firmly in the loop.',
    points: ['Planning & navigation', 'Edge inference', 'Fail-safe design'],
  },
  {
    id: 'humanoid',
    title: 'Humanoid technology',
    tagline: 'The human interface',
    icon: PersonStanding,
    description:
      'Human-shaped machines built for human-shaped spaces: balance, gesture and natural interaction from the ground up.',
    points: ['Whole-body balance', 'Social interaction', 'Motion capture'],
  },
  {
    id: 'aerial',
    title: 'Aerial systems',
    tagline: 'Beyond the horizon',
    icon: Plane,
    description:
      'Airborne platforms for sensing, mapping and delivery, designed for reliability in unpredictable conditions.',
    points: ['Flight autonomy', 'Aerial mapping', 'Swarm coordination'],
  },
]

const prototypes = [
  {
    name: 'DB-NADIA',
    role: 'Social integration',
    image: '/robot-nadia.png',
    status: 'In development',
    summary: 'A humanoid platform studying balance, gesture and natural, human-scale interaction.',
    specs: ['Full-body humanoid', 'Expressive head unit', 'Human-safe actuation'],
  },
  {
    name: 'DB-ALEX',
    role: 'Field operations',
    image: '/robot-alex.png',
    status: 'Field testing',
    summary: 'A rugged humanoid frame built to perceive, navigate and work in demanding environments.',
    specs: ['Reinforced chassis', 'Multi-sensor perception', 'Outdoor mobility'],
  },
]

const steps = [
  { icon: Brain, title: 'Research', text: 'Start from first principles and the hardest open questions.' },
  { icon: FlaskConical, title: 'Prototype', text: 'Turn ideas into working hardware and software, fast.' },
  { icon: Wrench, title: 'Test', text: 'Validate in the lab and the field until it is boringly reliable.' },
  { icon: Rocket, title: 'Deploy', text: 'Ship systems that people can trust and build on.' },
]

const chips = [
  { label: 'Research domains', href: '#domains' },
  { label: 'Prototypes', href: '#prototypes' },
  { label: 'Our approach', href: '#approach' },
  { label: 'Robotics', href: '#domains', domain: 0 },
  { label: 'Autonomy', href: '#domains', domain: 1 },
  { label: 'Humanoids', href: '#domains', domain: 2 },
  { label: 'Aerial', href: '#domains', domain: 3 },
  { label: 'Partner with us', href: '#contact' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(0)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const visibleDomains = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return domains.map((d, i) => ({ ...d, index: i }))
    return domains
      .map((d, i) => ({ ...d, index: i }))
      .filter((d) => [d.title, d.tagline, d.description, ...d.points].join(' ').toLowerCase().includes(q))
  }, [query])

  const current = domains[active]
  const CurrentIcon = current.icon

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (visibleDomains.length) setActive(visibleDomains[0].index)
    document.getElementById('domains')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="site" id="top">
      <div className="promo-bar">
        <span>Now opening research partnerships for 2027.</span>
        <a href="#contact">
          Learn more <ChevronRight size={14} />
        </a>
      </div>

      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header-inner">
          <a className="logo" href="#top" aria-label="DarcBugs home">
            <img src="/darcbugs-logo-clean.png" alt="DarcBugs" />
          </a>

          <nav className="nav" aria-label="Main">
            <a href="#domains">What we build</a>
            <a href="#prototypes">Prototypes</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </nav>

          <form className="search" role="search" onSubmit={onSearch}>
            <input
              type="search"
              placeholder="What are you looking for?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search research domains"
            />
            <button type="submit" aria-label="Search">
              <Search size={18} />
            </button>
          </form>

          <a className="btn btn--dark header-cta" href="#contact">
            Get in touch
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="chip-row" aria-label="Quick links">
          {chips.map((chip) => (
            <a
              key={chip.label}
              href={chip.href}
              className="chip"
              onClick={() => chip.domain !== undefined && setActive(chip.domain)}
            >
              {chip.label}
            </a>
          ))}
        </div>
      </header>

      <div className={`drawer ${menuOpen ? 'drawer--open' : ''}`} aria-hidden={!menuOpen}>
        {[
          ['What we build', '#domains'],
          ['Prototypes', '#prototypes'],
          ['Approach', '#approach'],
          ['Contact', '#contact'],
        ].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label} <ChevronRight size={20} />
          </a>
        ))}
        <a className="btn btn--dark btn--block" href="mailto:hello@darcbugs.com" onClick={() => setMenuOpen(false)}>
          hello@darcbugs.com
        </a>
      </div>

      <div className="container">
        {/* HERO */}
        <section className="hero">
          <div className="hero-copy">
            <span className="badge">Independent R&amp;D lab · Est. 2026</span>
            <h1>Building what comes next.</h1>
            <p>
              We research, prototype and deploy intelligent machines — robotics, autonomy, humanoids and aerial systems — for a
              world that hasn&apos;t arrived yet.
            </p>
            <div className="hero-actions">
              <a className="btn btn--light" href="#domains">
                Explore our work
              </a>
              <a className="btn btn--ghost-light" href="#contact">
                Start a conversation <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-ring" aria-hidden="true" />
            <img src="/robot-alex.png" alt="DB-ALEX humanoid prototype" />
            <div className="hero-tag">
              <strong>DB-ALEX</strong>
              <span>Field operations prototype</span>
            </div>
          </div>
        </section>

        {/* DOMAIN CIRCLES */}
        <section className="section" id="domains">
          <div className="section-head">
            <h2>Explore by research domain</h2>
            {query && (
              <button className="link-btn" onClick={() => setQuery('')}>
                Clear search “{query}”
              </button>
            )}
          </div>

          {visibleDomains.length ? (
            <div className="circles">
              {visibleDomains.map((d) => {
                const Icon = d.icon
                return (
                  <button
                    key={d.id}
                    className={`circle ${active === d.index ? 'circle--active' : ''}`}
                    onClick={() => setActive(d.index)}
                    aria-pressed={active === d.index}
                  >
                    <span className="circle-icon">
                      <Icon size={44} strokeWidth={1.4} />
                    </span>
                    <span className="circle-label">{d.title}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="empty">No domains match “{query}”. Try “robotics”, “flight” or “balance”.</p>
          )}

          <div className="domain-panel" key={current.id}>
            <div className="domain-panel-icon">
              <CurrentIcon size={56} strokeWidth={1.25} />
            </div>
            <div className="domain-panel-body">
              <span className="eyebrow">
                {String(active + 1).padStart(2, '0')} · {current.tagline}
              </span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <ul>
                {current.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <a className="btn btn--dark" href="#contact">
              Partner on {current.title.toLowerCase()} <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* PROMO TILES */}
        <section className="tiles">
          <a className="tile tile--dark" href="#prototypes">
            <span className="eyebrow">Featured</span>
            <h3>Machines in motion.</h3>
            <p>Meet the humanoid prototypes coming out of our lab.</p>
            <span className="tile-link">
              See prototypes <ArrowRight size={16} />
            </span>
          </a>
          <a className="tile" href="#approach">
            <span className="eyebrow">How we work</span>
            <h3>From first principles to the field.</h3>
            <p>A four-step process built for moving through uncertainty with intent.</p>
            <span className="tile-link">
              Our approach <ArrowRight size={16} />
            </span>
          </a>
          <a className="tile" href="#contact">
            <span className="eyebrow">Collaborate</span>
            <h3>Have a difficult problem?</h3>
            <p>We partner with teams who want to build what doesn&apos;t exist yet.</p>
            <span className="tile-link">
              Let&apos;s talk <ArrowRight size={16} />
            </span>
          </a>
        </section>

        {/* PROTOTYPES */}
        <section className="section" id="prototypes">
          <div className="section-head">
            <h2>Featured prototypes</h2>
            <a className="link-btn" href="#contact">
              Request a demo <ChevronRight size={16} />
            </a>
          </div>
          <div className="cards">
            {prototypes.map((p) => (
              <article className="card" key={p.name}>
                <div className="card-media">
                  <span className="card-status">{p.status}</span>
                  <img src={p.image} alt={`${p.name} humanoid robot`} />
                </div>
                <div className="card-body">
                  <span className="eyebrow">{p.role}</span>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <ul className="specs">
                    {p.specs.map((s) => (
                      <li key={s}>
                        <ShieldCheck size={16} /> {s}
                      </li>
                    ))}
                  </ul>
                  <a className="btn btn--dark btn--block" href="#contact">
                    Ask about {p.name}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* APPROACH */}
        <section className="section" id="approach">
          <div className="section-head">
            <h2>Our approach</h2>
          </div>
          <div className="steps">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <div className="step" key={s.title}>
                  <div className="step-top">
                    <span className="step-num">{i + 1}</span>
                    <Icon size={26} strokeWidth={1.5} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* STATEMENT BAND */}
      <section className="band">
        <div className="container band-inner">
          <p className="band-quote">
            We work at the edge of the possible — where curiosity becomes capability.
          </p>
          <div className="stats">
            <div>
              <strong>4</strong>
              <span>Research domains</span>
            </div>
            <div>
              <strong>2</strong>
              <span>Humanoid prototypes</span>
            </div>
            <div>
              <strong>2026</strong>
              <span>Founded</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Independent</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <div className="container">
        <section className="contact" id="contact">
          <div>
            <span className="eyebrow">Contact</span>
            <h2>Let&apos;s find the signal.</h2>
            <p>Tell us about the problem you&apos;re trying to solve. We read every message.</p>
          </div>
          <div className="contact-actions">
            <a className="btn btn--dark btn--lg" href="mailto:hello@darcbugs.com">
              <Mail size={18} /> hello@darcbugs.com
            </a>
          </div>
        </section>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/darcbugs-logo-clean.png" alt="DarcBugs" />
              <p>An independent innovation lab building the technologies that will define the next century of human experience.</p>
            </div>
            <div>
              <h4>Research</h4>
              {domains.map((d, i) => (
                <a key={d.id} href="#domains" onClick={() => setActive(i)}>
                  {d.title}
                </a>
              ))}
            </div>
            <div>
              <h4>Company</h4>
              <a href="#approach">Approach</a>
              <a href="#prototypes">Prototypes</a>
              <a href="#contact">Partnerships</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="mailto:hello@darcbugs.com">hello@darcbugs.com</a>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 DarcBugs Innovation Lab</span>
            <span>Robotics · AI · Autonomy</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
