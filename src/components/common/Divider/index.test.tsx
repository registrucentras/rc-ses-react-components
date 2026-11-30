import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'

import RcSesDivider from '.'

describe('Divider', () => {
  test('decoration is hidden without an implicit separator role', () => {
    const { container } = render(<RcSesDivider />)
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
    expect(container.querySelector('hr')).not.toBeInTheDocument()
  })

  test('semantic separator exposes its accessible name and horizontal orientation', () => {
    render(<RcSesDivider role='separator' aria-label='Veiksmų grupės' />)
    const separator = screen.getByRole('separator', { name: 'Veiksmų grupės' })
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
    expect(separator).not.toHaveAttribute('aria-hidden')
    expect(separator).not.toHaveAttribute('tabindex')
  })

  test('works as a list child without adding a focus target', () => {
    const { container } = render(
      <ul>
        <li>Pirma grupė</li>
        <RcSesDivider component='li' inset={16} />
        <li>Antra grupė</li>
      </ul>,
    )
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
    expect(container.querySelectorAll('ul > li')).toHaveLength(3)
  })
})
