import { Popper, type PopperProps } from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import type { DatePickerProps } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { lt } from 'date-fns/locale/lt'
import { useForm } from 'react-hook-form'
import { describe, expect, test } from 'vitest'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import theme from '@/theme/light'
import { typographyTokens } from '@/theme/typographyTokens'

import RcSesDatepicker from '.'

// Pinned so the calendar does not follow the current date.
const REFERENCE = new Date(2026, 0, 15)
const MAX = new Date(2026, 0, 20)

interface HarnessProps {
  /** Seeds the field, so a day renders as selected. */
  value?: string | null
  /** Bounds the calendar, so later days render as disabled. */
  maxDate?: Date
  datepicker?: DatePickerProps
}

function Harness({ value = null, maxDate, datepicker }: HarnessProps) {
  const {
    control,
    formState: { errors },
  } = useForm<{ date: string | null }>({ defaultValues: { date: value } })

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={lt}>
        <RcSesDatepicker
          id='date'
          name='date'
          control={control}
          label='Data'
          errors={errors?.date}
          slotProps={{
            datepicker: { open: true, referenceDate: REFERENCE, maxDate, ...datepicker },
          }}
        />
      </LocalizationProvider>
    </ThemeProvider>
  )
}

describe('RcSesDatepicker slot overrides', () => {
  test('forwards popper props while retaining the default calendar header', () => {
    render(
      <Harness
        datepicker={{
          desktopModeMediaQuery: '@media (min-width: 0px)',
          slotProps: {
            popper: { placement: 'right-start', className: 'consumer-popper' },
          },
        }}
      />,
    )

    expect(document.querySelector('.consumer-popper')).toBeInTheDocument()
    expect(screen.getByRole('grid')).toBeInTheDocument()
  })

  test('custom popper receives modifiers without removing the default picker icon', () => {
    const modifiers = [{ name: 'flip', options: { fallbackPlacements: ['right-start'] } }]
    function ConsumerPopper({ modifiers: popperModifiers, ...props }: PopperProps) {
      return (
        <Popper
          {...props}
          modifiers={popperModifiers}
          data-testid='consumer-popper'
          data-modifiers={JSON.stringify(popperModifiers)}
        />
      )
    }

    render(
      <Harness
        datepicker={{
          desktopModeMediaQuery: '@media (min-width: 0px)',
          slots: { popper: ConsumerPopper },
          slotProps: { popper: { modifiers } },
        }}
      />,
    )

    const received = JSON.parse(
      screen.getByTestId('consumer-popper').getAttribute('data-modifiers')!,
    )
    expect(received[0]).toMatchObject({
      name: 'flip',
      options: { fallbackPlacements: ['top-start', 'right-start', 'left-start'] },
    })
    expect(received[1]).toMatchObject({ name: 'preventOverflow' })
    expect(received.at(-1)).toEqual(modifiers[0])
    expect(screen.getByRole('grid')).toBeInTheDocument()
    expect(document.querySelector('.MuiPickersInputBase-root svg')).toBeInTheDocument()
  })
})

// JSDOM preserves var() references; resolved colours and live updates are tested in Playwright.
const dayColour = (label: string) =>
  window.getComputedStyle(screen.getByRole('gridcell', { name: label })).color

describe('RcSesDatepicker calendar day colours', () => {
  test('day numbers use the Body/Regular typography role', () => {
    render(<Harness />)
    const style = window.getComputedStyle(screen.getByRole('gridcell', { name: '19' }))
    expect(style.fontSize).toBe(typographyTokens['font-size-body-regular'])
    expect(style.lineHeight).toBe(typographyTokens['line-height-body-regular'])
  })

  // Pinned here rather than left to the visual suite: a colour-only change on a
  // few glyphs stays under its diff budget.
  test('a selectable weekday uses the default day colour', () => {
    render(<Harness maxDate={MAX} />)

    expect(dayColour('19')).toBe(colorTokens['text-default'])
  })

  test('a disabled weekday is greyed out', () => {
    render(<Harness maxDate={MAX} />)

    expect(dayColour('21')).toBe(colorTokens['text-muted'])
  })

  // 1.x paints it white; v9 lost that to the theme's day colour.
  test('the selected day is white on the blue fill', () => {
    render(<Harness value='2026-01-15T00:00:00.000Z' />)

    const selected = document.querySelector('.Mui-selected') as HTMLElement
    const cs = window.getComputedStyle(selected)

    expect(cs.backgroundColor).toBe(colorTokens['control-selected'])
    expect(cs.color).toBe(colorTokens['text-inverse'])
  })

  test('a disabled weekend preserves the existing red distinction through a token', () => {
    render(<Harness maxDate={MAX} />)

    expect(dayColour('24')).toBe('var(--rc-color-red-600)')
  })
})

// The picker field is not a MUI OutlinedInput, so it needs its own overrides to
// match the other inputs.
describe('RcSesDatepicker field styling', () => {
  test('the field keeps the shared input radius and background', () => {
    render(<Harness />)

    const field = document.querySelector('.MuiPickersInputBase-root') as HTMLElement
    const cs = window.getComputedStyle(field)

    expect(cs.borderRadius).toBe(borderTokens['radius-input'])
    expect(cs.backgroundColor).toBe(colorTokens['surface-base'])
  })

  test('the value text matches a plain input', () => {
    render(<Harness />)

    const sections = document.querySelector(
      '.MuiPickersInputBase-sectionsContainer',
    ) as HTMLElement
    const cs = window.getComputedStyle(sections)

    expect(cs.fontSize).toBe(typographyTokens['font-size-body-regular'])
    expect(cs.lineHeight).toBe(typographyTokens['line-height-body-regular'])
    expect(cs.height).toBe(typographyTokens['line-height-body-regular'])
    expect(cs.color).toBe(colorTokens['text-default'])
  })
})
