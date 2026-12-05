import { describe, expect, it } from 'vitest'
import favicon from '../public/favicon.svg?raw'

describe('favicon', () => {
  it('is a lowercase "m", not the envelope-like "M" that read as the Gmail logo', () => {
    expect(favicon).not.toContain('M7 24V8l9 10 9-10v16')
    expect(favicon).toMatch(/<title>m<\/title>/)
  })
})
