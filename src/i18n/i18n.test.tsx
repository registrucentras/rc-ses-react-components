import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import RcSesTextField from '@/components/form/inputs/TextField'

import i18n, { setRcSesLanguage } from './i18n'

const renderRequiredField = () =>
  render(<RcSesTextField label='Order number' errors={{ type: 'required' }} />)

describe('setRcSesLanguage', () => {
  afterEach(async () => {
    await act(() => i18n.changeLanguage('lt'))
  })

  it('switches mounted library texts to the host language', async () => {
    await act(() => i18n.changeLanguage('lt'))
    renderRequiredField()
    expect(screen.getByText('Laukas yra privalomas')).toBeInTheDocument()

    await act(async () => setRcSesLanguage('en'))

    expect(screen.getByText('Field is required')).toBeInTheDocument()
  })

  it('ignores unsupported languages', async () => {
    await act(async () => setRcSesLanguage('de'))

    expect(i18n.language).toBe('lt')
  })
})
