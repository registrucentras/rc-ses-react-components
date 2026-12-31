import { Components } from '@mui/material'

import { borderTokens } from '../borderTokens'
import { colorTokens } from '../colorTokens'
import { spacingRoleBasedTokens as space } from '../spacingRoleBasedTokens'
import { typographyTokens as type } from '../typographyTokens'

const MuiTab: Components['MuiTab'] = {
  defaultProps: { disableRipple: true },
  styleOverrides: {
    root: {
      minWidth: 0,
      maxWidth: 'none',
      minHeight: '3.25rem',
      padding: `0 ${space['space-2']} ${borderTokens['stroke-2']}`,
      '& .RcSesTab-label': {
        display: 'inline-flex',
        alignItems: 'center',
        columnGap: space['space-4'],
      },
      '& .RcSesTab-count': {
        display: 'inline-flex',
        flexShrink: 0,
        '& > *': {
          boxSizing: 'border-box',
          minWidth: '1.625rem',
        },
      },
      '&:not(.MuiTab-wrapped):not(.MuiTab-fullWidth)': { whiteSpace: 'nowrap' },
      textTransform: 'none',
      color: colorTokens['text-secondary'],
      fontSize: type['font-size-body-large'],
      fontWeight: type['font-weight-body-large'],
      lineHeight: type['line-height-body-large'],
      '[data-rc-tabs-size="compact"] &': {
        minHeight: '2.75rem',
        fontSize: type['font-size-body-regular'],
        fontWeight: type['font-weight-body-regular'],
        lineHeight: type['line-height-body-regular'],
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        insetInline: space['space-2'],
        bottom: 0,
        height: borderTokens['stroke-2'],
      },
      '&:hover': {
        color: colorTokens['text-default'],
        '&::after': { backgroundColor: colorTokens['border-default'] },
      },
      '&.Mui-selected': {
        color: colorTokens['text-default'],
        '&::after': { backgroundColor: colorTokens['border-focus'] },
      },
      '&.Mui-focusVisible': {
        borderRadius: borderTokens['radius-4'],
        outline: `${borderTokens['stroke-2']} solid ${colorTokens['border-focus']}`,
        outlineOffset: 0,
      },
      '&.Mui-disabled': {
        color: colorTokens['text-disabled'],
        '& .RcSesTab-count > *': {
          color: 'inherit',
          borderColor: colorTokens['border-subtle'],
        },
        '&.Mui-selected::after': { backgroundColor: colorTokens['border-subtle'] },
      },
    },
  },
}

export default MuiTab
