import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'

import { InfoIcon } from '@/assets/icons/phosphorIcons'

import RcSesLinkTile from '.'

describe('LinkTile', () => {
  test('renders exactly one anchor named by its label and hides the icon', () => {
    const { container } = render(
      <RcSesLinkTile href='/help' label='Pagalba' Icon={InfoIcon} />,
    )
    const link = screen.getByRole('link', { name: 'Pagalba' })
    expect(link).toHaveAttribute('href', '/help')
    expect(container.querySelectorAll('a')).toHaveLength(1)
    expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('marks current pages through either supported API', () => {
    const { rerender } = render(
      <RcSesLinkTile href='/help' label='Pagalba' Icon={InfoIcon} current />,
    )
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page')
    rerender(<RcSesLinkTile href='/help' label='Pagalba' Icon={InfoIcon} />)
    expect(screen.getByRole('link')).not.toHaveAttribute('aria-current')
    rerender(
      <RcSesLinkTile href='/help' label='Pagalba' Icon={InfoIcon} aria-current='page' />,
    )
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page')
  })

  test('forwards anchor ref and caller events without replacing navigation', () => {
    const onClick = vi.fn((event) => event.preventDefault())
    const onTouchCancel = vi.fn()
    const ref = createRef<HTMLAnchorElement>()
    render(
      <RcSesLinkTile
        ref={ref}
        href='/help'
        label='Pagalba'
        Icon={InfoIcon}
        onClick={onClick}
        onTouchCancel={onTouchCancel}
        target='_blank'
      />,
    )
    fireEvent.click(screen.getByRole('link'))
    fireEvent.touchCancel(screen.getByRole('link'))
    expect(onClick).toHaveBeenCalledOnce()
    expect(onTouchCancel).toHaveBeenCalledOnce()
    expect(ref.current).toBe(screen.getByRole('link'))
    expect(ref.current).toHaveAttribute('target', '_blank')
    expect(ref.current).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
