import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import MenuPanel from '.'

describe('MenuPanel', () => {
  it('renders children', () => {
    const { getByText } = render(<MenuPanel>Test Content</MenuPanel>)
    expect(getByText('Test Content')).toBeInTheDocument()
  })

  it('has role="listbox" by default', () => {
    const { container } = render(<MenuPanel>Content</MenuPanel>)
    const panel = container.querySelector('[role="listbox"]')
    expect(panel).toBeInTheDocument()
  })

  it('accepts id prop', () => {
    const { container } = render(<MenuPanel id='my-menu-panel'>Content</MenuPanel>)
    const panel = container.querySelector('#my-menu-panel')
    expect(panel).toBeInTheDocument()
  })
})
