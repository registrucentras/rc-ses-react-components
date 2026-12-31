import { Box } from '@mui/material'
import React from 'react'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'

interface Props {
  idPrefix?: string
  activeTab: number | string
  children?: React.ReactNode
  index: number | string
}
function RcSesTabPanel({
  activeTab,
  children,
  index,
  idPrefix = 'rc-ses-tab',
  ...rest
}: Props) {
  return (
    <Box
      role='tabpanel'
      hidden={activeTab !== index}
      id={`${idPrefix}-panel-${index}`}
      tabIndex={0}
      aria-labelledby={`${idPrefix}--${index}`}
      sx={{
        backgroundColor: colorTokens['surface-base'],
        borderBottomLeftRadius: borderTokens['radius-6'],
        borderBottomRightRadius: borderTokens['radius-6'],
      }}
      {...rest}
    >
      {activeTab === index && children}
    </Box>
  )
}

export default RcSesTabPanel
