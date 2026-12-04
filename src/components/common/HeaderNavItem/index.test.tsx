import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import HeaderNavItem from '.'

describe('HeaderNavItem', () => {
  describe('rendering', () => {
    it('renders label text', () => {
      render(<HeaderNavItem label='Paslaugos' />)
      expect(screen.getByText('Paslaugos')).toBeInTheDocument()
    })

    it('renders dropdown caret when submenuId and showDropdown are provided', () => {
      const { container } = render(
        <HeaderNavItem label='Paslaugos' submenuId='submenu' showDropdown />,
      )
      const svg = container.querySelector('svg')
      expect(svg).toBeInTheDocument()
    })
  })

  describe('button behavior', () => {
    it('sets aria-current="page" when isCurrent is true', () => {
      const { container } = render(<HeaderNavItem label='Paslaugos' isCurrent />)
      const button = container.querySelector('button')
      expect(button).toHaveAttribute('aria-current', 'page')
    })

    it('sets aria-expanded based on isOpen state when submenuId is provided', () => {
      const { container: openContainer } = render(
        <HeaderNavItem label='Paslaugos' isOpen submenuId='submenu' />,
      )
      expect(openContainer.querySelector('button')).toHaveAttribute(
        'aria-expanded',
        'true',
      )

      const { container: closedContainer } = render(
        <HeaderNavItem label='Paslaugos' isOpen={false} submenuId='submenu' />,
      )
      expect(closedContainer.querySelector('button')).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    })

    it('sets aria-controls when submenuId is provided', () => {
      const { container } = render(
        <HeaderNavItem label='Paslaugos' submenuId='submenu-1' />,
      )
      const button = container.querySelector('button')
      expect(button).toHaveAttribute('aria-controls', 'submenu-1')
    })

    it('calls onClick handler when clicked', () => {
      const handleClick = vi.fn()
      render(
        <HeaderNavItem label='Paslaugos' onClick={handleClick} submenuId='submenu' />,
      )
      const button = screen.getByRole('button', { name: 'Paslaugos' })
      button.click()
      expect(handleClick).toHaveBeenCalled()
    })
  })

  describe('accessibility', () => {
    it('caret icon is marked as aria-hidden', () => {
      const { container } = render(
        <HeaderNavItem label='Paslaugos' submenuId='menu' showDropdown />,
      )
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    })
  })
})
