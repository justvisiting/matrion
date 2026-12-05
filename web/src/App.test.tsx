import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Matrion site', () => {
  it('shows the Matrion brand and deep-tech positioning in the hero', () => {
    render(<App />)
    const hero = screen.getByRole('banner')
    expect(within(hero).getAllByText(/matrion/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/deep tech/i)
  })

  it('calls out exactly three products: Nivida AI, AI-powered research and Sutradhar', () => {
    render(<App />)
    const products = screen.getByRole('region', { name: /^products$/i })
    const names = within(products)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(names).toHaveLength(3)
    expect(names[0]).toMatch(/nivida ai/i)
    expect(names[1]).toMatch(/ai.*research/i)
    expect(names[2]).toMatch(/sutradhar/i)
    for (const link of within(products).getAllByRole('link')) {
      const target = link.getAttribute('href')
      expect(document.querySelector(target!), `missing product section for ${target}`).not.toBeNull()
    }
  })

  it('presents Nivida AI as AI-driven procurement that drafts, checks and evaluates but never decides', () => {
    render(<App />)
    const nivida = screen.getByRole('region', { name: /product 01.*nivida ai/i })
    expect(within(nivida).getByRole('heading', { level: 2 })).toHaveTextContent(/ai-driven procurement/i)
    expect(nivida).toHaveTextContent(/never approves, publishes or awards/i)
    const steps = within(nivida)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    for (const step of [/draft the tender/i, /check before publishing/i, /answer and amend/i, /screen and evaluate/i]) {
      expect(steps.some((s) => step.test(s ?? '')), `missing step ${step}`).toBe(true)
    }
  })

  it('lists every Nivida AI deployment option, including fully offline', () => {
    render(<App />)
    const nivida = screen.getByRole('region', { name: /product 01.*nivida ai/i })
    const options = within(within(nivida).getByRole('list', { name: /deployment/i }))
      .getAllByRole('listitem')
      .map((li) => li.textContent)
    for (const option of [/government cloud/i, /your own servers/i, /fully offline/i]) {
      expect(options.some((o) => option.test(o ?? '')), `missing deployment option ${option}`).toBe(true)
    }
  })

  it('explains how Nivida AI fits a tender office: your rules, GeM consistency, RTI and audit', () => {
    render(<App />)
    const office = screen.getByRole('region', { name: /nivida ai.*tender offices/i })
    expect(office).toHaveTextContent(/GFR and CVC/)
    const points = within(office)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    for (const point of [/committee decides/i, /your rules/i, /gem form/i, /rti and audit/i]) {
      expect(points.some((p) => point.test(p ?? '')), `missing point ${point}`).toBe(true)
    }
  })

  it('presents the AI research product with search, discovery and conversation', () => {
    render(<App />)
    const research = screen.getByRole('region', { name: /product 02.*ai research/i })
    expect(within(research).getByRole('heading', { level: 2 })).toHaveTextContent(/ai-powered research/i)
    const features = within(research)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    for (const feature of [/search/i, /discovery/i, /conversation/i]) {
      expect(features.some((f) => feature.test(f ?? '')), `missing feature ${feature}`).toBe(true)
    }
  })

  it('presents Sutradhar as AI-assisted SDLC management with human review and an audit trail', () => {
    render(<App />)
    const sutradhar = screen.getByRole('region', { name: /product 03.*sutradhar/i })
    expect(within(sutradhar).getByRole('heading', { level: 2 })).toHaveTextContent(/software development life cycle/i)
    expect(sutradhar).toHaveTextContent(/human review/i)
    expect(sutradhar).toHaveTextContent(/audit trail/i)
    const features = within(sutradhar)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    for (const feature of [
      /requirements gap analysis/i,
      /traceability/i,
      /test case generation/i,
      /static code analysis/i,
      /knowledge-graph search/i,
      /skeleton code generation/i,
    ]) {
      expect(features.some((f) => feature.test(f ?? '')), `missing feature ${feature}`).toBe(true)
    }
  })

  it('lists every Sutradhar deployment option, including air-gapped on-premise', () => {
    render(<App />)
    const deployment = screen.getByRole('region', { name: /sutradhar.*deployment/i })
    const options = within(deployment)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    for (const option of [/on-premise/i, /private cloud/i, /meity-empanelled government cloud/i, /public cloud/i]) {
      expect(options.some((o) => option.test(o ?? '')), `missing deployment option ${option}`).toBe(true)
    }
    expect(deployment).toHaveTextContent(/air-gapped/i)
  })

  it('has in-page navigation to every section', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: /primary/i })
    for (const link of within(nav).getAllByRole('link')) {
      const target = link.getAttribute('href')
      expect(target).toMatch(/^#/)
      expect(document.querySelector(target!), `missing section for ${target}`).not.toBeNull()
    }
  })

  it('no longer presents AutoNav or drone navigation anywhere', () => {
    const { container } = render(<App />)
    expect(container).not.toHaveTextContent(/autonav|drone|gnss|gps/i)
    expect(screen.queryByRole('img', { name: /gnss/i })).toBeNull()
  })
})
