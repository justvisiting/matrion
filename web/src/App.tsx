import { CONTACT_EMAIL } from './config'

const NAV = [
  { href: '#products', label: 'Products' },
  { href: '#principles', label: 'How we work' },
  { href: '#contact', label: 'Contact' },
]

const PRODUCTS = [
  {
    code: '01',
    name: 'Nivida AI',
    tagline: 'AI-driven procurement for tenders',
    body: 'From drafting the tender to evaluating the bids, with every answer showing the exact clause it came from.',
  },
  {
    code: '02',
    name: 'AI Research',
    tagline: 'Next-gen AI-powered research',
    body: 'Generative AI for research: search, discovery and conversation over the literature and your own documents.',
  },
  {
    code: '03',
    name: 'Sutradhar',
    tagline: 'AI-assisted SDLC management',
    body: 'Requirements, traceability, tests, code analysis and legacy knowledge in one platform, with human review and a full audit trail.',
  },
]

const PRINCIPLES = [
  {
    title: 'Every answer shows its source',
    body: 'AI output is only useful if someone can check it. Our products tie each answer to the clause, passage or requirement it came from.',
  },
  {
    title: 'People make the decisions',
    body: 'Our systems draft, check and flag. The decisions stay with the officers, researchers and engineers who are accountable for them.',
  },
  {
    title: 'Hard problems on purpose',
    body: 'We choose problems where the stakes are high and the payoff is structural: procurement that stands up to audit, research at the speed of thought, and software delivery that is traceable end to end.',
  },
]

export default function App() {
  return (
    <>
      <header className="hero" role="banner">
        <nav className="topnav" aria-label="Primary">
          <a className="brand" href="#top" aria-label="Matrion home">
            <span>Matrion</span>
          </a>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hero-body" id="top">
          <p className="eyebrow">Matrion · Deep tech</p>
          <h1>
            Deep tech for <em>AI you can verify.</em>
          </h1>
          <p className="lede">
            Matrion builds AI for work that has to stand up to scrutiny. Three products: <strong>Nivida AI</strong>,{' '}
            <strong>AI Research</strong> and <strong>Sutradhar</strong>.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#products">
              See our products
            </a>
            <a className="btn btn-ghost" href="#contact">
              Work with us
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="products" className="section" aria-labelledby="products-label">
          <p className="section-label" id="products-label">
            Products
          </p>
          <h2 className="section-title">Three products, one discipline: hard problems, done properly.</h2>
          <ul className="card-grid product-grid">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="card product-card">
                <span className="approach-code">Product {p.code}</span>
                <h3>{p.name}</h3>
                <p className="product-tagline">{p.tagline}</p>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="principles" className="section" aria-labelledby="principles-label">
          <p className="section-label" id="principles-label">
            How we work
          </p>
          <h2 className="section-title">A deep tech company, built for hard problems.</h2>
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="principle">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-label">
          <p className="section-label" id="contact-label">
            Contact
          </p>
          <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Matrion LLP · Bengaluru</span>
        <span className="footer-mono">DEEP TECH · APPLIED AI</span>
      </footer>
    </>
  )
}
