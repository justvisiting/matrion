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

  it('ends no title or subtitle with a period, keeping periods only between sentences', () => {
    const { container } = render(<App />)
    const titles = [...container.querySelectorAll('h1, h2, h3, .lede, .product-tagline')]
    expect(titles.length).toBeGreaterThan(0)
    for (const el of titles) {
      expect(el.textContent?.trim(), 'title ends with a period').not.toMatch(/\.$/)
    }
    expect(container.querySelector('.lede')).toHaveTextContent(/scrutiny\. Three products/)
  })

  it('shows the brand as a wordmark with no logo mark', () => {
    render(<App />)
    const brand = screen.getByRole('link', { name: /matrion home/i })
    expect(brand).toHaveTextContent(/^matrion$/i)
    expect(brand.querySelector('svg, img')).toBeNull()
  })

  it('names the three products in the hero without describing each one', () => {
    render(<App />)
    const lede = screen.getByText(/three products/i, { selector: 'p' })
    expect(lede).toHaveTextContent(/nivida ai, ai research and sutradhar$/i)
    expect(lede).not.toHaveTextContent(/procurement|search, discovery|life cycle/i)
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
    expect(within(products).queryAllByRole('link')).toHaveLength(0)
  })

  it('has no per-product detail sections', () => {
    render(<App />)
    expect(screen.queryByRole('region', { name: /^product 0\d/i })).toBeNull()
    expect(screen.queryByRole('region', { name: /tender offices|deployment/i })).toBeNull()
  })

  it('keeps only the "Hard problems on purpose" principle under How we work', () => {
    render(<App />)
    const principles = screen.getByRole('region', { name: /^how we work$/i })
    const titles = within(principles)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(titles).toEqual(['Hard problems on purpose'])
  })

  it('keeps the contact section to its label and email link', () => {
    render(<App />)
    const contact = screen.getByRole('region', { name: /^contact$/i })
    expect(within(contact).queryByRole('heading')).toBeNull()
    expect(contact).not.toHaveTextContent(/building something hard|we want to hear from/i)
    expect(within(contact).getByRole('link')).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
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
