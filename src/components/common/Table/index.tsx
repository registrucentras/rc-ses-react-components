import {
  Box,
  ButtonBase,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import { CaretUpDownIcon } from '@phosphor-icons/react'
import {
  Fragment,
  type Key,
  type ReactNode,
  useCallback,
  useId,
  useMemo,
  useState,
} from 'react'
import { useTranslation } from 'react-i18next'

import {
  CaretDownBoldIcon,
  CaretDownIcon,
  CaretUpBoldIcon,
  CaretUpIcon,
} from '@/assets/icons/phosphorIcons'
import RcSesAvatar from '@/components/common/Avatar'
import RcSesBadge, { type RcSesBadgeProps } from '@/components/common/Badge'
import RcSesButton from '@/components/common/Button'
import DataPagination, {
  type DataPaginationProps,
} from '@/components/common/DataPagination'
import {
  clampPage,
  usePaginationLayout,
} from '@/components/common/DataPagination/paginationModel'
import RcSesSimpleCheckbox from '@/components/form/inputs/SimpleCheckbox'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens as space } from '@/theme/spacingRoleBasedTokens'
import '@/theme/tokens.css'
import { typographyTokens as typography } from '@/theme/typographyTokens'

export type RcSesTableDensity = 'regular' | 'compact'
export type RcSesTableSelectionMode = 'none' | 'single' | 'multiple'
export type RcSesTableSortDirection = 'asc' | 'desc' | null
export type RcSesTableCellType =
  | 'text'
  | 'number'
  | 'status'
  | 'avatar-text'
  | 'action'
  | 'checkbox'
  | 'custom'
  | 'expand'
  | 'expanded'

type Alignment = 'left' | 'center' | 'right'
type CellRenderer<T, Value> = (item: T, index: number) => Value

type CellContent<T> =
  | {
      type?: 'text' | 'number' | 'action' | 'checkbox' | 'custom'
      renderCell: CellRenderer<T, ReactNode>
    }
  | {
      type: 'status'
      renderCell: CellRenderer<
        T,
        {
          label: string
          variant: Exclude<RcSesBadgeProps['variant'], 'error-count'>
        }
      >
    }
  | {
      type: 'avatar-text'
      renderCell: CellRenderer<T, { name: string; subtitle?: string }>
    }
  | {
      type: 'expand' | 'expanded'
      renderCell: CellRenderer<
        T,
        { ariaLabel: string; onClick: () => void; expanded?: boolean }
      >
    }

export type RcSesTableColumn<T> = CellContent<T> & {
  key: string
  label: string
  renderHeader?: () => ReactNode
  isRowHeader?: boolean
  align?: Alignment
  width?: number | string
  /** Pin the first column during horizontal scrolling. */
  fixedEdge?: boolean
  sortable?: boolean
  /** Field or value accessor used for internal sorting. */
  sortKey?: keyof T | ((item: T) => string | number)
  /** Set to asc, desc or null when the caller controls the order of data. */
  sortDirection?: RcSesTableSortDirection
  onSortClick?: (key: string) => void
}

export type RcSesTablePagination = Pick<
  DataPaginationProps,
  'desktopPageSize' | 'mobilePageSize' | 'onPageSizeChange' | 'isLoading'
> &
  (
    | {
        /** The table slices the complete data array. */
        defaultPage?: number
        page?: never
        totalItems?: never
        onChange?: (page: number) => void
      }
    | {
        /** Supply only the rows for the current page. */
        page: number
        totalItems: number
        onChange: (page: number) => void
        defaultPage?: never
      }
  )

export interface RcSesTableProps<T> {
  data: readonly T[]
  columns: readonly RcSesTableColumn<T>[]
  getItemId: (item: T) => Key
  /** Accessible row name for selection and expansion, e.g. for custom JSX cells. */
  getRowLabel?: CellRenderer<T, string>
  ariaLabel: string
  density?: RcSesTableDensity
  /** Adds a selection column. Defaults to none. */
  selectionMode?: RcSesTableSelectionMode
  /** Pass a set to control selection externally. IDs are stringified getItemId values. */
  selectedKeys?: ReadonlySet<string>
  onSelectionChange?: (selectedIds: Set<string>) => void
  /** Renders the full-width detail row when a record is expanded. */
  renderRowDetails?: CellRenderer<T, ReactNode>
  /** Limit expansion to matching records. Defaults to all rows with renderRowDetails. */
  isRowExpandable?: CellRenderer<T, boolean>
  /** Initially expanded, stringified getItemId values. */
  defaultExpandedKeys?: ReadonlySet<string>
  /** Enabled by default. Pass false to display all rows. */
  pagination?: boolean | RcSesTablePagination
  className?: string
}

const defaultAlignment: Record<RcSesTableCellType, Alignment> = {
  text: 'left',
  number: 'right',
  status: 'left',
  'avatar-text': 'left',
  action: 'right',
  checkbox: 'center',
  custom: 'left',
  expand: 'left',
  expanded: 'left',
}

const sortIcons = {
  asc: CaretUpBoldIcon,
  desc: CaretDownBoldIcon,
  sortable: CaretUpDownIcon,
}

const headerCornerRadius = `calc(${borderTokens['radius-8']} - ${borderTokens['border-default']})`

interface SortState {
  key: string
  direction: 'asc' | 'desc'
}

function sortRows<T>(
  data: readonly T[],
  sortKey: RcSesTableColumn<T>['sortKey'],
  direction: RcSesTableSortDirection,
) {
  if (sortKey === undefined || !direction) return data

  const getValue = typeof sortKey === 'function' ? sortKey : (item: T) => item[sortKey]
  return [...data].sort((a, b) => {
    const left = getValue(a)
    const right = getValue(b)
    if (left === right) return 0
    const result = left < right ? -1 : 1
    return direction === 'asc' ? result : -result
  })
}

function HeaderCell<T>({
  column,
  sortDirection,
  onSort,
}: {
  column: RcSesTableColumn<T>
  sortDirection: RcSesTableSortDirection
  onSort: () => void
}) {
  const { align = defaultAlignment[column.type ?? 'text'], label, sortable } = column
  const content = column.renderHeader ? column.renderHeader() : label
  const direction = sortable && sortDirection ? sortDirection : false
  const SortIcon = sortIcons[sortDirection ?? 'sortable']

  return (
    <TableCell
      scope='col'
      align={align}
      sortDirection={direction}
      aria-label={label}
      data-fixed-edge={column.fixedEdge}
      sx={{
        padding: 0,
        ...(sortable && {
          '&:hover': { backgroundColor: colorTokens['surface-sunken'] },
        }),
        '&:first-child': { borderTopLeftRadius: headerCornerRadius },
        '&:last-child': { borderTopRightRadius: headerCornerRadius },
      }}
    >
      {sortable ? (
        <ButtonBase
          type='button'
          onClick={onSort}
          aria-label={label}
          sx={{
            width: '100%',
            height: '100%',
            borderRadius: 'inherit',
            padding: 'var(--rc-table-padding)',
            gap: space['space-8'],
            justifyContent: align,
            flexDirection: align === 'right' ? 'row-reverse' : 'row',
            textAlign: align,
            font: 'inherit',
            color: direction ? colorTokens['text-link'] : 'inherit',
            '&:focus-visible': {
              outline: `${borderTokens['border-focus']} solid ${colorTokens['border-focus']}`,
              outlineOffset: `calc(-1 * ${borderTokens['border-focus']})`,
            },
          }}
        >
          {content}
          <SortIcon size={12} weight='bold' aria-hidden style={{ flexShrink: 0 }} />
        </ButtonBase>
      ) : (
        <Box sx={{ padding: 'var(--rc-table-padding)' }}>{content}</Box>
      )}
    </TableCell>
  )
}

export function RcSesTableDetailField({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <Box
      component='dl'
      sx={{ m: 0, width: { xs: '100%', md: '12.5rem' }, maxWidth: '100%' }}
    >
      <Box
        component='dt'
        sx={{
          color: colorTokens['text-secondary'],
          fontSize: typography['font-size-body-small'],
          lineHeight: typography['line-height-body-small'],
        }}
      >
        {label}
      </Box>
      <Box component='dd' sx={{ m: 0, mt: space['space-2'] }}>
        {children}
      </Box>
    </Box>
  )
}

interface ExpandButtonProps {
  ariaLabel: string
  expanded: boolean
  onClick: () => void
  controls?: string
}

function ExpandButton({ ariaLabel, expanded, onClick, controls }: ExpandButtonProps) {
  const Icon = expanded ? CaretUpIcon : CaretDownIcon
  return (
    <RcSesButton
      variant='link'
      size='small'
      iconOnly
      aria-label={ariaLabel}
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onClick}
      sx={{ '&.MuiButton-root': { justifyContent: 'flex-start', paddingLeft: 0 } }}
    >
      <Icon size={20} aria-hidden />
    </RcSesButton>
  )
}

function renderContent<T>(column: RcSesTableColumn<T>, item: T, index: number) {
  switch (column.type) {
    case 'status':
      return (
        <RcSesBadge {...column.renderCell(item, index)} size='small' showIcon={false} />
      )
    case 'avatar-text': {
      const { name, subtitle } = column.renderCell(item, index)
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: space['space-8'] }}>
          <RcSesAvatar type='person' name={name} />
          <Box>
            {name}
            {subtitle && (
              <Box
                sx={{
                  color: colorTokens['text-secondary'],
                  fontSize: typography['font-size-body-caption'],
                  lineHeight: typography['line-height-body-caption'],
                }}
              >
                {subtitle}
              </Box>
            )}
          </Box>
        </Box>
      )
    }
    case 'expand':
    case 'expanded': {
      const {
        ariaLabel,
        onClick,
        expanded = column.type === 'expanded',
      } = column.renderCell(item, index)
      return <ExpandButton ariaLabel={ariaLabel} expanded={expanded} onClick={onClick} />
    }
    default:
      return column.renderCell(item, index)
  }
}

export default function RcSesTable<T>({
  data,
  columns,
  getItemId,
  getRowLabel,
  ariaLabel,
  density = 'regular',
  selectionMode = 'none',
  selectedKeys,
  onSelectionChange,
  renderRowDetails,
  isRowExpandable,
  defaultExpandedKeys,
  pagination = true,
  className,
}: RcSesTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(null)
  const tableId = useId()
  const [expandedKeys, setExpandedKeys] = useState(() => new Set(defaultExpandedKeys))
  const expansionColumn =
    renderRowDetails &&
    columns.find(
      (column): column is Extract<RcSesTableColumn<T>, { type: 'expand' | 'expanded' }> =>
        column.type === 'expand' || column.type === 'expanded',
    )
  const contentColumns = expansionColumn
    ? columns.filter((column) => column !== expansionColumn)
    : columns

  function toggleDetails(id: string) {
    setExpandedKeys((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  const { t } = useTranslation('input', { keyPrefix: 'components.RcSesTable' })
  const [selection, setSelection] = useState(() => ({
    mode: selectionMode,
    keys: new Set<string>(),
  }))
  if (selection.mode !== selectionMode) {
    setSelection({ mode: selectionMode, keys: new Set() })
  }
  const selected = selectedKeys ?? selection.keys
  const hasSelection = selectionMode !== 'none'
  const selectableIds = useMemo(
    () =>
      selectionMode === 'multiple' ? data.map((item) => String(getItemId(item))) : [],
    [data, getItemId, selectionMode],
  )
  const allSelected =
    selectableIds.length > 0 && selectableIds.every((id) => selected.has(id))
  const partiallySelected = !allSelected && selectableIds.some((id) => selected.has(id))

  function updateSelection(keys: Set<string>) {
    if (selectedKeys === undefined) setSelection({ mode: selectionMode, keys })
    onSelectionChange?.(new Set(keys))
  }

  function toggleSelection(id: string, checked: boolean) {
    const next = selectionMode === 'single' ? new Set<string>() : new Set(selected)
    if (checked) next.add(id)
    else next.delete(id)
    updateSelection(next)
  }

  function toggleAll(checked: boolean) {
    const next = new Set(selected)
    selectableIds.forEach((id) => {
      if (checked) next.add(id)
      else next.delete(id)
    })
    updateSelection(next)
  }

  const options = typeof pagination === 'object' ? pagination : undefined
  const [page, setPage] = useState(options?.defaultPage ?? 1)
  const { pageSize, isMobile } = usePaginationLayout(
    options?.desktopPageSize,
    options?.mobilePageSize,
  )
  const controlled = options?.page !== undefined
  const totalItems = options?.totalItems ?? data.length
  const currentPage = options?.page ?? clampPage(page, Math.ceil(totalItems / pageSize))
  const inlineExpansion = !!renderRowDetails && isMobile && contentColumns.length > 0
  const hasExpandColumn = !!renderRowDetails && !inlineExpansion
  const dataColumns = inlineExpansion
    ? contentColumns.map((column, index) => ({
        ...column,
        width: column.width ?? (index === 0 ? 136 : 160),
        fixedEdge: index === 0,
      }))
    : contentColumns
  const activeColumn = dataColumns.find((column) => column.key === sort?.key)
  const rowHeader = dataColumns.find((column) => column.isRowHeader)
  const labelColumn =
    rowHeader ?? dataColumns.find((column) => !column.type || column.type === 'text')
  const labelIndex = labelColumn ? dataColumns.indexOf(labelColumn) : -1
  const internalSort = activeColumn?.sortable && activeColumn.sortDirection === undefined
  const sortKey = internalSort ? activeColumn.sortKey : undefined
  const direction = internalSort ? (sort?.direction ?? null) : null
  const rows = useMemo(
    () => sortRows(data, sortKey, direction),
    [data, sortKey, direction],
  )
  const start = (currentPage - 1) * pageSize
  const visibleRows =
    pagination && !controlled ? rows.slice(start, start + pageSize) : rows

  const onChange = options?.onChange
  const handlePageChange = useCallback(
    (nextPage: number) => {
      if (!controlled) setPage(nextPage)
      onChange?.(nextPage)
    },
    [controlled, onChange],
  )

  function handleSort(column: RcSesTableColumn<T>) {
    column.onSortClick?.(column.key)
    if (pagination && !controlled && currentPage !== 1) handlePageChange(1)
    if (column.sortDirection !== undefined) {
      setSort(null)
      return
    }

    setSort((current) => {
      if (current?.key !== column.key) return { key: column.key, direction: 'asc' }
      if (current.direction === 'asc') return { key: column.key, direction: 'desc' }
      return null
    })
  }

  const compact = density === 'compact' && !renderRowDetails
  const border = `${borderTokens['border-default']} solid ${colorTokens['border-subtle']}`

  return (
    <Box
      className={className}
      sx={{
        border,
        borderRadius: borderTokens['radius-8'],
        backgroundColor: colorTokens['surface-base'],
        overflow: 'hidden',
      }}
    >
      <TableContainer sx={{ containerType: 'inline-size' }}>
        <Table
          aria-label={ariaLabel}
          sx={{
            '--rc-table-padding': `${compact ? space['space-8'] : space['space-12']} ${space['space-12']}`,
            tableLayout: 'fixed',
            borderCollapse: 'separate',
            borderSpacing: 0,
            '& > .MuiTableHead-root > tr': {
              border: 0,
              backgroundColor: colorTokens['surface-base'],
            },
            '& .MuiTableCell-root': {
              border: 0,
              backgroundColor: 'inherit',
              fontFamily: typography['font-family'],
              fontWeight: typography['font-weight-regular'],
              letterSpacing: 0,
              overflowWrap: 'anywhere',
              verticalAlign: 'middle',
            },
            '& .MuiTableCell-head': {
              height: compact ? '2.25rem' : '2.75rem',
              color: colorTokens['text-secondary'],
              fontSize: typography['font-size-body-small'],
              lineHeight: typography['line-height-body-small'],
              boxShadow: `inset 0 -1px ${colorTokens['border-default']}`,
            },
            '& .MuiTableCell-body': {
              color: colorTokens['text-default'],
              fontSize: typography['font-size-body-regular'],
              lineHeight: typography['line-height-body-regular'],
            },
            '& > .MuiTableBody-root > tr:not([data-detail])': {
              height: compact ? '2.375rem' : '3.75rem',
              backgroundColor: colorTokens['surface-base'],
              '&:hover': {
                backgroundColor: colorTokens['surface-sunken'],
              },
              '&:not(:hover):has(input[type="checkbox"]:checked)': {
                backgroundColor: colorTokens['surface-brand-subtle'],
              },
            },
            '& > .MuiTableBody-root > tr[data-divider]:not([data-detail]) > *': {
              boxShadow: `inset 0 -1px ${colorTokens['border-subtle']}`,
            },
            '& > .MuiTableBody-root > tr[data-detail][data-divider] > td': {
              borderBottom: border,
            },
            '& [data-fixed-edge="true"]:first-child, & [data-fixed-edge="true"] + [data-fixed-edge="true"]':
              {
                position: 'sticky',
                left: 0,
                zIndex: 1,
                '& + [data-fixed-edge="true"]': { left: space['space-48'] },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: '0 0 0 auto',
                  width: borderTokens['border-default'],
                  backgroundColor: colorTokens['border-default'],
                },
              },
          }}
        >
          <colgroup>
            {hasSelection && <col style={{ width: space['space-48'] }} />}
            {hasExpandColumn && <col style={{ width: space['space-48'] }} />}
            {dataColumns.map(({ key, width, type }) => (
              <col
                key={key}
                style={{
                  width:
                    width ??
                    (type === 'checkbox' || type === 'expand' || type === 'expanded'
                      ? space['space-48']
                      : undefined),
                }}
              />
            ))}
          </colgroup>
          <TableHead>
            <TableRow>
              {hasSelection && (
                <TableCell
                  scope='col'
                  align='center'
                  aria-label={t('selection')}
                  data-fixed-edge={inlineExpansion}
                  sx={{ padding: 0 }}
                >
                  {selectionMode === 'multiple' && (
                    <RcSesSimpleCheckbox
                      checked={allSelected}
                      indeterminate={partiallySelected}
                      disabled={selectableIds.length === 0}
                      slotProps={{ input: { 'aria-label': t('selectAll') } }}
                      onChange={(_, checked) => toggleAll(checked)}
                      sx={{ padding: 0 }}
                    />
                  )}
                </TableCell>
              )}
              {hasExpandColumn && (
                <TableCell scope='col' aria-label={t('details')} sx={{ padding: 0 }} />
              )}
              {dataColumns.map((column) => (
                <HeaderCell
                  key={column.key}
                  column={column}
                  sortDirection={
                    column === activeColumn && internalSort
                      ? direction
                      : (column.sortDirection ?? null)
                  }
                  onSort={() => handleSort(column)}
                />
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((item, index) => {
              const id = String(getItemId(item))
              const rowIndex = pagination && !controlled ? start + index : index
              const cellContents = dataColumns.map((column) =>
                renderContent(column, item, rowIndex),
              )
              const detailId = `${tableId}-detail-${encodeURIComponent(id)}`
              const canExpand =
                !!renderRowDetails && (isRowExpandable?.(item, rowIndex) ?? true)
              const labelContent = cellContents[labelIndex]
              const cellText =
                typeof labelContent === 'string' || typeof labelContent === 'number'
                  ? String(labelContent).trim()
                  : ''
              const rowLabel =
                (hasSelection || canExpand
                  ? getRowLabel?.(item, rowIndex).trim()
                  : undefined) ||
                cellText ||
                id
              const customToggle = canExpand
                ? expansionColumn?.renderCell(item, rowIndex)
                : undefined
              const expanded = customToggle
                ? (customToggle.expanded ?? expansionColumn?.type === 'expanded')
                : canExpand && expandedKeys.has(id)
              const toggle = canExpand && (
                <ExpandButton
                  ariaLabel={
                    customToggle?.ariaLabel ??
                    t(expanded ? 'collapseRow' : 'expandRow', { label: rowLabel })
                  }
                  expanded={expanded}
                  controls={detailId}
                  onClick={customToggle?.onClick ?? (() => toggleDetails(id))}
                />
              )
              const hasNextRow = index < visibleRows.length - 1
              return (
                <Fragment key={id}>
                  <TableRow
                    data-divider={(hasNextRow && !expanded) || undefined}
                    aria-selected={hasSelection ? selected.has(id) : undefined}
                  >
                    {hasSelection && (
                      <TableCell
                        align='center'
                        data-fixed-edge={inlineExpansion}
                        sx={{ padding: 0 }}
                      >
                        <RcSesSimpleCheckbox
                          checked={selected.has(id)}
                          slotProps={{
                            input: { 'aria-label': t('selectRow', { label: rowLabel }) },
                          }}
                          onChange={(_, checked) => toggleSelection(id, checked)}
                          sx={{ padding: 0 }}
                        />
                      </TableCell>
                    )}
                    {hasExpandColumn && (
                      <TableCell sx={{ padding: 0, pl: space['space-12'] }}>
                        {toggle}
                      </TableCell>
                    )}
                    {dataColumns.map((column, columnIndex) => (
                      <TableCell
                        key={column.key}
                        component={column.isRowHeader ? 'th' : 'td'}
                        scope={column.isRowHeader ? 'row' : undefined}
                        align={column.align ?? defaultAlignment[column.type ?? 'text']}
                        data-fixed-edge={column.fixedEdge}
                        sx={{
                          padding: 'var(--rc-table-padding)',
                          ...(column.type === 'checkbox' && {
                            '& > .MuiCheckbox-root': { padding: 0 },
                          }),
                          ...(column.type === 'expand' || column.type === 'expanded'
                            ? { paddingRight: 0 }
                            : {}),
                        }}
                      >
                        {canExpand && inlineExpansion && columnIndex === 0 ? (
                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-start',
                              gap: space['space-4'],
                              fontSize: typography['font-size-body-small'],
                              lineHeight: typography['line-height-body-small'],
                            }}
                          >
                            {toggle}
                            {cellContents[columnIndex]}
                          </Box>
                        ) : (
                          cellContents[columnIndex]
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                  {canExpand && renderRowDetails && (
                    <TableRow
                      id={detailId}
                      data-detail
                      data-divider={hasNextRow || undefined}
                      hidden={!expanded}
                      sx={{
                        display: expanded ? 'table-row' : 'none',
                        backgroundColor: colorTokens['surface-sunken'],
                      }}
                    >
                      <TableCell
                        colSpan={
                          dataColumns.length +
                          Number(hasSelection) +
                          Number(hasExpandColumn)
                        }
                        sx={{ padding: 0 }}
                      >
                        {expanded && (
                          <Box
                            sx={{
                              position: 'sticky',
                              left: 0,
                              width: '100cqw',
                              maxWidth: '100%',
                              boxSizing: 'border-box',
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'flex-start',
                              columnGap: isMobile ? space['space-12'] : space['space-24'],
                              rowGap: isMobile ? space['space-12'] : space['space-16'],
                              pt: space['space-16'],
                              pb: space['space-24'],
                              pr: space['space-12'],
                              pl: isMobile
                                ? space['space-12']
                                : `calc(${space['space-48']} * ${hasSelection ? 2 : 1} + ${space['space-12']})`,
                            }}
                          >
                            {renderRowDetails(item, rowIndex)}
                          </Box>
                        )}
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            borderTop: border,
            px: space['space-16'],
            py: space['space-12'],
            '&:empty': { display: 'none' },
          }}
        >
          <DataPagination
            totalItems={totalItems}
            page={currentPage}
            onChange={handlePageChange}
            desktopPageSize={options?.desktopPageSize}
            mobilePageSize={options?.mobilePageSize}
            onPageSizeChange={options?.onPageSizeChange}
            isLoading={options?.isLoading}
          />
        </Box>
      )}
    </Box>
  )
}
