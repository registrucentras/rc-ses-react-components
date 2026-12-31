import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'

import RcSesTable, { type RcSesTableProps } from '.'

const props: RcSesTableProps<number> = {
  data: [3, 1, 2],
  getItemId: (item) => item,
  ariaLabel: 'Įrašai',
  columns: [
    {
      key: 'id',
      label: 'ID',
      sortable: true,
      sortKey: (item) => item,
      renderCell: (item) => item,
    },
  ],
  pagination: { desktopPageSize: 2, mobilePageSize: 2 },
}

describe('RcSesTable selection', () => {
  test('keeps selected IDs across local pages and sorting', () => {
    const onSelectionChange = vi.fn()
    render(
      <RcSesTable
        {...props}
        selectionMode='multiple'
        onSelectionChange={onSelectionChange}
      />,
    )

    fireEvent.click(screen.getByRole('checkbox', { name: 'Pasirinkti 3' }))
    fireEvent.click(screen.getByRole('button', { name: 'Kitas puslapis' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Pasirinkti 2' }))
    expect(onSelectionChange).toHaveBeenLastCalledWith(new Set(['3', '2']))
    fireEvent.click(screen.getByRole('button', { name: 'ID' }))
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 2' })).toBeChecked()
    fireEvent.click(screen.getByRole('button', { name: 'Kitas puslapis' }))
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 3' })).toBeChecked()

    const selectAll = screen.getByRole('checkbox', { name: 'Pasirinkti visus įrašus' })
    expect(selectAll).toBePartiallyChecked()
    fireEvent.click(selectAll)
    expect(onSelectionChange).toHaveBeenLastCalledWith(new Set(['1', '2', '3']))
    fireEvent.click(selectAll)
    expect(onSelectionChange).toHaveBeenLastCalledWith(new Set())
  })

  test('controlled single selection emits the replacement ID and waits for updated keys', () => {
    const onSelectionChange = vi.fn()
    const selectedKeys = new Set(['3'])
    render(
      <RcSesTable
        {...props}
        selectionMode='single'
        selectedKeys={selectedKeys}
        onSelectionChange={onSelectionChange}
      />,
    )

    fireEvent.click(screen.getByRole('checkbox', { name: 'Pasirinkti 1' }))
    expect(onSelectionChange).toHaveBeenCalledExactlyOnceWith(new Set(['1']))
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 3' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 1' })).not.toBeChecked()
  })
})
