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

describe('RcSesTable row details', () => {
  test('uses the row header text for both controls and falls back to the ID for blank text', () => {
    const renderCell = vi.fn((item: number) => (item === 3 ? '  Užsakymas  ' : ' '))
    render(
      <RcSesTable
        {...props}
        columns={[
          ...props.columns,
          { key: 'name', label: 'Pavadinimas', isRowHeader: true, renderCell },
        ]}
        selectionMode='multiple'
        renderRowDetails={(item) => `Įrašas ${item}`}
      />,
    )

    expect(renderCell).toHaveBeenCalledTimes(2)
    expect(
      screen.getByRole('checkbox', { name: 'Pasirinkti Užsakymas' }),
    ).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Rodyti įrašo Užsakymas informaciją' }),
    )
    expect(
      screen.getByRole('button', { name: 'Slėpti įrašo Užsakymas informaciją' }),
    ).toBeVisible()
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 1' })).toBeInTheDocument()
  })

  test('allows a custom accessible row label for JSX content', () => {
    render(
      <RcSesTable
        {...props}
        columns={[
          {
            key: 'name',
            label: 'Pavadinimas',
            isRowHeader: true,
            renderCell: (item) => <strong>Įrašas {item}</strong>,
          },
        ]}
        getRowLabel={(item) => `Įrašas ${item}`}
        selectionMode='single'
      />,
    )
    expect(
      screen.getByRole('checkbox', { name: 'Pasirinkti Įrašas 3' }),
    ).toBeInTheDocument()
  })

  test('only expandable rows have a toggle and details, even with default expanded keys', () => {
    render(
      <RcSesTable
        {...props}
        isRowExpandable={(item) => item === 1}
        defaultExpandedKeys={new Set(['3', '1'])}
        renderRowDetails={(item) => `Įrašas ${item}`}
      />,
    )

    expect(
      screen.queryByRole('button', { name: /įrašo 3 informaciją/ }),
    ).not.toBeInTheDocument()
    expect(screen.queryByText('Įrašas 3')).not.toBeInTheDocument()
    expect(screen.getByText('Įrašas 1')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Slėpti įrašo 1 informaciją' }))
    expect(screen.queryByText('Įrašas 1')).not.toBeInTheDocument()
  })

  test('keeps details linked to the record across sorting and paging', () => {
    render(
      <RcSesTable
        {...props}
        selectionMode='multiple'
        renderRowDetails={(item) => `Įrašas ${item}`}
      />,
    )

    const toggle = screen.getByRole('button', { name: 'Rodyti įrašo 3 informaciją' })
    const detail = document.getElementById(toggle.getAttribute('aria-controls')!)
    expect(detail).not.toBeVisible()
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(detail).toBeVisible()
    expect(detail).toHaveTextContent('Įrašas 3')
    expect(detail?.querySelector('td')).toHaveAttribute('colspan', '3')
    expect(screen.getByRole('checkbox', { name: 'Pasirinkti 3' })).not.toBeChecked()

    fireEvent.click(screen.getByRole('button', { name: 'ID' }))
    expect(screen.queryByText('Įrašas 3')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Kitas puslapis' }))
    expect(screen.getByText('Įrašas 3')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Slėpti įrašo 3 informaciją' }))
    expect(screen.queryByText('Įrašas 3')).not.toBeInTheDocument()
  })
})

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
