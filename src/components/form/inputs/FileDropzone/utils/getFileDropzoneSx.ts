import type { SxProps, Theme } from '@mui/material'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

export type StateType = 'Rest' | 'Hover' | 'Drag-over' | 'Focus' | 'Disabled' | 'Error'

const getBackgroundColor = (state: StateType): string => {
  if (state === 'Disabled') return colorTokens['surface-sunken']
  if (state === 'Drag-over') return colorTokens['surface-brand-subtle']
  return colorTokens['surface-base']
}

const getBorderColor = (state: StateType): string => {
  if (state === 'Error') return colorTokens['status-error-border']
  if (state === 'Disabled') return colorTokens['border-subtle']
  if (state === 'Hover' || state === 'Drag-over' || state === 'Focus') {
    return colorTokens['border-focus']
  }
  return colorTokens['border-default']
}

/**
 * Hover and focus are styled with CSS; the `Hover` and `Focus` states only come from
 * `forceState` in Storybook. The 2px focus border is 1px border + 1px inset shadow so
 * the layout does not shift.
 */
export function getFileDropzoneSx(state: StateType, hasError: boolean): SxProps<Theme> {
  const isInteractive = state !== 'Disabled'
  const focusColor = hasError
    ? colorTokens['border-focus-error']
    : colorTokens['border-focus']

  const hoverStyle = { borderColor: colorTokens['border-focus'] }
  const focusStyle = {
    borderStyle: 'solid',
    borderColor: focusColor,
    boxShadow: `inset 0 0 0 1px ${focusColor}`,
  }

  return {
    display: 'block',
    backgroundColor: getBackgroundColor(state),
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: getBorderColor(state),
    borderRadius: borderTokens['radius-input'],
    px: spacingRoleBasedTokens['space-32'],
    py: spacingRoleBasedTokens['space-24'],
    outline: 'none',
    cursor: isInteractive ? 'pointer' : 'default',
    transition:
      'border-color 0.2s ease-in-out, background-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
    ...(state === 'Rest' && { '&:hover': hoverStyle }),
    ...(isInteractive && { '&:focus-visible': focusStyle }),
    ...(state === 'Hover' && hoverStyle),
    ...(state === 'Focus' && focusStyle),
  }
}
