import { Box, BoxProps } from '@mui/material'

import normalizeSx from '@/components/utils/normalizeSx'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import '@/theme/tokens.css'

export interface DividerProps extends Omit<
  BoxProps,
  'children' | 'role' | 'aria-hidden' | 'aria-orientation'
> {
  inset?: 'none' | 16
  role?: 'separator'
}

export default function RcSesDivider({
  inset = 'none',
  role,
  sx,
  ...props
}: DividerProps) {
  return (
    <Box
      {...props}
      role={role}
      aria-hidden={role === 'separator' ? undefined : true}
      aria-orientation={role === 'separator' ? 'horizontal' : undefined}
      sx={[
        {
          position: 'relative',
          width: '100%',
          height: spacingRoleBasedTokens['space-16'],
          flexShrink: 0,
          margin: 0,
          padding: 0,
          border: 0,
          '&::after': {
            content: '""',
            position: 'absolute',
            top: spacingRoleBasedTokens['space-8'],
            insetInline: spacingRoleBasedTokens[inset === 16 ? 'space-16' : 'space-0'],
            height: borderTokens['stroke-1'],
            backgroundColor: colorTokens['border-subtle'],
            pointerEvents: 'none',
          },
        },
        ...normalizeSx(sx),
      ]}
    />
  )
}
