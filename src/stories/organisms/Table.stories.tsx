import { Box } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { PlusIcon } from '@/assets/icons/phosphorIcons'
import RcSesButton from '@/components/common/Button'
import RcSesTable, {
  type RcSesTableColumn,
  type RcSesTableProps,
} from '@/components/common/Table'
import RcSesSimpleCheckbox from '@/components/form/inputs/SimpleCheckbox'

interface RecordItem {
  id: string
  status: string
  variant: 'success' | 'warning' | 'error'
  expires: string
  amount: string
}

const data: RecordItem[] = [
  {
    id: 'IG-2026-0142',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2027-03-15',
    amount: '€ 0,00',
  },
  {
    id: 'IG-2026-0098',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2026-12-31',
    amount: '€ 0,00',
  },
  {
    id: 'IG-2026-0075',
    status: 'Laukia',
    variant: 'warning',
    expires: '2026-09-01',
    amount: '€ 18,50',
  },
  {
    id: 'IG-2026-0033',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2026-07-22',
    amount: '€ 0,00',
  },
  {
    id: 'IG-2025-0876',
    status: 'Negaliojantis',
    variant: 'error',
    expires: '2025-12-31',
    amount: '€ 18,50',
  },
]

const columns: RcSesTableColumn<RecordItem>[] = [
  {
    key: 'id',
    label: 'Pavadinimas',
    isRowHeader: true,
    sortable: true,
    renderCell: (item) => item.id,
  },
  {
    key: 'status',
    label: 'Statusas',
    type: 'status',
    renderCell: (item) => ({ label: item.status, variant: item.variant }),
  },
  {
    key: 'expires',
    label: 'Galiojimas',
    sortable: true,
    renderCell: (item) => item.expires,
  },
  {
    key: 'amount',
    label: 'Suma',
    type: 'number',
    sortable: true,
    renderCell: (item) => item.amount,
  },
]

function TableDemo({ columns: demoColumns, ...args }: RcSesTableProps<RecordItem>) {
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' }>()
  const selection: RcSesTableColumn<RecordItem> = {
    key: 'selection',
    label: 'Pasirinkimas',
    type: 'checkbox',
    renderHeader: () => null,
    renderCell: ({ id }) => (
      <RcSesSimpleCheckbox slotProps={{ input: { 'aria-label': `Pasirinkti ${id}` } }} />
    ),
  }

  return (
    <RcSesTable
      {...args}
      columns={[
        selection,
        ...demoColumns.map((column) => ({
          ...column,
          sortDirection: sort?.key === column.key ? sort.direction : null,
          onSortClick: (key: string) => {
            if (sort?.key !== key) setSort({ key, direction: 'asc' })
            else if (sort.direction === 'asc') setSort({ key, direction: 'desc' })
            else setSort(undefined)
          },
        })),
      ]}
    />
  )
}

const meta = {
  title: 'Organisms/Table',
  component: RcSesTable<RecordItem>,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Hovering over a row takes precedence over its selected background. A row is selected only while it contains a checked checkbox. The caller controls sort indicators. Use regular density for controls and compact density for read-only data.',
      },
    },
  },
  args: {
    data,
    columns,
    ariaLabel: 'Įgaliojimai',
    getItemId: (item) => item.id,
    density: 'regular',
  },
  argTypes: {
    density: { control: 'radio', options: ['regular', 'compact'] },
    columns: { control: false },
    getItemId: { control: false },
  },
  decorators: [
    (Story) => (
      <Box sx={{ maxWidth: 1000 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof RcSesTable<RecordItem>>

export default meta
type Story = StoryObj<typeof meta>

export const Regular: Story = {
  render: (args) => <TableDemo {...args} />,
}

export const Compact: Story = {
  args: { density: 'compact' },
}

export const RowStates: Story = {
  args: {
    data: data.slice(0, 3),
  },
  render: (args) => <TableDemo {...args} />,
}

export const HeaderVariants: Story = {
  args: {
    data: data.slice(0, 1),
    columns: [
      columns[0],
      { ...columns[1], align: 'center' },
      { ...columns[2], align: 'center', sortDirection: 'asc' },
      { ...columns[3], sortDirection: 'desc' },
    ],
  },
}

function CellTypesDemo({ columns: demoColumns, ...args }: RcSesTableProps<RecordItem>) {
  const [expandedId, setExpandedId] = useState<string>()
  const expandColumn: RcSesTableColumn<RecordItem> = {
    key: 'expand',
    type: 'expand',
    label: 'Išskleidimas',
    renderHeader: () => null,
    renderCell: ({ id }) => {
      const expanded = id === expandedId
      return {
        expanded,
        ariaLabel: `${expanded ? 'Suskleisti' : 'Išskleisti'} ${id}`,
        onClick: () => setExpandedId(expanded ? undefined : id),
      }
    },
  }

  return <RcSesTable {...args} columns={[expandColumn, ...demoColumns]} />
}

export const CellTypes: Story = {
  args: {
    data: data.slice(0, 2),
    columns: [
      {
        key: 'person',
        type: 'avatar-text',
        label: 'Asmuo',
        renderCell: () => ({ name: 'Jonas Petraitis', subtitle: 'jonas@example.lt' }),
      },
      columns[1],
      {
        key: 'custom',
        type: 'custom',
        label: 'Pastabos',
        renderCell: () => (
          <span>
            Patikrinta
            <br />
            Duomenys galioja
          </span>
        ),
      },
      {
        key: 'action',
        type: 'action',
        width: 60,
        label: 'Veiksmai',
        renderHeader: () => null,
        renderCell: ({ id }) => (
          <RcSesButton size='small' variant='link' iconOnly aria-label={`Pridėti ${id}`}>
            <PlusIcon size={20} aria-hidden />
          </RcSesButton>
        ),
      },
    ],
  },
  render: (args) => <CellTypesDemo {...args} />,
}

export const FixedFirstColumn: Story = {
  args: {
    columns: columns.map((column, index) => ({
      ...column,
      fixedEdge: index === 0,
      width: index === 0 ? 136 : 160,
    })),
  },
  render: (args) => (
    <Box sx={{ maxWidth: 358 }}>
      <RcSesTable {...args} />
    </Box>
  ),
}
