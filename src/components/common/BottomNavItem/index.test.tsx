import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'

import IconProps from '@/assets/IconProps'

import RcSesBottomNavItem from '.'

const Icon = ({ weight }: IconProps) => <svg data-weight={weight} />
const ActiveIcon = () => <svg data-active-icon='true' />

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
})
