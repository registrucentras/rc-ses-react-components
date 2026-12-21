import { Components } from '@mui/material'

import { borderTokens } from '../borderTokens'
import { colorPrimitiveVars, colorTokens } from '../colorTokens'
import { typographyTokens } from '../typographyTokens'

const MuiPagination: Components['MuiPagination'] = {
  defaultProps: {
    hidePrevButton: true,
    hideNextButton: true,
  },
}

const MuiPaginationItem: Components['MuiPaginationItem'] = {
  styleOverrides: {
    root: {
      margin: 0,
      borderRadius: borderTokens['radius-button'],
      height: 40,
      width: 40,
      fontSize: typographyTokens['font-size-body-small'],
      lineHeight: typographyTokens['line-height-body-small'],
      fontWeight: typographyTokens['font-weight-body-small'],
      color: colorPrimitiveVars.neutrals[800],
      '&:hover': {
        backgroundColor: colorPrimitiveVars.neutrals[200],
        color: colorTokens['text-default'],
      },
      '&:active': {
        backgroundColor: colorPrimitiveVars.neutrals[300],
        color: colorTokens['text-default'],
      },
      '&.Mui-focusVisible': {
        border: `${borderTokens['border-focus']} solid ${colorPrimitiveVars.neutrals[950]}`,
        backgroundColor: colorPrimitiveVars.neutrals[50],
        color: colorTokens['text-default'],
      },
      '&.Mui-disabled': {
        backgroundColor: colorPrimitiveVars.neutrals[100],
        color: colorTokens['text-disabled'],
      },
      '&.Mui-selected': {
        backgroundColor: colorPrimitiveVars.neutrals[800],
        color: colorTokens['text-inverse'],
        '&:hover': {
          backgroundColor: colorPrimitiveVars.neutrals[800],
        },
      },
      '&.MuiPaginationItem-ellipsis': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      },
    },
  },
}

export { MuiPagination, MuiPaginationItem }
