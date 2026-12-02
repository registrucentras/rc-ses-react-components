import { Paper, type SxProps, type Theme, styled } from '@mui/material'
import React, { ReactNode } from 'react'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { effectTokens } from '@/theme/effectTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

export interface MenuPanelProps {
  children: ReactNode
  testId?: string
  role?: 'menu' | 'listbox'
  sx?: SxProps<Theme>
}

const StyledPanel = styled(Paper)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: spacingRoleBasedTokens['space-4'],
  padding: spacingRoleBasedTokens['space-8'],
  backgroundColor: colorTokens['surface-base'],
  border: `${borderTokens['stroke-1']} solid ${colorTokens['border-subtle']}`,
  borderRadius: borderTokens['radius-8'],
  boxShadow: effectTokens['elevation-md'],
}))

const MenuPanel = React.forwardRef<HTMLDivElement, MenuPanelProps>(
  ({ children, testId, role = 'listbox', sx }, ref) => (
    <StyledPanel ref={ref} data-testid={testId} role={role} sx={sx}>
      {children}
    </StyledPanel>
  ),
)

export default MenuPanel
