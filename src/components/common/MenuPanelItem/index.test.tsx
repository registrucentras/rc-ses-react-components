import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import MenuPanelItem from './index'

describe('MenuPanelItem', () => {
  it('should render with label', () => {
    render(<MenuPanelItem label='Žinutės' />)
    expect(screen.getByText('Žinutės')).toBeInTheDocument()
  })

  it('should call onClick when clicked', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()

    render(<MenuPanelItem label='Profilis' onClick={onClick} />)
    await user.click(screen.getByText('Profilis'))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('should set aria-current="page" when isCurrent is true', () => {
    const { container } = render(<MenuPanelItem label='Pradžia' isCurrent={true} />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('aria-current', 'page')
  })

  it('should render leading icon', () => {
    render(
      <MenuPanelItem label='Nustatymai' leading={<span data-testid='icon'>⚙️</span>} />,
    )

    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })

  it('should render count badge when showCount is true', () => {
    render(<MenuPanelItem label='Žinutės' count={5} showCount={true} />)

    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('should not render count badge when showCount is false', () => {
    render(<MenuPanelItem label='Žinutės' count={5} showCount={false} />)

    expect(screen.queryByText('5')).not.toBeInTheDocument()
  })

  it('should include count in accessible label', () => {
    const { container } = render(
      <MenuPanelItem label='Žinutės' count={2} showCount={true} />,
    )
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('aria-label', 'Žinutės, 2 neperskaitytos')
  })

  it('should render description when showDescription is true', () => {
    render(
      <MenuPanelItem
        label='Prisijungti'
        showDescription={true}
        description='Savitarna / Gyventojams'
      />,
    )

    expect(screen.getByText('Savitarna / Gyventojams')).toBeInTheDocument()
  })

  it('should not render description when showDescription is false', () => {
    render(
      <MenuPanelItem
        label='Prisijungti'
        showDescription={false}
        description='Savitarna / Gyventojams'
      />,
    )

    expect(screen.queryByText('Savitarna / Gyventojams')).not.toBeInTheDocument()
  })

  it('should use custom ariaLabel when provided', () => {
    const { container } = render(
      <MenuPanelItem label='Profilis' ariaLabel='Mano profilis nustatymai' />,
    )
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('aria-label', 'Mano profilis nustatymai')
  })

  it('should truncate badge when count is > 99', () => {
    render(<MenuPanelItem label='Žinutės' count={150} showCount={true} />)

    expect(screen.getByText('99+')).toBeInTheDocument()
  })

  it('should use title attribute for tooltip', () => {
    const { container } = render(<MenuPanelItem label='Nustatymai' />)
    const button = container.querySelector('button')

    expect(button).toHaveAttribute('title', 'Nustatymai')
  })
})
