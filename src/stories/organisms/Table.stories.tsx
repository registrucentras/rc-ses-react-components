import { Box } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { PlusIcon } from '@/assets/icons/phosphorIcons'
import RcSesButton from '@/components/common/Button'
import { usePaginationLayout } from '@/components/common/DataPagination/paginationModel'
import RcSesTable, {
  type RcSesTableColumn,
  RcSesTableDetailField,
  type RcSesTableProps,
  type RcSesTableSortDirection,
} from '@/components/common/Table'

interface RecordItem {
  id: string
  status: string
  variant: 'success' | 'warning' | 'error'
  expires: string
  amount: number
}

const data: RecordItem[] = [
  {
    id: 'IG-2026-0142',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2027-03-15',
    amount: 0,
  },
  {
    id: 'IG-2026-0098',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2026-12-31',
    amount: 0,
  },
  {
    id: 'IG-2026-0075',
    status: 'Laukia',
    variant: 'warning',
    expires: '2026-09-01',
    amount: 18.5,
  },
  {
    id: 'IG-2026-0033',
    status: 'Aktyvus',
    variant: 'success',
    expires: '2026-07-22',
    amount: 0,
  },
  {
    id: 'IG-2025-0876',
    status: 'Negaliojantis',
    variant: 'error',
    expires: '2025-12-31',
    amount: 18.5,
  },
]

const records = Array.from({ length: 97 }, (_, index) => ({
  ...data[index % data.length],
  id: `IG-2026-${String(142 - index).padStart(4, '0')}`,
}))

const columns: RcSesTableColumn<RecordItem>[] = [
  {
    key: 'id',
    label: 'Pavadinimas',
    isRowHeader: true,
    sortable: true,
    sortKey: 'id',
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
    sortKey: 'expires',
    renderCell: (item) => item.expires,
  },
  {
    key: 'amount',
    label: 'Suma',
    type: 'number',
    sortable: true,
    sortKey: (item) => item.amount,
    renderCell: (item) => `€ ${item.amount.toFixed(2).replace('.', ',')}`,
  },
]

function SelectionDemo(args: RcSesTableProps<RecordItem>) {
  const [ids, setIds] = useState<Set<string>>(() => new Set())
  return (
    <>
      <RcSesTable {...args} onSelectionChange={setIds} />
      <Box component='output' sx={{ display: 'block', mt: 2, overflowWrap: 'anywhere' }}>
        Pasirinkti įrašai ({ids.size}) {Array.from(ids).join(', ')}
      </Box>
    </>
  )
}

function ControlledSortingDemo({
  data: items,
  columns: demoColumns,
  ...args
}: RcSesTableProps<RecordItem>) {
  const [direction, setDirection] = useState<RcSesTableSortDirection>(null)
  const nextDirection = { asc: 'desc', desc: null } as const
  const orderedItems = direction
    ? [...items].sort((a, b) =>
        direction === 'asc' ? a.amount - b.amount : b.amount - a.amount,
      )
    : items

  return (
    <RcSesTable
      {...args}
      data={orderedItems}
      columns={demoColumns.map((column) => ({
        ...column,
        sortable: column.key === 'amount',
        sortDirection: column.key === 'amount' ? direction : null,
        onSortClick: () => setDirection(direction ? nextDirection[direction] : 'asc'),
      }))}
    />
  )
}

function ControlledPaginationDemo({
  data: items,
  columns: demoColumns,
  ...args
}: RcSesTableProps<RecordItem>) {
  const { pageSize } = usePaginationLayout()
  const [page, setPage] = useState(1)
  const start = (page - 1) * pageSize

  return (
    <RcSesTable
      {...args}
      data={items.slice(start, start + pageSize)}
      columns={demoColumns.map((column) => ({ ...column, sortable: false }))}
      pagination={{
        page,
        totalItems: items.length,
        onChange: setPage,
      }}
    />
  )
}

const meta = {
  title: 'Organisms/Table',
  component: RcSesTable<RecordItem>,
  tags: ['autodocs'],
  parameters: {
    viewport: {
      options: {
        mobile390: { name: 'Mobile 390', styles: { height: '844px', width: '390px' } },
      },
    },
    docs: {
      description: {
        component:
          'Use renderRowDetails to add expandable rows. RcSesTableDetailField displays a label and value. Use selectionMode to enable single or multiple row selection. onSelectionChange returns a Set of string IDs. In multiple mode the header checkbox selects all supplied records, including other local pages. Pass selectedKeys to control selection. The table sorts the full dataset before paging. By default it shows 10 rows on desktop and 5 on mobile. Set pagination to false to show all rows. For controlled pagination, supply the current page of rows and pagination with page, totalItems and onChange. Use sortable and sortKey for internal sorting or sortDirection and onSortClick for controlled sorting.',
      },
    },
  },
  args: {
    data,
    columns,
    ariaLabel: 'Įgaliojimai',
    getItemId: (item) => item.id,
    density: 'regular',
    selectionMode: 'none',
  },
  argTypes: {
    density: { control: 'radio', options: ['regular', 'compact'] },
    selectionMode: { control: 'radio', options: ['none', 'single', 'multiple'] },
    selectedKeys: { control: false },
    columns: { control: false },
    getItemId: { control: false },
    pagination: { control: 'object' },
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

export const Regular: Story = {}

export const SingleSelection: Story = {
  args: { selectionMode: 'single' },
  render: (args) => <SelectionDemo key={args.selectionMode} {...args} />,
}

export const MultipleSelection: Story = {
  args: { selectionMode: 'multiple' },
  render: (args) => <SelectionDemo key={args.selectionMode} {...args} />,
}

export const WithoutSelection: Story = {
  args: { selectionMode: 'none' },
}

export const ControlledSorting: Story = {
  render: (args) => <ControlledSortingDemo {...args} />,
}

export const Compact: Story = {
  args: { density: 'compact' },
}

export const UncontrolledPagination: Story = {
  args: { data: records, selectionMode: 'multiple' },
}

export const ControlledPagination: Story = {
  args: { data: records },
  render: (args) => <ControlledPaginationDemo {...args} />,
}

export const CustomPageSize: Story = {
  args: {
    data: records.slice(0, 23),
    density: 'compact',
    pagination: { defaultPage: 2, desktopPageSize: 5, mobilePageSize: 3 },
  },
}

export const WithoutPagination: Story = {
  args: { data: records.slice(0, 12), pagination: false },
}

export const MobilePagination: Story = {
  tags: ['viewport-390', '!autodocs'],
  globals: { viewport: { value: 'mobile390' } },
  args: {
    data: records.slice(0, 47),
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

export const RowStates: Story = {
  args: {
    data: data.slice(0, 3),
    selectionMode: 'multiple',
  },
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

interface Order {
  id: string
  number: string
  title: string
  date: string
  status: string
  variant: 'success' | 'warning' | 'info' | 'error'
  action: string
  company: string
  purpose: string
}

const orders: Order[] = [
  {
    id: '1',
    number: '-',
    title: 'Nekilnojamojo daikto įregistravimas',
    date: '2026-10-12',
    status: 'Reikia veiksmo',
    variant: 'warning',
    action: 'Įkelti dokumentus',
    company: 'UAB „Pavyzdys“',
    purpose: 'Nekilnojamojo daikto registracija',
  },
  {
    id: '7258454',
    number: '7258454',
    title: 'NS finansinių ataskaitų dokumentų užsakymas',
    date: '2026-10-02',
    status: 'Įvykdytas',
    variant: 'success',
    action: 'Atsisiųsti rezultatus',
    company: 'UAB „Pavyzdys“',
    purpose: 'Teisės aktuose nustatytoms funkcijoms atlikti',
  },
  {
    id: '7258412',
    number: '7258412',
    title: 'Nekilnojamojo turto registro išrašas',
    date: '2026-09-30',
    status: 'Vykdomas',
    variant: 'info',
    action: 'Peržiūrėti užsakymą',
    company: 'UAB „Pavyzdys“',
    purpose: 'Duomenų patikrinimas',
  },
  {
    id: '4',
    number: '-',
    title: 'Adreso istorijos užsakymas',
    date: '2026-09-28',
    status: 'Atmestas',
    variant: 'error',
    action: 'Užsakyti iš naujo',
    company: 'UAB „Pavyzdys“',
    purpose: 'Adreso patikslinimas',
  },
]

function ExpandableOrders({
  isRowExpandable,
  selectionMode = 'none',
}: Pick<RcSesTableProps<Order>, 'isRowExpandable' | 'selectionMode'>) {
  const { isMobile } = usePaginationLayout()
  const titleWidth = selectionMode === 'none' ? 300 : 252
  const numberColumn: RcSesTableColumn<Order> = {
    key: 'number',
    label: 'Prašymo numeris',
    width: 140,
    sortable: true,
    sortKey: 'number',
    renderCell: (order) => order.number,
  }
  const orderColumns: RcSesTableColumn<Order>[] = [
    ...(isMobile ? [] : [numberColumn]),
    {
      key: 'title',
      label: 'Pavadinimas',
      width: isMobile ? 136 : titleWidth,
      isRowHeader: true,
      sortable: !isMobile,
      sortKey: 'title',
      renderCell: (order) =>
        isMobile && order.id === '7258454'
          ? 'NS finansinių ataskaitų užsakymas'
          : order.title,
    },
    {
      key: 'date',
      label: isMobile ? 'Pateikta' : 'Pateikimo data',
      width: isMobile ? 120 : 140,
      sortable: true,
      sortKey: 'date',
      renderCell: (order) => order.date,
    },
    {
      key: 'status',
      label: 'Statusas',
      type: 'status',
      width: isMobile ? 160 : 152,
      renderCell: (order) => ({ label: order.status, variant: order.variant }),
    },
    {
      key: 'action',
      label: 'Veiksmai',
      type: 'action',
      align: 'left',
      width: isMobile ? 200 : 220,
      renderHeader: () => null,
      renderCell: (order) => (
        <RcSesButton size='small' variant='outlined' color='grey'>
          {order.action}
        </RcSesButton>
      ),
    },
  ]

  return (
    <Box sx={{ maxWidth: isMobile ? 358 : 1000 }}>
      <RcSesTable
        ariaLabel='Užsakymai'
        data={isMobile ? orders.slice(0, 3) : orders}
        columns={orderColumns}
        getItemId={(order) => order.id}
        selectionMode={selectionMode}
        isRowExpandable={isRowExpandable}
        defaultExpandedKeys={new Set(['7258454'])}
        renderRowDetails={(order) => (
          <>
            {isMobile && (
              <RcSesTableDetailField label='Prašymo numeris'>
                {order.number}
              </RcSesTableDetailField>
            )}
            <RcSesTableDetailField label='Juridinis asmuo'>
              {order.company}
              {!isMobile && ', 304000000'}
            </RcSesTableDetailField>
            {!isMobile && order.id === '7258454' && (
              <>
                <RcSesTableDetailField label='Laikotarpis, ataskaitų tipas'>
                  2016-01-01 - 2016-12-31, metinės finansinės ataskaitos
                </RcSesTableDetailField>
                <RcSesTableDetailField label='Pasirinkti dokumentai'>
                  Aiškinamasis raštas
                </RcSesTableDetailField>
              </>
            )}
            <RcSesTableDetailField label='Tikslas'>{order.purpose}</RcSesTableDetailField>
          </>
        )}
      />
    </Box>
  )
}

export const ExpandableRows: Story = {
  render: () => <ExpandableOrders />,
}

export const ExpandableRowsWithSelection: Story = {
  args: { selectionMode: 'multiple' },
  render: ({ selectionMode }) => <ExpandableOrders selectionMode={selectionMode} />,
}

export const PartiallyExpandableRows: Story = {
  render: () => <ExpandableOrders isRowExpandable={(order) => order.number !== '-'} />,
}

export const MobileExpandableRows: Story = {
  tags: ['viewport-390', '!autodocs'],
  globals: { viewport: { value: 'mobile390' } },
  render: () => <ExpandableOrders />,
}

export const MobileExpandableRowsWithSelection: Story = {
  ...ExpandableRowsWithSelection,
  tags: ['viewport-390', '!autodocs'],
  globals: { viewport: { value: 'mobile390' } },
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
