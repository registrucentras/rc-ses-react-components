import { render } from '@testing-library/react'
import React from 'react'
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

  it('renders borderless when borderLess prop is true', () => {
    const { container } = render(
      <MenuPanel borderLess testId='panel'>
        Content
      </MenuPanel>,
    )
    const panel = container.querySelector('[data-testid="panel"]')
    const styles = window.getComputedStyle(panel!)
    expect(styles.boxShadow).toBe('none')
  })
})
