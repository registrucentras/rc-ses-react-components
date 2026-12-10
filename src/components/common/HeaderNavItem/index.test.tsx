import { render, screen } from '@testing-library/react'
import React from 'react'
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
    it('renders as button when no href is provided', () => {
      const { container } = render(<HeaderNavItem label='Paslaugos' submenuId='menu' />)
      expect(container.querySelector('button')).toBeInTheDocument()
      expect(container.querySelector('a')).not.toBeInTheDocument()
    })

    it('sets aria-expanded based on expanded state when submenuId is provided', () => {
      const { container: openContainer } = render(
        <HeaderNavItem label='Paslaugos' expanded submenuId='submenu' />,
      )
      expect(openContainer.querySelector('button')).toHaveAttribute(
        'aria-expanded',
        'true',
      )

      const { container: closedContainer } = render(
        <HeaderNavItem label='Paslaugos' expanded={false} submenuId='submenu' />,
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

  describe('link behavior', () => {
    it('renders as anchor when href is provided', () => {
      const { container } = render(<HeaderNavItem label='Home' href='/' />)
      const link = container.querySelector('a[href="/"]')
      expect(link).toBeInTheDocument()
      expect(container.querySelector('button')).not.toBeInTheDocument()
    })

    it('sets aria-current="page" on link when href and current are provided', () => {
      const { container } = render(
        <HeaderNavItem label='Current Page' href='/current' current />,
      )
      const link = container.querySelector('a[href="/current"]')
      expect(link).toHaveAttribute('aria-current', 'page')
    })

    it('supports target="_blank" for new tab links', () => {
      const { container } = render(
        <HeaderNavItem label='External' href='https://example.com' target='_blank' />,
      )
      const link = container.querySelector('a')
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('uses custom linkComponent when provided', () => {
      const CustomLink = React.forwardRef<
        HTMLAnchorElement,
        React.AnchorHTMLAttributes<HTMLAnchorElement>
      >(({ children, ...props }, ref) => (
        <a ref={ref} data-testid='custom-link' {...props}>
          {children}
        </a>
      ))
      CustomLink.displayName = 'CustomLink'

      render(<HeaderNavItem label='Custom' href='/custom' linkComponent={CustomLink} />)
      expect(screen.getByTestId('custom-link')).toBeInTheDocument()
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
