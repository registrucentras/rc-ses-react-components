import { render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Badge from '@/components/common/Badge'

import MenuPanelItem from '.'

describe('MenuPanelItem', () => {
  it('should render with label', () => {
    render(<MenuPanelItem label='Žinutės' />)
    expect(screen.getByText('Žinutės')).toBeInTheDocument()
  })

  it('should render leading icon', () => {
    render(
      <MenuPanelItem label='Nustatymai' leading={<span data-testid='icon'>⚙️</span>} />,
    )

    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('should render trailing element', () => {
    render(
      <MenuPanelItem
        label='Žinutės'
        trailing={<Badge label='5' variant='error' size='small' showIcon={false} />}
      />,
    )

    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('should use custom ariaLabel when provided', () => {
    const { container } = render(
      <MenuPanelItem label='Profilis' ariaLabel='Mano profilis nustatymai' />,
    )
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('aria-label', 'Mano profilis nustatymai')
  })

  it('should have default role="menuitem"', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('role', 'menuitem')
  })

  it('should allow overriding role attribute', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' role='option' />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('role', 'option')
  })

  it('should render description when provided', () => {
    render(
      <MenuPanelItem
        label='Savitarna'
        description='Gyventojams, įmonėms ir organizacijoms'
      />,
    )

    expect(screen.getByText('Savitarna')).toBeInTheDocument()
    expect(screen.getByText('Gyventojams, įmonėms ir organizacijoms')).toBeInTheDocument()
  })

  it('should use linkComponent when href and linkComponent are provided', () => {
    const CustomLink = React.forwardRef<
      HTMLAnchorElement,
      { href: string; children: React.ReactNode; [key: string]: any }
    >(({ href, children, ...rest }, ref) => (
      <a ref={ref} href={href} data-testid='custom-link' {...rest}>
        {children}
      </a>
    ))

    render(<MenuPanelItem label='Žinutės' href='/messages' linkComponent={CustomLink} />)
    const link = screen.getByTestId('custom-link')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/messages')
  })

  it('should render as button when href is not provided', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' onClick={() => {}} />)
    const button = container.querySelector('button')

    expect(button).toBeInTheDocument()
    expect(container.querySelector('a')).not.toBeInTheDocument()
  })
})
