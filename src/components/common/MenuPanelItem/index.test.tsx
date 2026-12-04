import { Box } from '@mui/material'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import MenuPanelItem from '.'

// Simple badge component for testing trailing prop
const TestBadge = ({ children }: { children: React.ReactNode }) => (
  <Box data-testid='trailing-badge' sx={{ display: 'inline-flex', alignItems: 'center' }}>
    {children}
  </Box>
)

describe('MenuPanelItem', () => {
  it('should render with label', () => {
    render(<MenuPanelItem label='Žinutės' />)
    expect(screen.getByText('Žinutės')).toBeInTheDocument()
  })

  it('should set aria-current="page" when isCurrent is true', () => {
    const { container } = render(<MenuPanelItem label='Pradžia' isCurrent />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('aria-current', 'page')
  })

  it('should render leading icon', () => {
    render(
      <MenuPanelItem label='Nustatymai' leading={<span data-testid='icon'>⚙️</span>} />,
    )

    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('should render trailing element', () => {
    render(<MenuPanelItem label='Žinutės' trailing={<TestBadge>5</TestBadge>} />)

    expect(screen.getByTestId('trailing-badge')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('should not render trailing element when not provided', () => {
    render(<MenuPanelItem label='Žinutės' />)

    expect(screen.queryByTestId('trailing-badge')).not.toBeInTheDocument()
  })

  it('should render description when showDescription is true', () => {
    render(
      <MenuPanelItem
        label='Prisijungti'
        showDescription
        description='Savitarna / Gyventojams'
      />,
    )

    expect(screen.getByText('Savitarna / Gyventojams')).toBeInTheDocument()
  })

  it('should not render description when showDescription is false', () => {
    render(<MenuPanelItem label='Prisijungti' description='Savitarna / Gyventojams' />)

    expect(screen.queryByText('Savitarna / Gyventojams')).not.toBeInTheDocument()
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
})
