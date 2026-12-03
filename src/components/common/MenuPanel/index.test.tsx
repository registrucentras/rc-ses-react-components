import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import MenuPanel from '.'

describe('MenuPanel', () => {
  it('renders children', () => {
    const { getByText } = render(<MenuPanel>Test Content</MenuPanel>)
    expect(getByText('Test Content')).toBeInTheDocument()
  })

  it('has role="listbox"', () => {
    const { container } = render(<MenuPanel>Content</MenuPanel>)
    const panel = container.querySelector('[role="listbox"]')
    expect(panel).toBeInTheDocument()
  })

  it('accepts testId prop', () => {
    const { getByTestId } = render(
      <MenuPanel testId='menu-panel-test'>Content</MenuPanel>,
    )
    expect(getByTestId('menu-panel-test')).toBeInTheDocument()
  })
})
