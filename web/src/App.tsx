import { CONTACT_EMAIL } from './config'

const NAV = [
  { href: '#products', label: 'Products' },
  { href: '#nivida', label: 'Nivida AI' },
  { href: '#research', label: 'AI Research' },
  { href: '#sutradhar', label: 'Sutradhar' },
  { href: '#principles', label: 'How we work' },
  { href: '#contact', label: 'Contact' },
]

const PRODUCTS = [
  {
    code: '01',
    href: '#nivida',
    name: 'Nivida AI',
    tagline: 'AI-driven procurement for tenders',
    body: 'From drafting the tender to evaluating the bids, with every answer showing the exact clause it came from.',
  },
  {
    code: '02',
    href: '#research',
    name: 'AI Research',
    tagline: 'Next-gen AI-powered research',
    body: 'Generative AI for research: search, discovery and conversation over the literature and your own documents.',
  },
  {
    code: '03',
    href: '#sutradhar',
    name: 'Sutradhar',
    tagline: 'AI-assisted SDLC management',
    body: 'Requirements, traceability, tests, code analysis and legacy knowledge in one platform, with human review and a full audit trail.',
  },
]

const RESEARCH_FEATURES = [
  {
    title: 'Search',
    body: 'Ask in plain language. Semantic and keyword retrieval work together across papers, patents, reports and your private corpus.',
  },
  {
    title: 'Discovery',
    body: 'Surface related work, follow citation trails and spot emerging topics and open gaps you would not have thought to search for.',
  },
  {
    title: 'Conversation',
    body: 'Multi-turn dialogue with a body of research. Every answer is grounded in source passages and cited, so it can be checked.',
  },
  {
    title: 'Summarisation & synthesis',
    body: 'Condense a paper to what matters, or synthesise many into a structured review that compares methods, findings and limitations.',
  },
  {
    title: 'Structured extraction',
    body: 'Pull methods, datasets, parameters and results out of documents into tables you can compare and export.',
  },
  {
    title: 'Research agents',
    body: 'Multi-step agents that plan queries, read sources and assemble a report, with every step visible for review.',
  },
]

const SUTRADHAR_FEATURES = [
  {
    title: 'Requirements gap analysis',
    body: 'Find what is missing, ambiguous or contradictory in a requirements set before it turns into rework.',
  },
  {
    title: 'Bi-directional traceability',
    body: 'Generate the traceability matrix that links each requirement forward to design, code and tests, and each artefact back to the requirement it serves.',
  },
  {
    title: 'Test case generation',
    body: 'Draft test cases from the requirements themselves, each one traced back to the requirement it verifies.',
  },
  {
    title: 'Static code analysis',
    body: 'Analyse source code statically and check it for compliance with the coding standard your programme follows.',
  },
  {
    title: 'Knowledge-graph search',
    body: 'Search legacy code and documents as one connected knowledge graph, so the context behind old systems can be found instead of rediscovered.',
  },
  {
    title: 'Skeleton code generation',
    body: 'Generate skeleton code from the specification as a structured starting point for engineers to build on.',
  },
]

const DEPLOYMENT = [
  {
    title: 'On-premise',
    body: 'Fully on your own GPU servers, including air-gapped and mission-critical environments.',
  },
  { title: 'Private cloud', body: 'Deployed inside your organisation’s own private cloud.' },
  {
    title: 'MeitY-empanelled government cloud',
    body: 'Hosted on a government cloud empanelled by the Ministry of Electronics and IT (MeitY).',
  },
  { title: 'Public cloud', body: 'Run on public cloud infrastructure where your data policy permits it.' },
]

const NIVIDA_STEPS = [
  {
    code: '01',
    title: 'Draft the tender',
    body: 'Tender and contract documents drafted from your inputs and your own standard clauses.',
  },
  {
    code: '02',
    title: 'Check before publishing',
    body: 'The full tender checked for contradictions and compliance before it goes out.',
  },
  {
    code: '03',
    title: 'Answer and amend',
    body: 'Vendor questions answered from your own records; correction notices issued, with every version tracked.',
  },
  {
    code: '04',
    title: 'Screen and evaluate',
    body: 'Automatic checks of who qualifies, and automatic comparison of technical and price bids.',
  },
]

const NIVIDA_DEPLOYMENT = ['Government cloud in India', 'Your own servers', 'Fully offline']

const TENDER_OFFICE = [
  {
    title: 'The system prepares. The committee decides.',
    body: 'It drafts, checks and flags; your officers and committee decide. The record shows the officer did the work, which is what a vigilance inquiry looks for.',
  },
  {
    title: 'Your rules, not generic ones',
    body: 'It checks against your own procurement manual, your approval limits, and GFR and CVC guidelines. Every flag names the rule it is based on.',
  },
  {
    title: 'Works on the files you actually have',
    body: 'Scanned, stamped, hand-noted. It reads them as they are, with no clean-up project before the first result.',
  },
  {
    title: 'No integration needed to start',
    body: 'Works on its own with your documents, read-only. Connecting it to SAP or GeM can come later, if you want it.',
  },
  {
    title: 'Your GeM form and your tender document match',
    body: 'Turnover limit, bid validity, contract period and deposit are checked across the GeM form, the tender document and every correction notice, so a vendor cannot find a mismatch before you do.',
  },
  {
    title: 'Complaints, RTI and audit, answered from the record',
    body: 'Answered in your format from the saved record, without calling the committee back. When the officer changes mid-tender, the reasoning stays with the file.',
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
            <svg viewBox="0 0 32 32" aria-hidden="true" className="brand-mark">
              <path d="M7 24V8l9 10 9-10v16" />
            </svg>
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
            Matrion builds AI for work that has to stand up to scrutiny. Three products: <strong>Nivida AI</strong>,
            AI-driven procurement for public sector tenders; <strong>AI Research</strong>, generative AI for search,
            discovery and conversation; and <strong>Sutradhar</strong>, AI-assisted software development life cycle
            management.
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
                <a className="product-link" href={p.href}>
                  Explore {p.name} →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="nivida" className="section focus" aria-labelledby="nivida-label">
          <p className="section-label" id="nivida-label">
            Product 01 · Nivida AI
          </p>
          <div className="focus-grid">
            <h2>AI-driven procurement, from drafting the tender to evaluating the bids</h2>
            <div className="focus-body">
              <p>
                A tender runs to about two hundred pages, written by different teams and signed by one officer. Once it
                is published, every answer to a vendor question must match every other answer, and one fix means a
                correction notice and a new deadline. Once the bids are in, any vendor who loses can complain, ask for
                the records or go to the auditors, sometimes years later, when a different officer holds the file.
              </p>
              <p>
                Nivida AI takes the checking, the drafting of replies and the record-keeping off the officer's desk, and
                every answer shows the exact clause it came from. It never approves, publishes or awards anything: the
                decision stays with your officers and committee.
              </p>
              <ul className="status-list" aria-label="Deployment">
                {NIVIDA_DEPLOYMENT.map((d) => (
                  <li key={d}>
                    <span className="dot" aria-hidden="true" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="approach-list feature-grid">
            {NIVIDA_STEPS.map((step) => (
              <li key={step.code} className="approach-item">
                <span className="approach-code">{step.code}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="tender-office" className="section" aria-labelledby="tender-office-label">
          <p className="section-label" id="tender-office-label">
            Nivida AI · Built for tender offices
          </p>
          <h2 className="section-title">Built for how tender offices really work.</h2>
          <ul className="card-grid">
            {TENDER_OFFICE.map((t) => (
              <li key={t.title} className="card">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="research" className="section focus" aria-labelledby="research-label">
          <p className="section-label" id="research-label">
            Product 02 · AI Research
          </p>
          <div className="focus-grid">
            <h2>
              Next-gen <span className="nowrap">AI-powered</span> research
            </h2>
            <div className="focus-body">
              <p>
                Research is buried in more papers, patents and reports than anyone can read. Keyword search finds
                documents; it does not find answers, connections or the work you didn't know existed.
              </p>
              <p>
                AI Research brings generative AI to the whole loop: finding sources, discovering what connects them, and
                talking through them, with every claim traced back to the passage it came from.
              </p>
            </div>
          </div>
          <ul className="card-grid feature-grid" aria-label="AI Research capabilities">
            {RESEARCH_FEATURES.map((f) => (
              <li key={f.title} className="card">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="sutradhar" className="section focus" aria-labelledby="sutradhar-label">
          <p className="section-label" id="sutradhar-label">
            Product 03 · Sutradhar
          </p>
          <div className="focus-grid">
            <h2>AI-assisted software development life cycle management</h2>
            <div className="focus-body">
              <p>
                In Sanskrit theatre the sutradhar is the one who holds the threads. In software, those threads run from
                each requirement through design, code and tests. On long, regulated programmes they tangle, and
                traceability, review and compliance turn into manual work.
              </p>
              <p>
                Sutradhar automates that work across the life cycle. Every AI output goes through human review, and
                every action is recorded in a full audit trail.
              </p>
            </div>
          </div>
          <ul className="card-grid feature-grid" aria-label="Sutradhar capabilities">
            {SUTRADHAR_FEATURES.map((f) => (
              <li key={f.title} className="card">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="deployment" className="section" aria-labelledby="deployment-label">
          <p className="section-label" id="deployment-label">
            Sutradhar · Deployment
          </p>
          <h2 className="section-title">Runs where your code is allowed to live.</h2>
          <ul className="card-grid deploy-grid">
            {DEPLOYMENT.map((d) => (
              <li key={d.title} className="card">
                <h3>{d.title}</h3>
                <p>{d.body}</p>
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
          <h2 className="section-title">Building something hard?</h2>
          <p className="contact-body">
            For Nivida AI, we want to hear from public sector enterprises and government departments that run tenders.
            For AI Research, from research teams, labs and R&amp;D organisations drowning in literature. For Sutradhar,
            from engineering organisations that need traceable, auditable software delivery, including on-premise and
            air-gapped.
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
