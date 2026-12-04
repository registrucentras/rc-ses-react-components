import { render, screen } from '@testing-library/react'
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

  it('should use title attribute for tooltip', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('title', 'Nustatymai')
  })

  it('should render as link when href is provided', () => {
    const { container } = render(<MenuPanelItem label='Žinutės' href='/messages' />)
    const link = container.querySelector('a')

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/messages')
    expect(link).toHaveAttribute('title', 'Žinutės')
  })

  it('should render as button when href is not provided', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' onClick={() => {}} />)
    const button = container.querySelector('button')

    expect(button).toBeInTheDocument()
    expect(container.querySelector('a')).not.toBeInTheDocument()
  })
})
