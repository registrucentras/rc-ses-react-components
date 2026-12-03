import { ThemeProvider } from '@mui/material/styles'
import { render, screen } from '@testing-library/react'
import { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'

import theme from '@/theme/light'

import Avatar from '.'

const renderAvatar = (ui: ReactElement) =>
  render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)

const getBadge = (container: HTMLElement) => container.querySelector('.Avatar-badge')

describe('Avatar', () => {
  describe('person', () => {
    it('renders initials from the first and last name', () => {
      renderAvatar(<Avatar type='person' name='Jonas Jonaitis' />)

      expect(screen.getByText('JJ')).toBeInTheDocument()
    })

    it('uses only the first two words of the name', () => {
      renderAvatar(<Avatar type='person' name='Ona Marija Petraitė' />)

      expect(screen.getByText('OM')).toBeInTheDocument()
    })

    it('renders a single initial for a single-word name', () => {
      renderAvatar(<Avatar type='person' name='Ernestas' />)

      expect(screen.getByText('E')).toBeInTheDocument()
    })

    it('trims and collapses extra whitespace', () => {
      renderAvatar(<Avatar type='person' name='   Jonas    Jonaitis  ' />)

      expect(screen.getByText('JJ')).toBeInTheDocument()
    })

    it('uppercases initials, including non-ASCII letters', () => {
      renderAvatar(<Avatar type='person' name='žydrūnas šimkus' />)

      expect(screen.getByText('ŽŠ')).toBeInTheDocument()
    })

    it('does not render the company icon', () => {
      const { container } = renderAvatar(<Avatar type='person' name='Jonas Jonaitis' />)

      expect(container.querySelector('svg')).not.toBeInTheDocument()
    })

    it('exposes the name as an accessible image label', () => {
      renderAvatar(<Avatar type='person' name='Jonas Jonaitis' />)

      expect(screen.getByRole('img', { name: 'Jonas Jonaitis' })).toBeInTheDocument()
    })
  })

  describe('company', () => {
    it('renders the briefcase icon instead of initials', () => {
      const { container } = renderAvatar(<Avatar type='company' name='UAB Unipark' />)

      expect(container.querySelector('svg')).toBeInTheDocument()
      expect(screen.queryByText('UU')).not.toBeInTheDocument()
    })

    it('exposes the name as an accessible image label when provided', () => {
      renderAvatar(<Avatar type='company' name='UAB Unipark' />)

      expect(screen.getByRole('img', { name: 'UAB Unipark' })).toBeInTheDocument()
    })

    it('is hidden from assistive technology when it has no name', () => {
      const { container } = renderAvatar(<Avatar type='company' />)

      expect(screen.queryByRole('img')).not.toBeInTheDocument()
      expect(container.querySelector('.Avatar-wrapper')).toHaveAttribute(
        'aria-hidden',
        'true',
      )
    })
  })

  describe('indicator', () => {
    it('does not render the indicator by default', () => {
      const { container } = renderAvatar(<Avatar type='person' name='Jonas Jonaitis' />)

      expect(getBadge(container)).not.toBeInTheDocument()
    })

    it('renders the indicator when showIndicator is true', () => {
      const { container } = renderAvatar(
        <Avatar type='person' name='Jonas Jonaitis' showIndicator />,
      )

      expect(getBadge(container)).toBeInTheDocument()
      expect(getBadge(container)).toHaveAttribute('aria-hidden', 'true')
    })

    it('appends the indicator label to the accessible name', () => {
      renderAvatar(
        <Avatar
          type='person'
          name='Jonas Jonaitis'
          showIndicator
          indicatorLabel='Nauji pranešimai'
        />,
      )

      expect(
        screen.getByRole('img', { name: 'Jonas Jonaitis, Nauji pranešimai' }),
      ).toBeInTheDocument()
    })

    it('ignores the indicator label when the indicator is hidden', () => {
      renderAvatar(
        <Avatar type='person' name='Jonas Jonaitis' indicatorLabel='Nauji pranešimai' />,
      )

      expect(screen.getByRole('img', { name: 'Jonas Jonaitis' })).toBeInTheDocument()
    })

    it('uses only the indicator label for a company without a name', () => {
      renderAvatar(
        <Avatar type='company' showIndicator indicatorLabel='Nauji pranešimai' />,
      )

      expect(screen.getByRole('img', { name: 'Nauji pranešimai' })).toBeInTheDocument()
    })

    it('stays hidden from assistive technology for a nameless company without an indicator label', () => {
      const { container } = renderAvatar(<Avatar type='company' showIndicator />)

      expect(screen.queryByRole('img')).not.toBeInTheDocument()
      expect(getBadge(container)).toBeInTheDocument()
    })
  })
})
