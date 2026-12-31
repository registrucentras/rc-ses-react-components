import { Box, Tab, TabProps } from '@mui/material'

import RcSesBadge from '../Badge'

export type RcSesTabProps = TabProps & { count?: number | null; idPrefix?: string }

function RcSesTab({ label, count, idPrefix = 'rc-ses-tab', ...props }: RcSesTabProps) {
  const hasCount = count != null
  const isTextLabel = typeof label === 'string' || typeof label === 'number'
  const ariaLabel = hasCount && isTextLabel ? `${label}, ${count}` : undefined

  return (
    <Tab
      id={`${idPrefix}--${props.value}`}
      aria-controls={`${idPrefix}-panel-${props.value}`}
      {...props}
      aria-label={props['aria-label'] ?? ariaLabel}
      label={
        hasCount ? (
          <Box component='span' className='RcSesTab-label'>
            {label}
            <Box component='span' className='RcSesTab-count'>
              <RcSesBadge
                label={String(count)}
                size='small'
                variant='neutral'
                showIcon={false}
              />
            </Box>
          </Box>
        ) : (
          label
        )
      }
    />
  )
}

export default RcSesTab
