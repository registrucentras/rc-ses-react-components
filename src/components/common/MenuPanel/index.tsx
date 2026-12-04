import { Paper, type SxProps, type Theme, styled } from '@mui/material'
import React, { ReactNode } from 'react'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { effectTokens } from '@/theme/effectTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

export interface MenuPanelProps {
  children: ReactNode
  id?: string
  testId?: string
  role?: 'menu' | 'listbox'
  ariaLabel?: string
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>
  borderLess?: boolean
  sx?: SxProps<Theme>
}

const StyledPanel = styled(Paper)<{ borderLess?: boolean }>(({ borderLess }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: spacingRoleBasedTokens['space-4'],
  padding: spacingRoleBasedTokens['space-8'],
  ...(borderLess
    ? { boxShadow: 'none' }
    : {
        backgroundColor: colorTokens['surface-base'],
        border: `${borderTokens['stroke-1']} solid ${colorTokens['border-subtle']}`,
        borderRadius: borderTokens['radius-8'],
        boxShadow: effectTokens['elevation-md'],
      }),
}))

const MenuPanel = React.forwardRef<HTMLDivElement, MenuPanelProps>(
  (
    {
      children,
      id,
      testId,
      role = 'listbox',
      ariaLabel,
      onKeyDown,
      borderLess = false,
      sx,
    },
    ref,
  ) => (
    <StyledPanel
      ref={ref}
      id={id}
      data-testid={testId}
      role={role}
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      borderLess={borderLess}
      sx={sx}
    >
      {children}
    </StyledPanel>
  ),
)

export default MenuPanel
