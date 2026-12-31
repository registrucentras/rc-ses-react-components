import { Box } from '@mui/material'
import type { CSSProperties } from 'react'
import { useId, useState } from 'react'

import Tab from '@/components/common/Tabs/Tab'
import TabPanel from '@/components/common/Tabs/TabPanel'
import Tabs from '@/components/common/Tabs/Tabs'

const statuses = [
  { label: 'All', count: 17 },
  { label: 'Drafts', count: 3 },
  { label: 'Unavailable', count: 0, disabled: true },
  { label: 'Completed', count: 14 },
]

export default function TabsTokenPreview({ overrides = false }: { overrides?: boolean }) {
  const idPrefix = useId()
  const [value, setValue] = useState(0)
  return (
    <Box
      sx={{ maxWidth: '720px' }}
      style={
        overrides
          ? ({
              '--rc-color-surface-base': '#fffaf0',
              '--rc-color-border-focus': '#8c4014',
              '--rc-color-text-secondary': '#774625',
              '--rc-color-border-default': '#a56835',
              '--rc-color-border-subtle': '#c9ab8a',
              '--rc-color-text-default': '#542d16',
              '--rc-color-text-disabled': '#a38c7c',
              '--rc-radius-6': '12px',
            } as CSSProperties)
          : undefined
      }
    >
      <Tabs
        value={value}
        onChange={(_, next) => setValue(next)}
        aria-label='Order status'
        variant='scrollable'
        scrollButtons='auto'
      >
        {statuses.map((status) => (
          <Tab key={status.label} idPrefix={idPrefix} {...status} />
        ))}
      </Tabs>
      {statuses.map(({ label }, index) => (
        <TabPanel idPrefix={idPrefix} key={label} activeTab={value} index={index}>
          <Box sx={{ p: 3 }}>Content for tab {index + 1}</Box>
        </TabPanel>
      ))}
    </Box>
  )
}
