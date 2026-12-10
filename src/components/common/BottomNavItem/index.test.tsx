import { fireEvent, render, screen } from '@testing-library/react'
import { ComponentProps, createRef, forwardRef } from 'react'
import { Link, MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, test, vi } from 'vitest'

import IconProps from '@/assets/IconProps'

import RcSesBottomNavItem from '.'

const Icon = ({ weight, size }: IconProps) => (
  <svg data-weight={weight} width={size} height={size} />
)
const ActiveIcon = () => <svg data-active-icon='true' />

const RouterLinkAdapter = forwardRef<HTMLAnchorElement, ComponentProps<'a'>>(
  ({ href, ...props }, ref) => <Link {...props} ref={ref} to={href ?? '/'} />,
)
RouterLinkAdapter.displayName = 'RouterLinkAdapter'
function Location() {
  const { pathname } = useLocation()
  return <output>{pathname}</output>
}

describe('BottomNavItem', () => {
  test('links expose their label, current page and filled decorative icon', () => {
    const ref = createRef<HTMLAnchorElement>()
    const { container, rerender } = render(
      <RcSesBottomNavItem ref={ref} href='/home' label='Home' Icon={Icon} />,
    )
    expect(screen.getByRole('link', { name: 'Home' })).toBe(ref.current)
    expect(ref.current).toHaveAttribute('href', '/home')
    expect(ref.current).not.toHaveAttribute('aria-current')
    expect(container.querySelector('svg')).toHaveAttribute('data-weight', 'regular')
    expect(container.querySelector('svg')).toHaveAttribute('width', '20')
    expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull()
    rerender(<RcSesBottomNavItem href='/home' label='Home' Icon={Icon} current />)
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page')
    expect(container.querySelector('svg')).toHaveAttribute('data-weight', 'fill')
  })

  test('menu buttons expose expanded state without claiming to be the current page', () => {
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    const { rerender } = render(
      <RcSesBottomNavItem
        ref={ref}
        label='Menu'
        Icon={Icon}
        expanded={false}
        onClick={onClick}
      />,
    )
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toBe(ref.current)
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
    rerender(
      <RcSesBottomNavItem
        label='Menu'
        Icon={Icon}
        expanded
        onClick={onClick}
        aria-controls='menu'
      />,
    )
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls', 'menu')
    expect(button).not.toHaveAttribute('aria-current')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  test('supports an explicit active icon and resets touch feedback', () => {
    const onTouchCancel = vi.fn()
    const { container } = render(
      <RcSesBottomNavItem
        href='/home'
        label='Home'
        Icon={Icon}
        IconActive={ActiveIcon}
        current
        onTouchCancel={onTouchCancel}
      />,
    )
    expect(container.querySelector('[data-active-icon]')).not.toBeNull()
    const link = screen.getByRole('link')
    fireEvent.touchStart(link)
    expect(link).toHaveAttribute('data-touch-pressed', 'true')
    fireEvent.touchCancel(link)
    expect(link).not.toHaveAttribute('data-touch-pressed')
    expect(onTouchCancel).toHaveBeenCalledOnce()
  })

  test('custom linkComponent forwards anchor ref, ARIA and events and uses client-side routing', () => {
    const ref = createRef<HTMLAnchorElement>()
    const onClick = vi.fn()
    render(
      <MemoryRouter
        initialEntries={['/home']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <RcSesBottomNavItem
          ref={ref}
          href='/help'
          linkComponent={RouterLinkAdapter}
          label='Help'
          Icon={Icon}
          current
          onClick={onClick}
        />
        <Location />
      </MemoryRouter>,
    )
    const link = screen.getByRole('link', { name: 'Help' })
    expect(ref.current).toBe(link)
    expect(link).toHaveAttribute('href', '/help')
    expect(link).toHaveAttribute('aria-current', 'page')
    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.getByRole('status')).toHaveTextContent('/help')
  })

  test('custom links retain safe external-link attributes', () => {
    const CustomLink = forwardRef<HTMLAnchorElement, ComponentProps<'a'>>(
      ({ children, ...props }, ref) => (
        <a {...props} ref={ref}>
          {children}
        </a>
      ),
    )
    CustomLink.displayName = 'CustomLink'
    render(
      <RcSesBottomNavItem
        href='https://example.com'
        linkComponent={CustomLink}
        label='External'
        Icon={Icon}
        target='_blank'
      />,
    )
    expect(screen.getByRole('link')).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
